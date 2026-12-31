import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Plus,
  Search,
  Download,
  Upload,
  RotateCcw,
  Edit3,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  X,
  ArrowLeft
} from 'lucide-react';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import Toast from '../components/Toast.jsx';
import AdminSubmissionsPanel from '../components/admin/AdminSubmissionsPanel.jsx';
import {
  validateQuestion,
  validateQuestionList,
  normalizeQuestion,
  inferPairFromPole
} from '../utils/questionAdapter.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { DEFAULT_QUESTIONS_EN } from '../i18n/questionsEn.js';
import defaultQuestions from '../data/questions.json';

const DEFAULT_QUESTION_COUNT = defaultQuestions.length;

const PAIR_POLE_CODES = {
  EI: ['E', 'I'],
  SN: ['S', 'N'],
  TF: ['T', 'F'],
  JP: ['J', 'P']
};

function generateNextQuestionId(questionsList, pair = 'EI') {
  const existingIds = new Set((questionsList || []).map((q) => String(q.id).trim()));
  let maxNum = 0;

  (questionsList || []).forEach((q) => {
    const idStr = String(q.id || '');
    const match = idStr.match(new RegExp(`^${pair}_(\\d+)$`, 'i'));
    if (match) {
      const n = Number(match[1]);
      if (n > maxNum) maxNum = n;
    }
  });

  let counter = maxNum + 1;
  let candidate = `${pair}_${String(counter).padStart(3, '0')}`;
  while (existingIds.has(candidate)) {
    counter += 1;
    candidate = `${pair}_${String(counter).padStart(3, '0')}`;
  }
  return candidate;
}

export default function AdminPage({
  questions,
  onSaveQuestions,
  onResetQuestionsToDefault,
  onBackToHome
}) {
  const { language, t, dict, getQuestionText } = useLanguage();
  const [adminTab, setAdminTab] = useState('questions'); // 'questions' | 'submissions'
  const [searchQuery, setSearchQuery] = useState('');
  const [dimensionFilter, setDimensionFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Modal states
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [questionFormData, setQuestionFormData] = useState({
    id: '',
    dimensionPair: 'EI',
    targetDimension: 'E',
    statement: '',
    statementEn: '',
    reverseScored: false,
    isActive: true
  });
  const [formErrors, setFormErrors] = useState([]);

  // Confirm delete dialog
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [questionToDelete, setQuestionToDelete] = useState(null);

  // Confirm reset to default
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  // Import modal
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [importPreview, setImportPreview] = useState(null);
  const fileInputRef = useRef(null);

  // Toast
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');

  useEffect(() => {
    if (!isEditModalOpen && !isImportModalOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (isEditModalOpen) setIsEditModalOpen(false);
        if (isImportModalOpen) setIsImportModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isEditModalOpen, isImportModalOpen]);

  // Audit current questions
  const audit = useMemo(() => {
    return validateQuestionList(questions || [], language);
  }, [questions, language]);

  // Filtered questions (matches Indonesian, localized English, ID, pair, and pole)
  const filteredQuestions = useMemo(() => {
    return (questions || []).filter((q) => {
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesStatement = (q.statement || '').toLowerCase().includes(query);
        const matchesLocalized = (getQuestionText(q) || '').toLowerCase().includes(query);
        const matchesId = String(q.id || '').toLowerCase().includes(query);
        const matchesPair = (q.dimensionPair || '').toLowerCase().includes(query);
        const matchesPole = (q.targetDimension || '').toLowerCase().includes(query);
        if (!matchesStatement && !matchesLocalized && !matchesId && !matchesPair && !matchesPole) {
          return false;
        }
      }

      if (dimensionFilter !== 'ALL' && q.dimensionPair !== dimensionFilter) {
        return false;
      }

      if (statusFilter === 'ACTIVE' && q.isActive === false) return false;
      if (statusFilter === 'INACTIVE' && q.isActive !== false) return false;

      return true;
    });
  }, [questions, searchQuery, dimensionFilter, statusFilter, getQuestionText]);

  // Open Add Question Form
  const handleOpenAddModal = () => {
    const defaultPair = dimensionFilter !== 'ALL' ? dimensionFilter : 'EI';
    const nextId = generateNextQuestionId(questions, defaultPair);

    setEditingQuestion(null);
    setQuestionFormData({
      id: nextId,
      dimensionPair: defaultPair,
      targetDimension: PAIR_POLE_CODES[defaultPair][0],
      statement: '',
      statementEn: '',
      reverseScored: false,
      isActive: true
    });
    setFormErrors([]);
    setIsEditModalOpen(true);
  };

  // Open Edit Question Form
  const handleOpenEditModal = (q) => {
    const inferredPair = inferPairFromPole(q.targetDimension);
    const pair = PAIR_POLE_CODES[q.dimensionPair]
      ? q.dimensionPair
      : PAIR_POLE_CODES[inferredPair]
      ? inferredPair
      : 'EI';
    const allowedPoles = PAIR_POLE_CODES[pair];
    const target = allowedPoles.includes(q.targetDimension)
      ? q.targetDimension
      : allowedPoles[0];

    setEditingQuestion(q);
    setQuestionFormData({
      id: q.id,
      dimensionPair: pair,
      targetDimension: target,
      statement: q.statement || '',
      statementEn: q.statementEn || '',
      reverseScored: Boolean(q.reverseScored),
      isActive: q.isActive !== false
    });
    setFormErrors([]);
    setIsEditModalOpen(true);
  };

  // Handle Dimension Pair change in Form
  const handleDimensionPairChange = (pair) => {
    const poles = PAIR_POLE_CODES[pair] || PAIR_POLE_CODES.EI;
    setQuestionFormData((prev) => {
      const nextId =
        !editingQuestion && /^[A-Z]{2}_\d+$/i.test(String(prev.id))
          ? generateNextQuestionId(questions, pair)
          : prev.id;

      return {
        ...prev,
        id: nextId,
        dimensionPair: pair,
        targetDimension: poles[0]
      };
    });
  };

  // Save Add/Edit Question
  const handleSaveQuestionForm = (e) => {
    e.preventDefault();

    const rawIdStr = String(questionFormData.id ?? '').trim();
    const parsedId = /^\d+$/.test(rawIdStr) ? Number(rawIdStr) : rawIdStr;

    const normalized = normalizeQuestion({
      id: parsedId,
      dimensionPair: questionFormData.dimensionPair,
      targetDimension: questionFormData.targetDimension,
      statement: questionFormData.statement,
      statementEn: questionFormData.statementEn,
      reverseScored: Boolean(questionFormData.reverseScored),
      isActive: questionFormData.isActive
    });

    const validation = validateQuestion(normalized, language);
    const extraErrors = [...validation.errors];
    if (inferPairFromPole(normalized.targetDimension) !== normalized.dimensionPair) {
      extraErrors.push(
        t('admin.messages.poleMismatch', {
          pole: normalized.targetDimension,
          pair: normalized.dimensionPair
        })
      );
    }

    if (extraErrors.length > 0) {
      setFormErrors(extraErrors);
      return;
    }

    let updatedList = [...(questions || [])];

    if (editingQuestion) {
      const idChanged = String(editingQuestion.id) !== String(normalized.id);
      if (idChanged && updatedList.some((q) => String(q.id) === String(normalized.id))) {
        setFormErrors([t('admin.messages.duplicateId', { id: normalized.id })]);
        return;
      }
      updatedList = updatedList.map((q) =>
        q.id === editingQuestion.id ? normalized : q
      );
      setToastMessage(t('admin.messages.updated', { id: normalized.id }));
    } else {
      if (updatedList.some((q) => String(q.id) === String(normalized.id))) {
        setFormErrors([t('admin.messages.duplicateId', { id: normalized.id })]);
        return;
      }
      updatedList.push(normalized);
      updatedList.sort((a, b) =>
        String(a.id).localeCompare(String(b.id), undefined, { numeric: true })
      );
      setToastMessage(t('admin.messages.added', { id: normalized.id }));
    }

    const saved = onSaveQuestions(updatedList);
    if (saved === false) {
      setToastMessage(t('common.storageSaveError'));
      setToastType('error');
      return;
    }
    setToastMessage(
      editingQuestion
        ? t('admin.messages.updated', { id: normalized.id })
        : t('admin.messages.added', { id: normalized.id })
    );
    setToastType('success');
    setIsEditModalOpen(false);
  };

  // Toggle Active Status
  const handleToggleActive = (qId) => {
    const updated = (questions || []).map((q) => {
      if (q.id === qId) {
        return { ...q, isActive: q.isActive === false };
      }
      return q;
    });
    const saved = onSaveQuestions(updated);
    if (saved === false) {
      setToastMessage(t('common.storageSaveError'));
      setToastType('error');
      return;
    }
    setToastMessage(t('admin.messages.statusUpdated', { id: qId }));
    setToastType('success');
  };

  // Delete Question
  const handleDeleteQuestion = () => {
    if (!questionToDelete) return;
    const updated = (questions || []).filter((q) => q.id !== questionToDelete.id);
    const saved = onSaveQuestions(updated);
    setDeleteConfirmOpen(false);
    setQuestionToDelete(null);
    if (saved === false) {
      setToastMessage(t('common.storageSaveError'));
      setToastType('error');
      return;
    }
    setToastMessage(t('admin.messages.deleted', { id: questionToDelete.id }));
    setToastType('success');
  };

  // Export questions to JSON
  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(questions, null, 2)], {
      type: 'application/json;charset=utf-8'
    });
    const url = URL.createObjectURL(blob);
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', url);
    downloadAnchor.setAttribute(
      'download',
      t('admin.messages.exportFilename', { count: questions.length })
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    URL.revokeObjectURL(url);

    setToastMessage(t('admin.messages.exported'));
    setToastType('success');
  };

  // Handle File Input for Import
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const MAX_IMPORT_BYTES = 2 * 1024 * 1024;
    if (file.size > MAX_IMPORT_BYTES) {
      setToastMessage(
        t('admin.messages.importReadError', { error: 'File exceeds 2 MB limit' })
      );
      setToastType('error');
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const rawJson = JSON.parse(event.target.result);
        const auditResult = validateQuestionList(rawJson, language);
        setImportPreview(auditResult);
        setIsImportModalOpen(true);
      } catch (err) {
        setToastMessage(t('admin.messages.importReadError', { error: err.message }));
        setToastType('error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // Apply Import
  const handleApplyImport = (mode = 'replace') => {
    if (!importPreview) return;

    if (mode === 'replace') {
      const saved = onSaveQuestions(importPreview.normalized);
      if (saved === false) {
        setToastMessage(t('common.storageSaveError'));
        setToastType('error');
        return;
      }
      setToastMessage(t('admin.messages.importReplaced', { count: importPreview.totalCount }));
    } else {
      const existingIds = new Set((questions || []).map((q) => String(q.id)));
      const newItems = importPreview.normalized.filter(
        (q) => !existingIds.has(String(q.id))
      );
      const merged = [...(questions || []), ...newItems].sort((a, b) =>
        String(a.id).localeCompare(String(b.id), undefined, { numeric: true })
      );
      const saved = onSaveQuestions(merged);
      if (saved === false) {
        setToastMessage(t('common.storageSaveError'));
        setToastType('error');
        return;
      }
      setToastMessage(t('admin.messages.importMerged', { count: newItems.length }));
    }

    setToastType('success');
    setIsImportModalOpen(false);
    setImportPreview(null);
  };

  // Reset to Pristine Default Questions
  const handleResetToDefault = () => {
    const resetOk = onResetQuestionsToDefault();
    setResetConfirmOpen(false);
    if (resetOk === false) {
      setToastMessage(t('common.storageSaveError'));
      setToastType('error');
      return;
    }
    setToastMessage(t('admin.messages.resetSuccess', { total: DEFAULT_QUESTION_COUNT }));
    setToastType('success');
  };

  const poleOptionLabels = dict.admin.modal.poleOptions || {};
  const currentPairPoles = (
    PAIR_POLE_CODES[questionFormData.dimensionPair] || PAIR_POLE_CODES.EI
  ).map((code) => ({
    code,
    label: poleOptionLabels[code] || code
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 animate-fadeIn">
      {/* Toast Feedback */}
      <Toast
        message={toastMessage}
        type={toastType}
        onClose={() => setToastMessage('')}
      />

      {/* Header and Back Button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <button
            onClick={onBackToHome}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 mb-2 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t('admin.backToHome')}</span>
          </button>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t('admin.title')}
          </h1>
          <div className="mt-3 inline-flex rounded-xl bg-slate-100 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setAdminTab('questions')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                adminTab === 'questions'
                  ? 'bg-white dark:bg-slate-800 text-[#6D2E46] dark:text-[#D8A1B4] shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {language === 'en' ? 'Question Bank' : 'Kelola Soal'}
            </button>
            <button
              type="button"
              onClick={() => setAdminTab('submissions')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                adminTab === 'submissions'
                  ? 'bg-white dark:bg-slate-800 text-[#6D2E46] dark:text-[#D8A1B4] shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {language === 'en' ? 'Participant Recap' : 'Rekap Hasil Peserta'}
            </button>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
            {t('admin.subtitle')}
          </p>
        </div>

        {/* Global Dataset Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".json,application/json"
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs cursor-pointer"
            title={t('admin.buttons.importTitle')}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{t('admin.buttons.importJson')}</span>
          </button>

          <button
            type="button"
            onClick={handleExportJSON}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs cursor-pointer"
            title={t('admin.buttons.exportTitle')}
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t('admin.buttons.exportJson')}</span>
          </button>

          <button
            type="button"
            onClick={() => setResetConfirmOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/70 border border-rose-200 dark:border-rose-800 shadow-xs cursor-pointer"
            title={t('admin.buttons.resetTitle', { total: DEFAULT_QUESTION_COUNT })}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t('admin.buttons.resetDefault', { total: DEFAULT_QUESTION_COUNT })}</span>
          </button>

          <button
            type="button"
            onClick={handleOpenAddModal}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm shadow-indigo-200 dark:shadow-indigo-950/50 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{t('admin.buttons.addQuestion')}</span>
          </button>
        </div>
      </div>

      {adminTab === 'submissions' ? (
        <AdminSubmissionsPanel />
      ) : (
        <>

      {/* Data Health & Dimension Statistics Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
            {t('admin.stats.totalQuestions')}
          </span>
          <span className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1 block">
            {audit.totalCount}
          </span>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 block">
            {audit.totalCount === DEFAULT_QUESTION_COUNT
              ? t('admin.stats.standardMatch', { total: DEFAULT_QUESTION_COUNT })
              : t('admin.stats.registeredCount', { count: audit.totalCount })}
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
            {t('admin.stats.activeQuestions')}
          </span>
          <span className="text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400 mt-1 block">
            {audit.activeCount}
          </span>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 block">
            {t('admin.stats.usedInTest')}
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
            {t('admin.stats.dimEI')}
          </span>
          <span className="text-2xl font-black font-mono text-indigo-600 dark:text-indigo-400 mt-1 block">
            {audit.dimensionDistribution.EI}
          </span>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 block">
            {t('admin.stats.dimEISub')}
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
            {t('admin.stats.dimSN')}
          </span>
          <span className="text-2xl font-black font-mono text-violet-600 dark:text-violet-400 mt-1 block">
            {audit.dimensionDistribution.SN}
          </span>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 block">
            {t('admin.stats.dimSNSub')}
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
            {t('admin.stats.dimTF')}
          </span>
          <span className="text-2xl font-black font-mono text-blue-600 dark:text-blue-400 mt-1 block">
            {audit.dimensionDistribution.TF}
          </span>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 block">
            {t('admin.stats.dimTFSub')}
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
            {t('admin.stats.dimJP')}
          </span>
          <span className="text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400 mt-1 block">
            {audit.dimensionDistribution.JP}
          </span>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 block">
            {t('admin.stats.dimJPSub')}
          </span>
        </div>
      </div>

      {/* Validation Warnings / Errors if any */}
      {(!audit.isValid || audit.errors.length > 0 || audit.warnings.length > 0) && (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 space-y-2">
          <div className="flex items-center gap-2 font-bold text-sm">
            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>{t('admin.auditTitle')}</span>
          </div>
          {audit.errors.map((err, idx) => (
            <p key={idx} className="text-xs text-rose-700 dark:text-rose-400 font-medium">
              • {err}
            </p>
          ))}
          {audit.warnings.map((warn, idx) => (
            <p key={idx} className="text-xs text-amber-800 dark:text-amber-300">
              • {warn}
            </p>
          ))}
        </div>
      )}

      {/* Search & Filter Toolbar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('admin.searchPlaceholder')}
            className="w-full pl-9 pr-9 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-slate-50/50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label={t('admin.clearSearchAria')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-500 dark:text-slate-400 font-medium hidden sm:inline">
              {t('admin.dimensionLabel')}
            </span>
            <select
              value={dimensionFilter}
              onChange={(e) => setDimensionFilter(e.target.value)}
              className="px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="ALL">{t('admin.allDimensions')}</option>
              <option value="EI">{t('admin.dimFilterOptions.EI')}</option>
              <option value="SN">{t('admin.dimFilterOptions.SN')}</option>
              <option value="TF">{t('admin.dimFilterOptions.TF')}</option>
              <option value="JP">{t('admin.dimFilterOptions.JP')}</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-500 dark:text-slate-400 font-medium hidden sm:inline">
              {t('admin.statusLabel')}
            </span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="ALL">{t('admin.allStatus')}</option>
              <option value="ACTIVE">{t('admin.activeOnly')}</option>
              <option value="INACTIVE">{t('admin.inactiveOnly')}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Questions Table / List */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/60 dark:bg-slate-800/60">
          <div className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">
            {t('admin.showingCount', {
              filtered: filteredQuestions.length,
              total: questions.length
            })}
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {t('admin.autoSaveNotice')}
          </span>
        </div>

        {filteredQuestions.length === 0 ? (
          <div className="p-12 text-center text-slate-500 dark:text-slate-400">
            <p className="font-semibold text-slate-700 dark:text-slate-200">
              {t('admin.emptyTitle')}
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
              {t('admin.emptyDesc')}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredQuestions.map((q) => (
              <div
                key={q.id}
                className={`p-4 sm:p-6 transition-colors hover:bg-slate-50/60 dark:hover:bg-slate-800/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
                  q.isActive === false ? 'opacity-60 bg-slate-50/40 dark:bg-slate-900/40' : ''
                }`}
              >
                <div className="space-y-2 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 h-6 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono font-bold text-xs flex items-center justify-center border border-slate-200 dark:border-slate-700">
                      #{q.id}
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[11px] font-bold font-mono bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                      {q.dimensionPair}
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[11px] font-bold font-mono bg-violet-50 dark:bg-violet-950/70 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-800">
                      {t('admin.item.poleBadge', { pole: q.targetDimension })}
                    </span>
                    {q.reverseScored && (
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                        {t('admin.item.reverseScored')}
                      </span>
                    )}
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold border ${
                        q.isActive !== false
                          ? 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {q.isActive !== false ? t('admin.item.active') : t('admin.item.inactive')}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-snug">
                    {getQuestionText(q)}
                  </p>

                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t('admin.item.likertNote')}{' '}
                    <span className="font-mono font-bold text-slate-700 dark:text-slate-200">
                      {q.targetDimension}
                    </span>
                    {q.reverseScored ? t('admin.item.reverseNote') : ''}
                  </p>
                </div>

                {/* Actions Right */}
                <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                  <button
                    type="button"
                    onClick={() => handleToggleActive(q.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors border cursor-pointer ${
                      q.isActive !== false
                        ? 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                        : 'text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/70'
                    }`}
                    title={
                      q.isActive !== false
                        ? t('admin.item.deactivateTitle')
                        : t('admin.item.activateTitle')
                    }
                  >
                    {q.isActive !== false ? t('admin.item.deactivate') : t('admin.item.activate')}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenEditModal(q)}
                    className="p-2 rounded-lg text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 transition-colors cursor-pointer"
                    title={t('admin.item.editTitle')}
                    aria-label={t('admin.item.editTitle')}
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setQuestionToDelete(q);
                      setDeleteConfirmOpen(true);
                    }}
                    className="p-2 rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/60 border border-rose-200 dark:border-rose-800 transition-colors cursor-pointer"
                    title={t('admin.item.deleteTitle')}
                    aria-label={t('admin.item.deleteTitle')}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit Question Modal */}
      {isEditModalOpen && (
        <div
          onClick={() => setIsEditModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 dark:bg-slate-950/75 backdrop-blur-xs animate-fadeIn"
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/70">
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                {editingQuestion
                  ? t('admin.modal.editTitle', { id: editingQuestion.id })
                  : t('admin.modal.addTitle')}
              </h3>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                aria-label={t('admin.modal.closeAria')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleSaveQuestionForm}
              className="p-6 overflow-y-auto space-y-4 flex-1"
            >
              {formErrors.length > 0 && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs space-y-1">
                  {formErrors.map((err, i) => (
                    <p key={i}>• {err}</p>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    {t('admin.modal.idLabel')}
                  </label>
                  <input
                    type="text"
                    value={questionFormData.id}
                    onChange={(e) =>
                      setQuestionFormData({ ...questionFormData, id: e.target.value })
                    }
                    required
                    placeholder={t('admin.modal.idPlaceholder')}
                    className="w-full px-3 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    {t('admin.modal.pairLabel')}
                  </label>
                  <select
                    value={questionFormData.dimensionPair}
                    onChange={(e) => handleDimensionPairChange(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  >
                    <option value="EI">{t('admin.modal.pairOptions.EI')}</option>
                    <option value="SN">{t('admin.modal.pairOptions.SN')}</option>
                    <option value="TF">{t('admin.modal.pairOptions.TF')}</option>
                    <option value="JP">{t('admin.modal.pairOptions.JP')}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    {t('admin.modal.poleLabel')}
                  </label>
                  <select
                    value={questionFormData.targetDimension}
                    onChange={(e) =>
                      setQuestionFormData({
                        ...questionFormData,
                        targetDimension: e.target.value
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  >
                    {currentPairPoles.map((pole) => (
                      <option key={pole.code} value={pole.code}>
                        {pole.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  {t('admin.modal.statementLabel')}
                </label>
                <textarea
                  value={questionFormData.statement}
                  onChange={(e) =>
                    setQuestionFormData({
                      ...questionFormData,
                      statement: e.target.value
                    })
                  }
                  required
                  rows={3}
                  placeholder={t('admin.modal.statementPlaceholder')}
                  className="w-full px-3 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  {t('admin.modal.statementEnLabel')}
                </label>
                <textarea
                  value={questionFormData.statementEn}
                  onChange={(e) =>
                    setQuestionFormData({
                      ...questionFormData,
                      statementEn: e.target.value
                    })
                  }
                  rows={2}
                  placeholder={
                    (editingQuestion && DEFAULT_QUESTIONS_EN[editingQuestion.id]) ||
                    t('admin.modal.statementEnPlaceholder')
                  }
                  className="w-full px-3 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div className="space-y-2.5 pt-1">
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={questionFormData.reverseScored}
                    onChange={(e) =>
                      setQuestionFormData({
                        ...questionFormData,
                        reverseScored: e.target.checked
                      })
                    }
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 dark:border-slate-600"
                  />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {t('admin.modal.reverseCheckbox')}
                  </span>
                </label>

                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={questionFormData.isActive}
                    onChange={(e) =>
                      setQuestionFormData({
                        ...questionFormData,
                        isActive: e.target.checked
                      })
                    }
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 dark:border-slate-600"
                  />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {t('admin.modal.activeCheckbox')}
                  </span>
                </label>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {t('admin.modal.cancel')}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm cursor-pointer"
                >
                  {t('admin.modal.save')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Import Preview Modal */}
      {isImportModalOpen && importPreview && (
        <div
          onClick={() => setIsImportModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 dark:bg-slate-950/75 backdrop-blur-xs animate-fadeIn"
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/70">
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                {t('admin.importModal.title')}
              </h3>
              <button
                type="button"
                onClick={() => setIsImportModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                aria-label={t('admin.modal.closeAria')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs sm:text-sm">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1.5">
                <p className="font-bold text-slate-900 dark:text-white">
                  {t('admin.importModal.foundTotal')}{' '}
                  <span className="font-mono text-indigo-600 dark:text-indigo-400">
                    {importPreview.totalCount}
                  </span>
                </p>
                <p className="text-slate-600 dark:text-slate-300">
                  {t('admin.importModal.distribution', {
                    ei: importPreview.dimensionDistribution.EI,
                    sn: importPreview.dimensionDistribution.SN,
                    tf: importPreview.dimensionDistribution.TF,
                    jp: importPreview.dimensionDistribution.JP
                  })}
                </p>
                {importPreview.isValid ? (
                  <p className="text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> {t('admin.importModal.validMsg')}
                  </p>
                ) : (
                  <p className="text-rose-700 dark:text-rose-400 font-semibold flex items-center gap-1">
                    <AlertTriangle className="w-4 h-4" />{' '}
                    {t('admin.importModal.invalidMsg', { count: importPreview.errors.length })}
                  </p>
                )}
              </div>

              {importPreview.errors && importPreview.errors.length > 0 && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs max-h-32 overflow-y-auto space-y-1">
                  {importPreview.errors.map((err, i) => (
                    <p key={i}>• {err}</p>
                  ))}
                </div>
              )}

              {importPreview.warnings.length > 0 && (
                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200 text-xs">
                  {importPreview.warnings.map((w, i) => (
                    <p key={i}>• {w}</p>
                  ))}
                </div>
              )}

              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t('admin.importModal.chooseMethod')}
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleApplyImport('append')}
                  className="w-full sm:flex-1 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer"
                >
                  {t('admin.importModal.appendBtn')}
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyImport('replace')}
                  className="w-full sm:flex-1 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm cursor-pointer"
                >
                  {t('admin.importModal.replaceBtn')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={deleteConfirmOpen}
        title={t('admin.deleteConfirm.title', { id: questionToDelete?.id || '' })}
        message={t('admin.deleteConfirm.message', {
          statement: questionToDelete ? getQuestionText(questionToDelete) : ''
        })}
        confirmLabel={t('admin.deleteConfirm.confirmLabel')}
        cancelLabel={t('admin.deleteConfirm.cancelLabel')}
        isDanger={true}
        onConfirm={handleDeleteQuestion}
        onCancel={() => setDeleteConfirmOpen(false)}
      />

      {/* Reset to Default Questions Confirmation */}
      <ConfirmDialog
        isOpen={resetConfirmOpen}
        title={t('admin.resetConfirm.title', { total: DEFAULT_QUESTION_COUNT })}
        message={t('admin.resetConfirm.message', { total: DEFAULT_QUESTION_COUNT })}
        confirmLabel={t('admin.resetConfirm.confirmLabel', { total: DEFAULT_QUESTION_COUNT })}
        cancelLabel={t('admin.resetConfirm.cancelLabel')}
        isDanger={true}
        onConfirm={handleResetToDefault}
        onCancel={() => setResetConfirmOpen(false)}
      />
        </>
      )}
    </div>
  );
}
