import React, { useEffect, useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import type { LegalLang } from './legal-info';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  /** Renders the document in the chosen language. */
  children: (lang: LegalLang) => React.ReactNode;
}

/**
 * Bottom-sheet modal for the Impressum and the privacy policy. Legal texts
 * exist in German (authoritative) and English; the German site language opens
 * the German text, every other language opens the English one.
 */
const LegalModal: React.FC<LegalModalProps> = ({ isOpen, onClose, title, children }) => {
  const { language } = useLanguage();
  const [lang, setLang] = useState<LegalLang>(language === 'DE' ? 'de' : 'en');

  useEffect(() => {
    if (isOpen) setLang(language === 'DE' ? 'de' : 'en');
  }, [isOpen, language]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const tab = (value: LegalLang, label: string) => (
    <button
      type="button"
      onClick={() => setLang(value)}
      aria-pressed={lang === value}
      className={`px-3 py-1.5 rounded-full text-xs font-bold tracking-wider transition-colors ${
        lang === value ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center">
      <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm" onClick={onClose}></div>

      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative w-full max-w-6xl max-h-[90vh] bg-white/95 backdrop-blur-xl rounded-t-3xl shadow-2xl overflow-hidden"
      >
        <div className="flex justify-center pt-4 pb-2">
          <div className="w-12 h-1.5 bg-stone-300 rounded-full"></div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 z-10 p-2 bg-white/80 rounded-full hover:bg-stone-100 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-stone-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="overflow-y-auto max-h-[calc(90vh-60px)] px-6 md:px-12 py-8">
          <div className="max-w-3xl mx-auto">
            <div className="flex gap-2 mb-6" role="group" aria-label="Language">
              {tab('de', 'DEUTSCH')}
              {tab('en', 'ENGLISH')}
            </div>
            <div lang={lang} className="legal-doc text-stone-700 leading-relaxed space-y-8">
              {children(lang)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalModal;
