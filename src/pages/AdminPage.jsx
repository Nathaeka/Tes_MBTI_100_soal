import React, { useState, useMemo, useRef } from 'react';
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
import {
  validateQuestion,
  validateQuestionList,
  normalizeQuestion,
  inferPairFromPole
} from '../utils/questionAdapter.js';

const PAIR_POLES = {
  EI: [
    { code: 'E', label: 'E — Ekstrovert' },
    { code: 'I', label: 'I — Introvert' }
  ],
  SN: [
    { code: 'S', label: 'S — Sensorik' },
    { code: 'N', label: 'N — Intuisi' }
  ],
  TF: [
    { code: 'T', label: 'T — Pemikir (Thinking)' },
    { code: 'F', label: 'F — Perasa (Feeling)' }
  ],
  JP: [
    { code: 'J', label: 'J — Terencana (Judging)' },
    { code: 'P', label: 'P — Fleksibel (Perceiving)' }
  ]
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

  // Audit current questions
  const audit = useMemo(() => {
    return validateQuestionList(questions || []);
  }, [questions]);

  // Filtered questions
  const filteredQuestions = useMemo(() => {
    return (questions || []).filter((q) => {
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesStatement = (q.statement || '').toLowerCase().includes(query);
        const matchesId = String(q.id || '').toLowerCase().includes(query);
        const matchesPair = (q.dimensionPair || '').toLowerCase().includes(query);
        const matchesPole = (q.targetDimension || '').toLowerCase().includes(query);
        if (!matchesStatement && !matchesId && !matchesPair && !matchesPole) {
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
  }, [questions, searchQuery, dimensionFilter, statusFilter]);

  // Open Add Question Form
  const handleOpenAddModal = () => {
    const defaultPair = dimensionFilter !== 'ALL' ? dimensionFilter : 'EI';
    const nextId = generateNextQuestionId(questions, defaultPair);

    setEditingQuestion(null);
    setQuestionFormData({
      id: nextId,
      dimensionPair: defaultPair,
      targetDimension: PAIR_POLES[defaultPair][0].code,
      statement: '',
      reverseScored: false,
      isActive: true
    });
    setFormErrors([]);
    setIsEditModalOpen(true);
  };

  // Open Edit Question Form
  const handleOpenEditModal = (q) => {
    const inferredPair = inferPairFromPole(q.targetDimension);
    const pair = PAIR_POLES[q.dimensionPair]
      ? q.dimensionPair
      : PAIR_POLES[inferredPair]
      ? inferredPair
      : 'EI';
    const allowedPoles = PAIR_POLES[pair].map((p) => p.code);
    const target = allowedPoles.includes(q.targetDimension)
      ? q.targetDimension
      : allowedPoles[0];

    setEditingQuestion(q);
    setQuestionFormData({
      id: q.id,
      dimensionPair: pair,
      targetDimension: target,
      statement: q.statement || '',
      reverseScored: Boolean(q.reverseScored),
      isActive: q.isActive !== false
    });
    setFormErrors([]);
    setIsEditModalOpen(true);
  };

  // Handle Dimension Pair change in Form
  const handleDimensionPairChange = (pair) => {
    const poles = PAIR_POLES[pair] || PAIR_POLES.EI;
    setQuestionFormData((prev) => {
      const nextId =
        !editingQuestion && /^[A-Z]{2}_\d+$/i.test(String(prev.id))
          ? generateNextQuestionId(questions, pair)
          : prev.id;

      return {
        ...prev,
        id: nextId,
        dimensionPair: pair,
        targetDimension: poles[0].code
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
      reverseScored: Boolean(questionFormData.reverseScored),
      isActive: questionFormData.isActive
    });

    const validation = validateQuestion(normalized);
    const extraErrors = [...validation.errors];
    if (inferPairFromPole(normalized.targetDimension) !== normalized.dimensionPair) {
      extraErrors.push(
        `Kutub target (${normalized.targetDimension}) tidak sesuai dengan pasangan dimensi (${normalized.dimensionPair}).`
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
        setFormErrors([`ID #${normalized.id} sudah digunakan oleh pertanyaan lain. Pilih ID lain.`]);
        return;
      }
      updatedList = updatedList.map((q) =>
        q.id === editingQuestion.id ? normalized : q
      );
      setToastMessage(`Pertanyaan #${normalized.id} berhasil diperbarui!`);
    } else {
      if (updatedList.some((q) => String(q.id) === String(normalized.id))) {
        setFormErrors([`ID #${normalized.id} sudah digunakan oleh pertanyaan lain. Pilih ID lain.`]);
        return;
      }
      updatedList.push(normalized);
      updatedList.sort((a, b) =>
        String(a.id).localeCompare(String(b.id), undefined, { numeric: true })
      );
      setToastMessage(`Pertanyaan #${normalized.id} berhasil ditambahkan!`);
    }

    onSaveQuestions(updatedList);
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
    onSaveQuestions(updated);
    setToastMessage(`Status pertanyaan #${qId} diperbarui.`);
    setToastType('success');
  };

  // Delete Question
  const handleDeleteQuestion = () => {
    if (!questionToDelete) return;
    const updated = (questions || []).filter((q) => q.id !== questionToDelete.id);
    onSaveQuestions(updated);
    setToastMessage(`Pertanyaan #${questionToDelete.id} berhasil dihapus.`);
    setToastType('success');
    setDeleteConfirmOpen(false);
    setQuestionToDelete(null);
  };

  // Export questions to JSON
  const handleExportJSON = () => {
    const dataStr =
      'data:text/json;charset=utf-8,' +
      encodeURIComponent(JSON.stringify(questions, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute(
      'download',
      `siapasih-mbti-${questions.length}-pertanyaan.json`
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    setToastMessage('File pertanyaan JSON berhasil diunduh!');
    setToastType('success');
  };

  // Handle File Input for Import
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const rawJson = JSON.parse(event.target.result);
        const auditResult = validateQuestionList(rawJson);
        setImportPreview(auditResult);
        setIsImportModalOpen(true);
      } catch (err) {
        setToastMessage(`Gagal membaca file JSON: ${err.message}`);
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
      onSaveQuestions(importPreview.normalized);
      setToastMessage(
        `${importPreview.totalCount} pertanyaan berhasil diimpor (menggantikan data lama).`
      );
    } else {
      const existingIds = new Set((questions || []).map((q) => String(q.id)));
      const newItems = importPreview.normalized.filter(
        (q) => !existingIds.has(String(q.id))
      );
      const merged = [...(questions || []), ...newItems].sort((a, b) =>
        String(a.id).localeCompare(String(b.id), undefined, { numeric: true })
      );
      onSaveQuestions(merged);
      setToastMessage(`${newItems.length} pertanyaan baru berhasil digabungkan.`);
    }

    setToastType('success');
    setIsImportModalOpen(false);
    setImportPreview(null);
  };

  // Reset to Pristine 40 Questions
  const handleResetToDefault = () => {
    onResetQuestionsToDefault();
    setToastMessage('Data pertanyaan berhasil dikembalikan ke 40 soal standar!');
    setToastType('success');
    setResetConfirmOpen(false);
  };

  const currentPairPoles =
    PAIR_POLES[questionFormData.dimensionPair] || PAIR_POLES.EI;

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
            <span>Kembali ke Beranda</span>
          </button>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Panel Pengelolaan Pertanyaan (CRUD)
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
            Kelola pernyataan skala Likert (1–5), atur kutub target, dan audit pemetaan 4 dimensi MBTI secara langsung.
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
            title="Import file JSON pertanyaan"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Import JSON</span>
          </button>

          <button
            type="button"
            onClick={handleExportJSON}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs cursor-pointer"
            title="Unduh seluruh pertanyaan saat ini sebagai JSON"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export JSON</span>
          </button>

          <button
            type="button"
            onClick={() => setResetConfirmOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/70 border border-rose-200 dark:border-rose-800 shadow-xs cursor-pointer"
            title="Pulihkan kembali ke 40 pertanyaan standar"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset ke 40 Soal Bawaan</span>
          </button>

          <button
            type="button"
            onClick={handleOpenAddModal}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm shadow-indigo-200 dark:shadow-indigo-950/50 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Soal</span>
          </button>
        </div>
      </div>

      {/* Data Health & Dimension Statistics Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
            Total Pertanyaan
          </span>
          <span className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1 block">
            {audit.totalCount}
          </span>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 block">
            {audit.totalCount === 40 ? '✓ Sesuai standar 40 soal' : `${audit.totalCount} terdaftar`}
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
            Soal Aktif
          </span>
          <span className="text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400 mt-1 block">
            {audit.activeCount}
          </span>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 block">
            Digunakan dalam tes
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
            Dimensi E vs I
          </span>
          <span className="text-2xl font-black font-mono text-indigo-600 dark:text-indigo-400 mt-1 block">
            {audit.dimensionDistribution.EI}
          </span>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 block">
            Orientasi Energi
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
            Dimensi S vs N
          </span>
          <span className="text-2xl font-black font-mono text-violet-600 dark:text-violet-400 mt-1 block">
            {audit.dimensionDistribution.SN}
          </span>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 block">
            Informasi &amp; Fakta
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
            Dimensi T vs F
          </span>
          <span className="text-2xl font-black font-mono text-blue-600 dark:text-blue-400 mt-1 block">
            {audit.dimensionDistribution.TF}
          </span>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 block">
            Keputusan Logis/Hati
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
            Dimensi J vs P
          </span>
          <span className="text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400 mt-1 block">
            {audit.dimensionDistribution.JP}
          </span>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 block">
            Struktur &amp; Fleksibel
          </span>
        </div>
      </div>

      {/* Validation Warnings / Errors if any */}
      {(!audit.isValid || audit.errors.length > 0 || audit.warnings.length > 0) && (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 space-y-2">
          <div className="flex items-center gap-2 font-bold text-sm">
            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Pemberitahuan Audit Data Pertanyaan</span>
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
            placeholder="Cari ID, pernyataan soal, atau kutub dimensi (mis. EI_001, E, I)..."
            className="w-full pl-9 pr-9 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-slate-50/50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Hapus pencarian"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-500 dark:text-slate-400 font-medium hidden sm:inline">
              Dimensi:
            </span>
            <select
              value={dimensionFilter}
              onChange={(e) => setDimensionFilter(e.target.value)}
              className="px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="ALL">Semua Dimensi</option>
              <option value="EI">E vs I (Energi)</option>
              <option value="SN">S vs N (Informasi)</option>
              <option value="TF">T vs F (Keputusan)</option>
              <option value="JP">J vs P (Gaya Hidup)</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-500 dark:text-slate-400 font-medium hidden sm:inline">
              Status:
            </span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="ALL">Semua Status</option>
              <option value="ACTIVE">Aktif Saja</option>
              <option value="INACTIVE">Nonaktif Saja</option>
            </select>
          </div>
        </div>
      </div>

      {/* Questions Table / List */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/60 dark:bg-slate-800/60">
          <div className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">
            Menampilkan {filteredQuestions.length} dari {questions.length} pertanyaan
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Perubahan otomatis tersimpan di LocalStorage
          </span>
        </div>

        {filteredQuestions.length === 0 ? (
          <div className="p-12 text-center text-slate-500 dark:text-slate-400">
            <p className="font-semibold text-slate-700 dark:text-slate-200">
              Tidak ada pertanyaan yang sesuai filter
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
              Coba sesuaikan kata kunci pencarian atau reset filter.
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
                      Kutub: {q.targetDimension}
                    </span>
                    {q.reverseScored && (
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                        Reverse Scored
                      </span>
                    )}
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold border ${
                        q.isActive !== false
                          ? 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {q.isActive !== false ? 'Aktif' : 'Nonaktif'}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-snug">
                    {q.statement}
                  </p>

                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Skala Likert 1–5 (Sangat Tidak Setuju s.d. Sangat Setuju) • Menambah bobot kutub{' '}
                    <span className="font-mono font-bold text-slate-700 dark:text-slate-200">
                      {q.targetDimension}
                    </span>
                    {q.reverseScored ? ' dengan pembalikan skor (6 − nilai)' : ''}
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
                        ? 'Nonaktifkan sementara dari tes'
                        : 'Aktifkan kembali untuk tes'
                    }
                  >
                    {q.isActive !== false ? 'Nonaktifkan' : 'Aktifkan'}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenEditModal(q)}
                    className="p-2 rounded-lg text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 transition-colors cursor-pointer"
                    title="Edit pertanyaan"
                    aria-label="Edit pertanyaan"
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
                    title="Hapus pertanyaan"
                    aria-label="Hapus pertanyaan"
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 dark:bg-slate-950/75 backdrop-blur-xs animate-fadeIn"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/70">
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                {editingQuestion
                  ? `Edit Pertanyaan #${editingQuestion.id}`
                  : 'Tambah Pertanyaan Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                aria-label="Tutup"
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
                    ID Soal
                  </label>
                  <input
                    type="text"
                    value={questionFormData.id}
                    onChange={(e) =>
                      setQuestionFormData({ ...questionFormData, id: e.target.value })
                    }
                    required
                    placeholder="EI_011"
                    className="w-full px-3 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Pasangan Dimensi
                  </label>
                  <select
                    value={questionFormData.dimensionPair}
                    onChange={(e) => handleDimensionPairChange(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  >
                    <option value="EI">EI — Ekstrovert vs Introvert</option>
                    <option value="SN">SN — Sensorik vs Intuisi</option>
                    <option value="TF">TF — Pemikir vs Perasa</option>
                    <option value="JP">JP — Terencana vs Fleksibel</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Kutub Target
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
                  Teks Pernyataan (Skala Likert 1–5)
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
                  placeholder="Contoh: Saya biasanya merasa lebih bersemangat setelah menghabiskan waktu bersama banyak orang."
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
                    Skor Terbalik (Reverse Scored: nilai diubah menjadi 6 − pilihan pengguna)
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
                    Aktifkan pertanyaan ini untuk digunakan dalam tes kuis
                  </span>
                </label>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm cursor-pointer"
                >
                  Simpan Pertanyaan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Import Preview Modal */}
      {isImportModalOpen && importPreview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 dark:bg-slate-950/75 backdrop-blur-xs animate-fadeIn"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/70">
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                Pratinjau Impor JSON
              </h3>
              <button
                type="button"
                onClick={() => setIsImportModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                aria-label="Tutup"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs sm:text-sm">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1.5">
                <p className="font-bold text-slate-900 dark:text-white">
                  Total Soal Ditemukan:{' '}
                  <span className="font-mono text-indigo-600 dark:text-indigo-400">
                    {importPreview.totalCount}
                  </span>
                </p>
                <p className="text-slate-600 dark:text-slate-300">
                  Distribusi: {importPreview.dimensionDistribution.EI} EI,{' '}
                  {importPreview.dimensionDistribution.SN} SN,{' '}
                  {importPreview.dimensionDistribution.TF} TF,{' '}
                  {importPreview.dimensionDistribution.JP} JP
                </p>
                {importPreview.isValid ? (
                  <p className="text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Seluruh format butir soal valid dan siap diterapkan.
                  </p>
                ) : (
                  <p className="text-rose-700 dark:text-rose-400 font-semibold flex items-center gap-1">
                    <AlertTriangle className="w-4 h-4" /> Ditemukan {importPreview.errors.length}{' '}
                    kesalahan pada file.
                  </p>
                )}
              </div>

              {importPreview.warnings.length > 0 && (
                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200 text-xs">
                  {importPreview.warnings.map((w, i) => (
                    <p key={i}>• {w}</p>
                  ))}
                </div>
              )}

              <p className="text-xs text-slate-500 dark:text-slate-400">
                Pilih metode penerapan data ke dalam aplikasi:
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleApplyImport('append')}
                  className="w-full sm:flex-1 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer"
                >
                  Gabungkan (Append)
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyImport('replace')}
                  className="w-full sm:flex-1 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm cursor-pointer"
                >
                  Ganti Semua (Replace)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={deleteConfirmOpen}
        title={`Hapus Pertanyaan #${questionToDelete?.id}?`}
        message={`Teks: "${questionToDelete?.statement || ''}". Tindakan ini akan menghapus pertanyaan dari daftar secara permanen.`}
        confirmLabel="Hapus Permanen"
        cancelLabel="Batal"
        isDanger={true}
        onConfirm={handleDeleteQuestion}
        onCancel={() => setDeleteConfirmOpen(false)}
      />

      {/* Reset to Default 40 Questions Confirmation */}
      <ConfirmDialog
        isOpen={resetConfirmOpen}
        title="Kembalikan ke 40 Soal Bawaan?"
        message="Seluruh modifikasi pertanyaan akan di-reset kembali ke 40 soal MBTI terverifikasi bawaan aplikasi. Tindakan ini tidak dapat dibatalkan."
        confirmLabel="Ya, Pulihkan 40 Soal"
        cancelLabel="Batal"
        isDanger={true}
        onConfirm={handleResetToDefault}
        onCancel={() => setResetConfirmOpen(false)}
      />
    </div>
  );
}
