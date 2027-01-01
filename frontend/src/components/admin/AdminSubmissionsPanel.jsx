// Assisted-by: Antigravity:gemini-4-neon (2026-12-31)
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Lock,
  LogOut,
  Search,
  RefreshCw,
  Download,
  Trash2,
  Eye,
  X,
  Users,
  Award,
  Calendar,
  BarChart3
} from 'lucide-react';
import {
  loginAdmin,
  fetchAdminSubmissions,
  deleteAdminSubmission
} from '../../services/apiService.js';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

const ADMIN_TOKEN_KEY = 'psychora_admin_token_v1';
const ADMIN_EMAIL_KEY = 'psychora_admin_email_v1';

function readSessionValue(key) {
  try {
    return typeof window !== 'undefined' ? window.sessionStorage.getItem(key) || '' : '';
  } catch {
    return '';
  }
}

function writeSessionValue(key, value) {
  try {
    if (typeof window !== 'undefined') {
      if (value) window.sessionStorage.setItem(key, value);
      else window.sessionStorage.removeItem(key);
    }
  } catch {
    // Ignore storage quota/privacy mode errors
  }
}

function escapeCsvCell(val) {
  const str = String(val ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export default function AdminSubmissionsPanel() {
  const { language, locale } = useLanguage();
  const isEn = language === 'en';

  const [token, setToken] = useState(() => readSessionValue(ADMIN_TOKEN_KEY));
  const [adminEmail, setAdminEmail] = useState(() => readSessionValue(ADMIN_EMAIL_KEY));

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Recap data state
  const [items, setItems] = useState([]);
  const [summary, setSummary] = useState({ total: 0, averageAge: 0, typeCounts: {}, genderCounts: {} });
  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState('');

  // Filters
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [genderFilter, setGenderFilter] = useState('ALL');
  const [selectedItem, setSelectedItem] = useState(null);

  const handleLogout = useCallback(() => {
    writeSessionValue(ADMIN_TOKEN_KEY, '');
    writeSessionValue(ADMIN_EMAIL_KEY, '');
    setToken('');
    setAdminEmail('');
    setItems([]);
    setSelectedItem(null);
  }, []);

  const loadSubmissions = useCallback(async () => {
    if (!token) return;
    setIsLoading(true);
    setFetchError('');
    try {
      const data = await fetchAdminSubmissions(token, {
        search,
        type: typeFilter,
        gender: genderFilter
      });
      setItems(Array.isArray(data?.items) ? data.items : []);
      setSummary(data?.summary || { total: 0, averageAge: 0, typeCounts: {}, genderCounts: {} });
    } catch (err) {
      if (err?.status === 401) {
        handleLogout();
        setLoginError(isEn ? 'Session expired. Please sign in again.' : 'Sesi berakhir. Silakan login kembali.');
        return;
      }
      setFetchError(err?.message || (isEn ? 'Failed to load submissions.' : 'Gagal memuat rekap hasil peserta.'));
    } finally {
      setIsLoading(false);
    }
  }, [token, search, typeFilter, genderFilter, handleLogout, isEn]);

  useEffect(() => {
    if (token) {
      loadSubmissions();
    }
  }, [token, loadSubmissions]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);
    try {
      const res = await loginAdmin(loginEmail.trim(), loginPassword);
      writeSessionValue(ADMIN_TOKEN_KEY, res.token);
      writeSessionValue(ADMIN_EMAIL_KEY, res.email);
      setToken(res.token);
      setAdminEmail(res.email);
      setLoginPassword('');
    } catch (err) {
      setLoginError(err?.message || (isEn ? 'Login failed.' : 'Login gagal.'));
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      isEn ? 'Delete this participant record?' : 'Hapus data peserta ini dari rekap?'
    );
    if (!confirmed) return;
    try {
      await deleteAdminSubmission(token, id);
      if (selectedItem?.id === id) setSelectedItem(null);
      loadSubmissions();
    } catch (err) {
      setFetchError(err?.message || (isEn ? 'Failed to delete record.' : 'Gagal menghapus data.'));
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'ID',
      'Tanggal',
      'Nama',
      'Email',
      'Jenis Kelamin',
      'Umur',
      'Tipe MBTI',
      'Terjawab',
      'Total Soal',
      'Bahasa'
    ];
    const rows = items.map((row) => [
      row.id,
      new Date(row.created_at).toISOString(),
      row.name,
      row.email,
      row.gender,
      row.age,
      row.mbti_type,
      row.answered_count,
      row.total_count,
      row.language
    ]);
    const csvContent = [headers, ...rows].map((r) => r.map(escapeCsvCell).join(',')).join('\n');
    const blob = new Blob([`\uFEFF${csvContent}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `rekap-mbti-psychora-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const topMbtiType = useMemo(() => {
    const entries = Object.entries(summary.typeCounts || {});
    if (entries.length === 0) return '-';
    entries.sort((a, b) => b[1] - a[1]);
    return `${entries[0][0]} (${entries[0][1]})`;
  }, [summary.typeCounts]);

  const availableTypes = useMemo(() => {
    return Object.keys(summary.typeCounts || {}).sort();
  }, [summary.typeCounts]);

  if (!token) {
    return (
      <div className="max-w-md mx-auto my-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#6D2E46]/10 dark:bg-[#D8A1B4]/15 text-[#6D2E46] dark:text-[#D8A1B4] flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {isEn ? 'Admin Login' : 'Login Admin'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isEn
                ? 'Sign in with your admin account to view participant results.'
                : 'Masuk dengan akun admin untuk melihat rekap hasil peserta.'}
            </p>
          </div>
        </div>

        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div className="space-y-1">
            <label htmlFor="admin-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Email Admin
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              placeholder="admin@psychora.local"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#6D2E46]"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="admin-password" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#6D2E46]"
            />
          </div>

          {loginError && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-700 dark:text-rose-300">
              {loginError}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoggingIn}
            className="w-full py-2.5 px-4 rounded-xl text-sm font-bold text-[#FAF7F0] bg-[#6D2E46] hover:bg-[#592338] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {isLoggingIn ? (isEn ? 'Signing in...' : 'Memeriksa...') : isEn ? 'Sign In' : 'Masuk'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">
        <div className="text-xs text-slate-600 dark:text-slate-300">
          {isEn ? 'Signed in as' : 'Masuk sebagai'}{' '}
          <strong className="font-semibold text-slate-900 dark:text-white">{adminEmail}</strong>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadSubmissions}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>{isEn ? 'Refresh' : 'Muat Ulang'}</span>
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={items.length === 0}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#2E6F73] text-white hover:bg-[#24595c] disabled:opacity-50 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isEn ? 'Export CSV' : 'Ekspor CSV'}</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-950 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{isEn ? 'Logout' : 'Keluar'}</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-1">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Users className="w-4 h-4 text-[#6D2E46] dark:text-[#D8A1B4]" />
            <span>{isEn ? 'Total Respondents' : 'Total Responden'}</span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums">
            {summary.total}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-1">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Award className="w-4 h-4 text-[#2E6F73] dark:text-[#4FA89B]" />
            <span>{isEn ? 'Most Common Type' : 'Tipe Terbanyak'}</span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{topMbtiType}</p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-1">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Calendar className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>{isEn ? 'Average Age' : 'Rata-rata Umur'}</span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums">
            {summary.averageAge || '-'}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-1">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <BarChart3 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>{isEn ? 'Gender Split' : 'Komposisi Gender'}</span>
          </div>
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 leading-relaxed">
            {Object.entries(summary.genderCounts || {})
              .map(([g, c]) => `${g}: ${c}`)
              .join(' · ') || '-'}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={isEn ? 'Search name or email...' : 'Cari nama atau email peserta...'}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#6D2E46]"
          />
        </div>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
        >
          <option value="ALL">{isEn ? 'All MBTI Types' : 'Semua Tipe MBTI'}</option>
          {availableTypes.map((tp) => (
            <option key={tp} value={tp}>
              {tp}
            </option>
          ))}
        </select>
        <select
          value={genderFilter}
          onChange={(e) => setGenderFilter(e.target.value)}
          className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
        >
          <option value="ALL">{isEn ? 'All Genders' : 'Semua Gender'}</option>
          <option value="Laki-laki">{isEn ? 'Male' : 'Laki-laki'}</option>
          <option value="Perempuan">{isEn ? 'Female' : 'Perempuan'}</option>
          <option value="Lainnya">{isEn ? 'Other' : 'Lainnya'}</option>
        </select>
      </div>

      {fetchError && (
        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-700 dark:text-rose-300">
          {fetchError}
        </div>
      )}

      {/* Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-xs uppercase text-slate-500 dark:text-slate-400">
              <tr>
                <th className="px-4 py-3">{isEn ? 'Date' : 'Tanggal'}</th>
                <th className="px-4 py-3">{isEn ? 'Name' : 'Nama'}</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">{isEn ? 'Gender' : 'Gender'}</th>
                <th className="px-4 py-3">{isEn ? 'Age' : 'Umur'}</th>
                <th className="px-4 py-3">MBTI</th>
                <th className="px-4 py-3 text-right">{isEn ? 'Actions' : 'Aksi'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {items.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                    {isLoading
                      ? isEn
                        ? 'Loading submissions...'
                        : 'Memuat data peserta...'
                      : isEn
                      ? 'No participant submissions yet.'
                      : 'Belum ada data hasil peserta.'}
                  </td>
                </tr>
              ) : (
                items.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      {new Date(row.created_at).toLocaleString(locale, {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">{row.name}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{row.email}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{row.gender}</td>
                    <td className="px-4 py-3 tabular-nums text-slate-600 dark:text-slate-300">{row.age}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#6D2E46]/10 dark:bg-[#D8A1B4]/15 text-[#6D2E46] dark:text-[#D8A1B4]">
                        {row.mbti_type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setSelectedItem(row)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                        title={isEn ? 'View details' : 'Lihat detail'}
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(row.id)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 cursor-pointer ml-1"
                        title={isEn ? 'Delete' : 'Hapus'}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {selectedItem.name} — {selectedItem.mbti_type}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {selectedItem.email} · {selectedItem.gender} · {selectedItem.age}{' '}
                  {isEn ? 'yrs' : 'thn'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2.5">
              {['EI', 'SN', 'TF', 'JP'].map((axis) => {
                const d = selectedItem.dimensions_json?.[axis];
                if (!d) return null;
                return (
                  <div
                    key={axis}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-xs space-y-1"
                  >
                    <div className="flex justify-between font-semibold text-slate-800 dark:text-slate-200">
                      <span>
                        {d.poleA?.code} ({d.poleA?.average}/5 · {d.poleA?.percent}%)
                      </span>
                      <span>
                        ({d.poleB?.percent}% · {d.poleB?.average}/5) {d.poleB?.code}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
