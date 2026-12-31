import React, { useState, useEffect, useMemo, useCallback } from 'react';
import ProgressBar from '../components/ProgressBar.jsx';
import QuestionCard from '../components/QuestionCard.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import CelestialQuizBackground from '../components/quiz/CelestialQuizBackground.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import {
  createShuffledQuestionOrder,
  orderQuestionsBySession
} from '../utils/questionAdapter.js';
import {
  getSessionCompatibility,
  QUESTION_BANK_VERSION
} from '../services/storageService.js';
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  X,
  Save,
  RotateCcw
} from 'lucide-react';

const isAnsweredValue = (val) => typeof val === 'number' && val >= 1 && val <= 5;

export default function QuizPage({
  questions,
  activeSession,
  onSaveSession,
  onFinishQuiz,
  onExitQuiz,
  onResetQuiz
}) {
  const { t } = useLanguage();

  const rawActiveQuestions = useMemo(() => {
    return (questions || []).filter((q) => q.isActive !== false);
  }, [questions]);

  const sessionCompatibility = useMemo(
    () =>
      activeSession
        ? getSessionCompatibility(activeSession, questions)
        : { compatible: true, reason: null },
    [activeSession, questions]
  );
  const hasLegacyIncompatibleSession = Boolean(
    activeSession && !sessionCompatibility.compatible
  );
  const incompatibleReason = sessionCompatibility.reason || 'legacy_version';

  // Fallback shuffled order if QuizPage is rendered before an activeSession object was initialized
  const [fallbackOrder] = useState(() => {
    if (Array.isArray(activeSession?.questionOrder) && activeSession.questionOrder.length > 0) {
      return activeSession.questionOrder;
    }
    return createShuffledQuestionOrder(rawActiveQuestions);
  });

  const sessionOrder =
    Array.isArray(activeSession?.questionOrder) && activeSession.questionOrder.length > 0
      ? activeSession.questionOrder
      : fallbackOrder;

  const activeQuestions = useMemo(() => {
    return orderQuestionsBySession(rawActiveQuestions, sessionOrder);
  }, [rawActiveQuestions, sessionOrder]);

  const totalQuestions = activeQuestions.length;

  // Initialize state from existing active session or defaults
  const [currentIndex, setCurrentIndex] = useState(() => {
    if (
      !hasLegacyIncompatibleSession &&
      activeSession &&
      typeof activeSession.currentQuestionIndex === 'number'
    ) {
      const idx = activeSession.currentQuestionIndex;
      return idx >= 0 && idx < totalQuestions ? idx : 0;
    }
    return 0;
  });

  const [answers, setAnswers] = useState(() => {
    if (hasLegacyIncompatibleSession) return {};
    return activeSession?.answers ? { ...activeSession.answers } : {};
  });

  const [isGridOpen, setIsGridOpen] = useState(false);
  const [confirmExitOpen, setConfirmExitOpen] = useState(false);
  const [incompleteWarningOpen, setIncompleteWarningOpen] = useState(false);

  // Scroll to top of question on index change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentIndex]);

  // Current question object
  const currentQuestion = activeQuestions[currentIndex];
  const rawCurrentAnswer = currentQuestion ? answers[currentQuestion.id] : null;
  const currentAnswer =
    typeof rawCurrentAnswer === 'number' && rawCurrentAnswer >= 1 && rawCurrentAnswer <= 5
      ? rawCurrentAnswer
      : null;

  // Total answered count
  const answeredCount = useMemo(() => {
    return activeQuestions.filter((q) => isAnsweredValue(answers[q.id])).length;
  }, [activeQuestions, answers]);

  const isAllAnswered = answeredCount === totalQuestions && totalQuestions > 0;
  const isLastQuestion = currentIndex === totalQuestions - 1;

  const buildSessionPayload = useCallback(
    (nextIndex, nextAnswers) => ({
      sessionId: activeSession?.sessionId || `session_${Date.now()}`,
      bankVersion: activeSession?.bankVersion || QUESTION_BANK_VERSION,
      questionOrder: sessionOrder,
      startTime: activeSession?.startTime || new Date().toISOString(),
      currentQuestionIndex: nextIndex,
      answers: nextAnswers,
      isComplete: false
    }),
    [activeSession?.sessionId, activeSession?.bankVersion, activeSession?.startTime, sessionOrder]
  );

  // Handle Likert option selection (1-5)
  const handleSelectOption = (value) => {
    if (!currentQuestion) return;
    const numericValue = Number(value);
    if (!Number.isInteger(numericValue) || numericValue < 1 || numericValue > 5) return;

    const updatedAnswers = {
      ...answers,
      [currentQuestion.id]: numericValue
    };

    setAnswers(updatedAnswers);

    // Save session automatically while preserving shuffled questionOrder & bankVersion
    onSaveSession(buildSessionPayload(currentIndex, updatedAnswers));
  };

  // Navigations
  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      const newIdx = currentIndex - 1;
      setCurrentIndex(newIdx);
      onSaveSession(buildSessionPayload(newIdx, answers));
    }
  }, [currentIndex, answers, onSaveSession, buildSessionPayload]);

  const handleNext = useCallback(() => {
    if (currentAnswer && currentIndex < totalQuestions - 1) {
      const newIdx = currentIndex + 1;
      setCurrentIndex(newIdx);
      onSaveSession(buildSessionPayload(newIdx, answers));
    }
  }, [currentAnswer, currentIndex, totalQuestions, answers, onSaveSession, buildSessionPayload]);

  const handleJumpToQuestion = (targetIndex) => {
    if (targetIndex >= 0 && targetIndex < totalQuestions) {
      setCurrentIndex(targetIndex);
      setIsGridOpen(false);
      onSaveSession(buildSessionPayload(targetIndex, answers));
    }
  };

  const handleFinishAttempt = () => {
    if (!isAllAnswered) {
      setIncompleteWarningOpen(true);
      return;
    }
    onFinishQuiz(answers);
  };

  const handleJumpToFirstUnanswered = () => {
    const firstUnansweredIndex = activeQuestions.findIndex(
      (q) => !isAnsweredValue(answers[q.id])
    );
    if (firstUnansweredIndex !== -1) {
      setCurrentIndex(firstUnansweredIndex);
    }
    setIncompleteWarningOpen(false);
  };

  // Global key bindings: Left Arrow = Prev, Right Arrow = Next (disabled when modals are open)
  useEffect(() => {
    function handleKeyDown(e) {
      if (hasLegacyIncompatibleSession) return;
      if (isGridOpen) {
        if (e.key === 'Escape') {
          setIsGridOpen(false);
        }
        return;
      }
      if (confirmExitOpen || incompleteWarningOpen) return;
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;

      if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight' && currentAnswer) {
        handleNext();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    handlePrev,
    handleNext,
    currentAnswer,
    isGridOpen,
    confirmExitOpen,
    incompleteWarningOpen,
    hasLegacyIncompatibleSession
  ]);

  if (hasLegacyIncompatibleSession) {
    return (
      <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-16 overflow-x-clip">
        <CelestialQuizBackground />
        <div className="relative z-10 max-w-lg w-full bg-[var(--bg-surface)] rounded-2xl border border-amber-500/35 p-7 sm:p-8 shadow-sm text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-700 dark:text-amber-300 flex items-center justify-center mx-auto">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-[var(--text-primary)]">
            {t(`quiz.legacySession.reasons.${incompatibleReason}.title`, { total: totalQuestions })}
          </h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {t(`quiz.legacySession.reasons.${incompatibleReason}.desc`, { total: totalQuestions })}
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={onExitQuiz}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-sm font-semibold text-[var(--text-primary)] bg-[var(--bg-surface-muted)] hover:bg-[var(--bg-canvas)] border border-[var(--border-subtle)] cursor-pointer"
            >
              {t('quiz.legacySession.backBtn')}
            </button>
            <button
              type="button"
              onClick={onResetQuiz}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-[#FAF7F0] bg-[#6D2E46] hover:bg-[#592338] shadow-sm cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t('quiz.legacySession.startFreshBtn', { total: totalQuestions })}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (totalQuestions === 0) {
    return (
      <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-16 overflow-x-clip">
        <CelestialQuizBackground />
        <div className="relative z-10 max-w-2xl mx-auto px-4 py-10 text-center bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] shadow-sm">
          <AlertCircle className="w-12 h-12 text-[#C85A32] mx-auto mb-4" />
          <h2 className="text-xl font-bold text-[var(--text-primary)] mb-2">
            {t('quiz.emptyState.title')}
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mb-6">
            {t('quiz.emptyState.desc')}
          </p>
          <button
            type="button"
            onClick={onExitQuiz}
            className="px-6 py-2.5 rounded-xl bg-[#6D2E46] text-[#FAF7F0] font-semibold text-sm hover:bg-[#592338] cursor-pointer"
          >
            {t('quiz.emptyState.backBtn')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-between pb-12 overflow-x-clip">
      {/* Detached Atmospheric Celestial Fluid Background */}
      <CelestialQuizBackground />

      {/* Top Sticky Progress Header */}
      <ProgressBar
        currentIndex={currentIndex}
        totalQuestions={totalQuestions}
        answeredCount={answeredCount}
        onToggleGrid={() => setIsGridOpen(!isGridOpen)}
        isGridOpen={isGridOpen}
        onPrev={handlePrev}
        hasPrev={currentIndex > 0}
      />

      {/* Main Question View Area */}
      <main className="relative z-10 max-w-4xl mx-auto px-4 py-8 sm:py-12 w-full flex-1 flex flex-col justify-center">
        <QuestionCard
          question={currentQuestion}
          selectedAnswer={currentAnswer}
          onSelectOption={handleSelectOption}
          onPrev={handlePrev}
          hasPrev={currentIndex > 0}
          disableShortcuts={isGridOpen || confirmExitOpen || incompleteWarningOpen}
        />

        {/* Bottom Navigation Control Bar */}
        <div className="max-w-2xl mx-auto w-full mt-8 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
          {/* Tombol Sebelumnya */}
          <button
            type="button"
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
              currentIndex === 0
                ? 'opacity-30 cursor-not-allowed text-[var(--text-secondary)] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)]'
                : 'text-[var(--text-primary)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] shadow-xs active:scale-95 cursor-pointer'
            }`}
            title={
              currentIndex === 0
                ? t('quiz.navBar.prevDisabledTitle')
                : t('quiz.navBar.prevEnabledTitle')
            }
          >
            <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
            <span>{t('quiz.navBar.prevLabel')}</span>
          </button>

          {/* Quick Exit / Save Button */}
          <button
            type="button"
            onClick={() => setConfirmExitOpen(true)}
            className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg hover:bg-[var(--bg-surface-muted)] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{t('quiz.navBar.saveSession')}</span>
          </button>

          {/* Next or Finish Button */}
          {isLastQuestion ? (
            <button
              type="button"
              onClick={handleFinishAttempt}
              className="flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-xl text-sm font-bold text-[#FAF7F0] bg-[#2E6F73] hover:bg-[#255B5E] shadow-md shadow-[#2E6F73]/20 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
            >
              <CheckCircle className="w-4 h-4" />
              <span>{t('quiz.navBar.finishTest')}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              disabled={!currentAnswer}
              className={`flex items-center gap-1.5 px-4 sm:px-6 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
                !currentAnswer
                  ? 'opacity-50 cursor-not-allowed text-[var(--text-secondary)] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)]'
                  : 'text-[#FAF7F0] bg-[#6D2E46] hover:bg-[#592338] shadow-md shadow-[#6D2E46]/20 active:scale-95 cursor-pointer'
              }`}
            >
              <span>{t('quiz.navBar.next')}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </main>

      {/* Question Grid Modal / Drawer */}
      {isGridOpen && (
        <div
          onClick={() => setIsGridOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={t('quiz.gridModal.title')}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#161318]/55 backdrop-blur-xs animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[var(--bg-surface)] rounded-2xl shadow-xl border border-[var(--border-subtle)] overflow-hidden max-h-[85vh] flex flex-col"
          >
            <div className="px-6 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between bg-[var(--bg-surface-muted)]/60">
              <div>
                <h3 className="font-bold text-[var(--text-primary)] text-base">
                  {t('quiz.gridModal.title')}
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  {t('quiz.gridModal.subtitle', { answered: answeredCount, total: totalQuestions })}
                </p>
              </div>
              <button
                onClick={() => setIsGridOpen(false)}
                className="p-1 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                aria-label={t('quiz.gridModal.closeAria')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1">
              <div className="flex items-center gap-4 text-xs text-[var(--text-secondary)] mb-4 pb-3 border-b border-[var(--border-subtle)]">
                <span className="flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded-md bg-[#6D2E46] text-[#FAF7F0] flex items-center justify-center text-[9px] font-bold">✓</span>
                  {t('quiz.gridModal.legendAnswered')}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded-md bg-[#6D2E46]/15 dark:bg-[#6D2E46]/30 border border-[#6D2E46] dark:border-[#D8A1B4]" />
                  {t('quiz.gridModal.legendActive')}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded-md bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)]" />
                  {t('quiz.gridModal.legendUnanswered')}
                </span>
              </div>

              <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                {activeQuestions.map((q, idx) => {
                  const isAnswered = isAnsweredValue(answers[q.id]);
                  const isCurrent = idx === currentIndex;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => handleJumpToQuestion(idx)}
                      className={`h-10 rounded-xl text-xs font-bold transition-all flex items-center justify-center relative cursor-pointer ${
                        isCurrent
                          ? 'ring-2 ring-[#6D2E46] dark:ring-[#D8A1B4] bg-[#6D2E46]/12 dark:bg-[#6D2E46]/30 text-[#6D2E46] dark:text-[#D8A1B4] font-extrabold shadow-sm'
                          : isAnswered
                          ? 'bg-[#6D2E46] text-[#FAF7F0] hover:bg-[#592338]'
                          : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:bg-[var(--bg-canvas)] border border-[var(--border-subtle)]'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/60 flex items-center justify-between text-xs">
              <span className="text-[var(--text-secondary)]">
                {t('quiz.gridModal.footerHint')}
              </span>
              <button
                type="button"
                onClick={() => setIsGridOpen(false)}
                className="px-4 py-2 rounded-xl bg-[#6D2E46] text-[#FAF7F0] font-semibold hover:bg-[#592338] cursor-pointer"
              >
                {t('quiz.gridModal.closeBtn')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Exit Dialog */}
      <ConfirmDialog
        isOpen={confirmExitOpen}
        title={t('quiz.exitConfirm.title')}
        message={t('quiz.exitConfirm.message', { answered: answeredCount, total: totalQuestions })}
        confirmLabel={t('quiz.exitConfirm.confirmLabel')}
        cancelLabel={t('quiz.exitConfirm.cancelLabel')}
        onConfirm={() => {
          setConfirmExitOpen(false);
          onExitQuiz();
        }}
        onCancel={() => setConfirmExitOpen(false)}
      />

      {/* Incomplete Warning Dialog */}
      <ConfirmDialog
        isOpen={incompleteWarningOpen}
        title={t('quiz.incompleteDialog.title')}
        message={t('quiz.incompleteDialog.message', { answered: answeredCount, total: totalQuestions })}
        confirmLabel={t('quiz.incompleteDialog.confirmLabel')}
        cancelLabel={t('quiz.incompleteDialog.cancelLabel')}
        onConfirm={handleJumpToFirstUnanswered}
        onCancel={() => setIncompleteWarningOpen(false)}
      />
    </div>
  );
}
