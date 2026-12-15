import React, { useState, useEffect } from 'react';
import { useI18n } from '../context/I18nContext';
import { useTheme } from '../context/ThemeContext';
import { WaveText } from './WaveText';
import { Sun, Moon, Menu, X, ArrowUpRight, FileDown, Clock } from 'lucide-react';

// Flip to true once the updated CV file is ready to publish.
const RESUME_AVAILABLE = false;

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

// Helper component to wrap text characters for falling physics animation
const FallingText: React.FC<{ text: string }> = ({ text }) => {
  return (
    <span className="nav-falling-word">
      {text.split('').map((char, i) => {
        // Pseudo-random scattering rotation between -24deg and +24deg
        const rot = ((i * 19) % 49) - 24;
        const delay = i * 0.022;
        return (
          <span
            key={i}
            className="nav-menu-piece"
            style={{
              '--r': `${rot}deg`,
              '--d': `${delay}s`,
            } as React.CSSProperties}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        );
      })}
    </span>
  );
};

export const Navbar: React.FC = () => {
  const { lang, setLang, t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  // Close with scatter falling animation
  const handleClose = () => {
    if (isClosing) return;
    setIsClosing(true);
    // Wait for the pieces scatter animation to complete (~420ms) before unmounting
    setTimeout(() => {
      setOpen(false);
      setIsClosing(false);
    }, 420);
  };

  // Prevent scroll when dialog is active
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const navItems = [
    { label: t.nav.about, href: '#about' },
    { label: t.nav.skills, href: '#skills' },
    { label: t.nav.projects, href: '#projects' },
    { label: t.nav.experience, href: '#experience' },
    { label: t.nav.contact, href: '#contact' },
  ];

  return (
    <>
      {/* Floating Pill Header */}
      <header className="site-header" role="banner">
        <div className="header-inner">
          <a
            href="#"
            className="wordmark wave-target flex items-center gap-1.5"
            aria-label="Dwi Nafis Home"
          >
            <WaveText>Dika.</WaveText>
          </a>

          <div className="header-actions">
            {/* Language Switch */}
            <button
              onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
              className="text-xs font-bold px-2 py-1 rounded-md text-[#f8f7f4] hover:bg-[#30302d] transition-colors"
              aria-label="Toggle language"
            >
              {lang.toUpperCase()}
            </button>

            {/* Theme Toggle */}
            <button
              onClick={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                toggleTheme({
                  x: rect.left + rect.width / 2,
                  y: rect.top + rect.height / 2,
                });
              }}
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#f8f7f4] hover:bg-[#30302d] transition-colors"
              aria-label={theme === 'light' ? t.nav.themeDark : t.nav.themeLight}
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            {/* Menu Trigger */}
            <button
              onClick={() => setOpen(true)}
              className="w-10 h-8 rounded-full bg-[#f8f7f4] text-[#141414] flex items-center justify-center hover:bg-white transition-colors"
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Sliding Modal Navigation Drawer */}
      {open && (
        <>
          <div
            className={`nav-dialog-backdrop ${isClosing ? 'closing' : ''}`}
            onClick={handleClose}
            aria-hidden="true"
          />
          <aside
            className="nav-dialog"
            role="dialog"
            aria-modal="true"
            data-motion={isClosing ? 'closing' : 'open'}
          >
            <div className="nav-panel">
              {/* Close Button Top Right */}
              <div className="flex justify-end items-center">
                <button
                  onClick={handleClose}
                  className="flex items-center gap-3 text-lg font-bold text-[#141414] hover:opacity-85 transition-opacity"
                  aria-label="Close navigation"
                >
                  <FallingText text={lang === 'id' ? 'Tutup' : 'Close'} />
                  <span className="w-12 h-12 rounded-full bg-[#141414] text-[#fafafa] flex items-center justify-center transition-transform hover:rotate-90">
                    <X size={20} />
                  </span>
                </button>
              </div>

              {/* Primary Nav Links */}
              <div className="flex-1 flex flex-col justify-center gap-8 py-8">
                <nav className="nav-menu-primary flex flex-col gap-2">
                  {navItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={handleClose}
                      className="nav-menu-link"
                    >
                      <FallingText text={item.label} />
                    </a>
                  ))}
                </nav>

                {/* Secondary Links */}
                <div className="flex flex-wrap gap-4 pt-4 border-t border-[#deddd8]">
                  {RESUME_AVAILABLE ? (
                    <a
                      href="/Dwi_Nafis_Mahardika_Resume.md"
                      target="_blank"
                      className="wave-target inline-flex items-center gap-2 text-sm font-semibold text-[#5b5a57] hover:text-[#141414]"
                    >
                      <FileDown size={16} />
                      <WaveText>{t.nav.resume}</WaveText>
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      title={lang === 'id' ? 'CV sedang diperbarui' : 'CV is being updated'}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#5b5a57] opacity-60 cursor-not-allowed select-none"
                    >
                      <FileDown size={16} />
                      <span>{t.nav.resumeUpdating}</span>
                      <Clock size={14} />
                    </button>
                  )}
                  {import.meta.env.VITE_WHATSAPP_URL && (
                    <a
                      href={import.meta.env.VITE_WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="wave-target inline-flex items-center gap-2 text-sm font-semibold text-[#5b5a57] hover:text-[#141414]"
                    >
                      <WaveText>WhatsApp</WaveText>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>

              {/* Panel Footer */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#deddd8]">
                {import.meta.env.VITE_EMAIL && (
                  <a
                    href={`mailto:${import.meta.env.VITE_EMAIL}`}
                    className="wave-target text-sm font-semibold text-[#141414] hover:underline"
                  >
                    <WaveText>{import.meta.env.VITE_EMAIL}</WaveText>
                  </a>
                )}

                <div className="flex items-center gap-2">
                  {import.meta.env.VITE_LINKEDIN_URL && (
                    <a
                      href={import.meta.env.VITE_LINKEDIN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-[#141414] text-[#fafafa] flex items-center justify-center hover:-translate-y-1 transition-transform"
                      aria-label="LinkedIn"
                    >
                      <LinkedInIcon />
                    </a>
                  )}
                  {import.meta.env.VITE_GITHUB_URL && (
                    <a
                      href={import.meta.env.VITE_GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-[#141414] text-[#fafafa] flex items-center justify-center hover:-translate-y-1 transition-transform"
                      aria-label="GitHub"
                    >
                      <GitHubIcon />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </aside>
        </>
      )}
    </>
  );
};
