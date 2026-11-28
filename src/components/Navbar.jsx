import React from 'react';
import { Compass, BookOpen, HelpCircle, Settings, Play, RefreshCw, Menu, X, Sun, Moon } from 'lucide-react';

export default function Navbar({
  currentScreen,
  onNavigate,
  activeSession,
  onResetSession,
  theme,
  onToggleTheme,
  totalQuestions = 40
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const isDark = theme === 'dark';

  const navItems = [
    { id: 'landing', label: 'Beranda', icon: Compass },
    { id: 'about-mbti', label: 'Tentang MBTI', icon: BookOpen },
    { id: 'how-it-works', label: 'Cara Kerja', icon: HelpCircle },
    { id: 'admin', label: 'Kelola Soal', icon: Settings }
  ];

  const handleNavClick = (item) => {
    setMobileMenuOpen(false);
    onNavigate(item.id);
  };

  return (
    <header className="sticky top-0 z-40 bg-[var(--bg-header)] backdrop-blur-md border-b border-[var(--border-subtle)] transition-all">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-3 cursor-pointer select-none group shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#6366F1] via-indigo-500 to-[#8B5CF6] flex items-center justify-center text-[#FCFBFE] shadow-md shadow-indigo-500/20 dark:shadow-indigo-950/50 group-hover:scale-105 transition-transform">
              <span className="font-bold text-lg tracking-wider">S</span>
            </div>
            <span className="font-extrabold text-2xl tracking-tight text-[var(--text-primary)] group-hover:text-[#6366F1] dark:group-hover:text-[#C4B5FD] transition-colors whitespace-nowrap">
              siapasih
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentScreen === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[var(--bg-surface-muted)] text-[#5B4FE0] dark:text-[#C4B5FD]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)]/70'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#6366F1] dark:text-[#C4B5FD]' : 'text-[var(--text-secondary)] opacity-80'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action Button & Theme Toggle */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                className="p-2 rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--bg-surface-muted)] hover:bg-[var(--bg-surface)] border border-[var(--border-subtle)] transition-colors cursor-pointer shrink-0"
                title={isDark ? 'Ganti ke Mode Terang' : 'Ganti ke Mode Gelap'}
                aria-label={isDark ? 'Ganti ke Mode Terang' : 'Ganti ke Mode Gelap'}
              >
                {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[var(--text-secondary)]" />}
              </button>
            )}

            {activeSession && currentScreen !== 'quiz' && (
              <button
                onClick={() => onNavigate('quiz')}
                className="flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-lg text-[#5B4FE0] dark:text-[#C4B5FD] bg-[var(--bg-surface-muted)] hover:bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#6366F1]/40 transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
                title="Lanjutkan tes yang sedang berjalan"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Lanjutkan ({Object.keys(activeSession.answers || {}).length}/{totalQuestions})
              </button>
            )}

            {currentScreen !== 'quiz' && (
              <button
                onClick={() => onNavigate('quiz')}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-[#FCFBFE] bg-[#6366F1] hover:bg-[#5457E0] shadow-md shadow-indigo-500/20 dark:shadow-indigo-950/50 active:scale-95 transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" />
                Mulai Tes
              </button>
            )}

            {currentScreen === 'quiz' && (
              <button
                onClick={() => onNavigate('landing')}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Simpan & Keluar
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                className="p-2 rounded-lg text-[var(--text-secondary)] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)]"
                aria-label={isDark ? 'Ganti ke Mode Terang' : 'Ganti ke Mode Gelap'}
              >
                {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[var(--text-secondary)]" />}
              </button>
            )}
            {currentScreen !== 'quiz' && (
              <button
                onClick={() => onNavigate('quiz')}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg text-[#FCFBFE] bg-[#6366F1] hover:bg-[#5457E0] shadow-sm whitespace-nowrap shrink-0"
              >
                Mulai
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)]"
              aria-label="Buka menu navigasi"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 pt-3 pb-5 space-y-2 shadow-lg animate-fadeIn">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive
                    ? 'bg-[var(--bg-surface-muted)] text-[#5B4FE0] dark:text-[#C4B5FD]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)]/60'
                }`}
              >
                <Icon className="w-4 h-4 opacity-75" />
                {item.label}
              </button>
            );
          })}
          {activeSession && currentScreen !== 'quiz' && (
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('quiz');
              }}
              className="w-full flex items-center justify-center gap-2 mt-2 px-3 py-2.5 rounded-lg text-sm font-semibold text-[#5B4FE0] dark:text-[#C4B5FD] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] tabular-nums"
            >
              <RefreshCw className="w-4 h-4" />
              Lanjutkan Progres ({Object.keys(activeSession.answers || {}).length}/{totalQuestions} Soal)
            </button>
          )}
        </div>
      )}
    </header>
  );
}
