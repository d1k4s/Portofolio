import React, { useState } from 'react';
import { useI18n } from '../context/I18nContext';
import { WaveText } from './WaveText';
import { ArrowUpRight, Copy, Check, MessageSquare } from 'lucide-react';

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

export const Contact: React.FC = () => {
  const { lang, t } = useI18n();
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const email = import.meta.env.VITE_EMAIL || '';
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '';
  const whatsappUrl = import.meta.env.VITE_WHATSAPP_URL || '';
  const linkedinUrl = import.meta.env.VITE_LINKEDIN_URL || '';
  const githubUrl = import.meta.env.VITE_GITHUB_URL || '';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // fallback
    }
  };

  const waMessage = formData.name
    ? (lang === 'id'
        ? `Halo Dwi Nafis, saya ${formData.name}. ${formData.message || 'Saya ingin membahas proyek atau kolaborasi.'}`
        : `Hi Dwi Nafis, I'm ${formData.name}. ${formData.message || 'I would like to discuss a project or collaboration.'}`)
    : (lang === 'id'
        ? 'Halo Dwi Nafis, saya ingin membahas proyek atau kolaborasi.'
        : 'Hi Dwi Nafis, I would like to discuss a project or collaboration.');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-pad border-b border-[var(--line)]">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Contact info & Socials */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[var(--sc-ink)]">
                {t.contact.sectionTitle}
              </h2>
              <p className="text-base sm:text-lg text-[var(--sc-ink-soft)] mt-4 leading-relaxed max-w-md">
                {t.contact.sectionSubtitle}
              </p>
            </div>

            {/* Email link with copy pill button */}
            <div className="space-y-4">
              {email && (
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${email}`}
                    className="wave-target inline-flex items-center gap-2 text-xl sm:text-2xl font-bold text-[var(--sc-ink)] hover:text-[var(--sc-ink-soft)] transition-colors py-1"
                  >
                    <WaveText>{email}</WaveText>
                    <ArrowUpRight size={22} />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="w-10 h-10 rounded-full border border-[var(--line)] hover:bg-[var(--sc-surface)] text-[var(--sc-ink)] transition-colors flex items-center justify-center relative"
                    aria-label={t.contact.copyTooltip}
                  >
                    {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
                    {copied && (
                      <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2.5 py-1 text-xs font-semibold rounded bg-[var(--sc-ink)] text-[var(--sc-canvas)] shadow-md whitespace-nowrap">
                        {t.contact.copiedTooltip}
                      </span>
                    )}
                  </button>
                </div>
              )}

              {/* WhatsApp direct pill */}
              {whatsappUrl && whatsappNumber && (
                <div>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="wave-target inline-flex items-center gap-2.5 px-4 py-2 rounded-lg border border-[var(--line)] bg-[var(--sc-surface)] hover:border-[var(--sc-ink)] text-sm font-semibold text-[var(--sc-ink)] transition-colors"
                  >
                    <MessageSquare size={16} className="text-emerald-500" />
                    <WaveText>{whatsappNumber}</WaveText>
                    <ArrowUpRight size={14} className="text-[var(--sc-ink-soft)]" />
                  </a>
                </div>
              )}
            </div>

            {/* Social links */}
            <div className="flex flex-wrap gap-6 pt-2">
              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wave-target inline-flex items-center gap-2 text-sm font-semibold text-[var(--sc-ink)] hover:underline"
                >
                  <LinkedInIcon />
                  <WaveText>LinkedIn</WaveText>
                  <ArrowUpRight size={14} />
                </a>
              )}

              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wave-target inline-flex items-center gap-2 text-sm font-semibold text-[var(--sc-ink)] hover:underline"
                >
                  <GitHubIcon />
                  <WaveText>GitHub</WaveText>
                  <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Underlined Minimalist Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleFormSubmit} className="contact-form-underlined space-y-6">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[var(--sc-ink-soft)] block mb-2">
                  {t.contact.formName}
                </label>
                <input
                  type="text"
                  required
                  placeholder={t.contact.namePlaceholder}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[var(--sc-ink-soft)] block mb-2">
                  {t.contact.formEmail}
                </label>
                <input
                  type="email"
                  required
                  placeholder={t.contact.emailPlaceholder}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[var(--sc-ink-soft)] block mb-2">
                  {t.contact.formMessage}
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder={t.contact.messagePlaceholder}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="wave-target inline-flex items-center justify-between gap-6 px-7 py-3.5 rounded-lg bg-[var(--sc-ink)] text-[var(--sc-canvas)] font-semibold text-sm hover:opacity-90 transition-opacity shadow-sm min-h-[48px]"
                >
                  <WaveText>{t.contact.formSubmit}</WaveText>
                  <ArrowUpRight size={18} />
                </button>

                {whatsappUrl && (
                  <a
                    href={`${whatsappUrl}?text=${encodeURIComponent(waMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-[var(--line)] bg-[var(--sc-surface)] text-[var(--sc-ink)] font-semibold text-sm hover:border-[var(--sc-ink)] transition-colors min-h-[48px]"
                  >
                    <MessageSquare size={16} />
                    <span>{t.contact.whatsappDirect}</span>
                    <ArrowUpRight size={14} className="opacity-70" />
                  </a>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
