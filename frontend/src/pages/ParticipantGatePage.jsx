// Assisted-by: Antigravity:gemini-4-neon (2026-12-31)
import React, { useState } from 'react';
import { Sparkles, User, Mail, Calendar, Users, ArrowRight, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

const COPY = {
  id: {
    badge: 'Satu Langkah Lagi',
    title: 'Lengkapi Data Diri untuk Membuka Hasil',
    subtitle:
      'Semua pernyataan telah terjawab. Isi data singkat di bawah ini untuk melihat profil MBTI Anda sekaligus mengisi nama pada laporan PDF.',
    nameLabel: 'Nama Lengkap',
    namePlaceholder: 'Contoh: Nadia Pratama',
    emailLabel: 'Alamat Email',
    emailPlaceholder: 'nama@email.com',
    genderLabel: 'Jenis Kelamin',
    genderOptions: [
      { value: 'Laki-laki', label: 'Laki-laki' },
      { value: 'Perempuan', label: 'Perempuan' },
      { value: 'Lainnya', label: 'Lainnya / Memilih tidak menyebutkan' }
    ],
    ageLabel: 'Umur (Tahun)',
    agePlaceholder: 'Contoh: 21',
    privacyNote: 'Data digunakan untuk rekap hasil tes pada sistem admin Psychora.',
    submitBtn: 'Lihat Hasil Tes Saya',
    submittingBtn: 'Menyimpan...',
    errors: {
      name: 'Nama lengkap minimal 2 karakter.',
      email: 'Masukkan alamat email yang valid.',
      gender: 'Silakan pilih jenis kelamin.',
      age: 'Masukkan umur yang valid (10–100 tahun).'
    }
  },
  en: {
    badge: 'One Last Step',
    title: 'Complete Your Details to Unlock Results',
    subtitle:
      'All statements have been answered. Fill in the brief details below to view your MBTI profile and pre-fill your name on the PDF report.',
    nameLabel: 'Full Name',
    namePlaceholder: 'e.g. Nadia Pratama',
    emailLabel: 'Email Address',
    emailPlaceholder: 'name@email.com',
    genderLabel: 'Gender',
    genderOptions: [
      { value: 'Laki-laki', label: 'Male' },
      { value: 'Perempuan', label: 'Female' },
      { value: 'Lainnya', label: 'Other / Prefer not to say' }
    ],
    ageLabel: 'Age (Years)',
    agePlaceholder: 'e.g. 21',
    privacyNote: 'Your details are recorded for the Psychora admin assessment summary.',
    submitBtn: 'Unlock My Results',
    submittingBtn: 'Saving...',
    errors: {
      name: 'Full name must be at least 2 characters.',
      email: 'Please enter a valid email address.',
      gender: 'Please select a gender option.',
      age: 'Please enter a valid age (10–100).'
    }
  }
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ParticipantGatePage({ onSubmitParticipant, isSubmitting = false, submitError = '' }) {
  const { language } = useLanguage();
  const text = language === 'en' ? COPY.en : COPY.id;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [gender, setGender] = useState('');
  const [age, setAge] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const parsedAge = Number(age);

    const nextErrors = {};
    if (trimmedName.length < 2) nextErrors.name = text.errors.name;
    if (!EMAIL_REGEX.test(trimmedEmail)) nextErrors.email = text.errors.email;
    if (!gender) nextErrors.gender = text.errors.gender;
    if (!Number.isInteger(parsedAge) || parsedAge < 10 || parsedAge > 100) {
      nextErrors.age = text.errors.age;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    onSubmitParticipant({
      name: trimmedName,
      email: trimmedEmail,
      gender,
      age: parsedAge,
      submittedAt: new Date().toISOString()
    });
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-[var(--bg-canvas)] bg-editorial-grid px-4 py-12 sm:py-16">
      <div className="w-full max-w-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-3xl p-6 sm:p-9 shadow-xl shadow-[#1F2421]/10 dark:shadow-black/50 space-y-6">
        <div className="space-y-2.5 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#6D2E46] dark:text-[#D8A1B4]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{text.badge}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] leading-tight">
            {text.title}
          </h1>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {text.subtitle}
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Name */}
          <div className="space-y-1.5">
            <label htmlFor="participant-name" className="block text-xs font-semibold text-[var(--text-primary)]">
              {text.nameLabel}
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[var(--text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="participant-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={text.namePlaceholder}
                autoComplete="name"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#6D2E46] dark:focus:border-[#D8A1B4] transition-colors"
              />
            </div>
            {errors.name && <p className="text-xs text-rose-600 dark:text-rose-400">{errors.name}</p>}
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label htmlFor="participant-email" className="block text-xs font-semibold text-[var(--text-primary)]">
              {text.emailLabel}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[var(--text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="participant-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={text.emailPlaceholder}
                autoComplete="email"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#6D2E46] dark:focus:border-[#D8A1B4] transition-colors"
              />
            </div>
            {errors.email && <p className="text-xs text-rose-600 dark:text-rose-400">{errors.email}</p>}
          </div>

          {/* Gender & Age */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="participant-gender" className="block text-xs font-semibold text-[var(--text-primary)]">
                {text.genderLabel}
              </label>
              <div className="relative">
                <Users className="w-4 h-4 text-[var(--text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  id="participant-gender"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#6D2E46] dark:focus:border-[#D8A1B4] transition-colors cursor-pointer"
                >
                  <option value="">--</option>
                  {text.genderOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              {errors.gender && <p className="text-xs text-rose-600 dark:text-rose-400">{errors.gender}</p>}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="participant-age" className="block text-xs font-semibold text-[var(--text-primary)]">
                {text.ageLabel}
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-[var(--text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="participant-age"
                  type="number"
                  min={10}
                  max={100}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder={text.agePlaceholder}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#6D2E46] dark:focus:border-[#D8A1B4] transition-colors"
                />
              </div>
              {errors.age && <p className="text-xs text-rose-600 dark:text-rose-400">{errors.age}</p>}
            </div>
          </div>

          {submitError && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-700 dark:text-rose-300">
              {submitError}
            </div>
          )}

          <div className="flex items-start gap-2 pt-1 text-xs text-[var(--text-secondary)]">
            <ShieldCheck className="w-4 h-4 text-[#2E6F73] dark:text-[#4FA89B] shrink-0 mt-0.5" />
            <span>{text.privacyNote}</span>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-[#FAF7F0] bg-[#6D2E46] hover:bg-[#592338] disabled:opacity-60 shadow-md shadow-[#6D2E46]/25 active:scale-[0.99] transition-all cursor-pointer"
          >
            <span>{isSubmitting ? text.submittingBtn : text.submitBtn}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
