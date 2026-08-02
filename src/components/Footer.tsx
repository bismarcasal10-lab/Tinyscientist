import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PageView } from '../types';
import {
  FlaskConical,
  ShieldCheck,
  Heart,
  BookOpen,
  Lock,
  ExternalLink,
  Sparkles
} from 'lucide-react';

interface FooterProps {
  setActivePage: (page: PageView) => void;
  openLegalModal: (tabKey: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActivePage, openLegalModal }) => {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500 flex items-center justify-center text-white shadow-md">
                <FlaskConical className="w-6 h-6" />
              </div>
              <span className="text-xl font-black text-white tracking-tight">
                Tiny<span className="text-sky-400">Scientist</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 font-medium leading-relaxed">
              {t('brand.tagline')}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed bg-slate-800/80 p-3 rounded-xl border border-slate-700/60">
              A child-friendly science and health-literacy platform for elementary and middle-school children, families, teachers, and college mentors.
            </p>
          </div>

          {/* Quick Nav Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-sky-400" />
              {t('footer.quickLinks')}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => setActivePage('activities')} className="hover:text-sky-400 transition-colors">
                  {t('nav.activities')}
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('experiments')} className="hover:text-sky-400 transition-colors">
                  {t('nav.experiments')}
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('books')} className="hover:text-sky-400 transition-colors">
                  {t('nav.books')}
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('library-finder')} className="hover:text-sky-400 transition-colors">
                  {t('nav.libraryFinder')}
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('ask-scientist')} className="hover:text-sky-400 transition-colors">
                  {t('nav.askScientist')}
                </button>
              </li>
            </ul>
          </div>

          {/* Community & Volunteer Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
              <Heart className="w-4 h-4 text-coral-400" />
              Get Involved
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => setActivePage('for-parents')} className="hover:text-sky-400 transition-colors">
                  {t('nav.forParents')}
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('for-volunteers')} className="hover:text-sky-400 transition-colors">
                  {t('nav.forVolunteers')}
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('donate')} className="hover:text-sky-400 transition-colors">
                  {t('nav.donate')}
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('about-us')} className="hover:text-sky-400 transition-colors">
                  {t('nav.aboutUs')}
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & Safety Policies */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              {t('footer.legalSafety')}
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => openLegalModal('privacy')} className="hover:text-white transition-colors">
                  {t('footer.privacyPolicy')}
                </button>
              </li>
              <li>
                <button onClick={() => openLegalModal('terms')} className="hover:text-white transition-colors">
                  {t('footer.termsOfUse')}
                </button>
              </li>
              <li>
                <button onClick={() => openLegalModal('child-safety')} className="hover:text-white transition-colors">
                  {t('footer.childSafety')}
                </button>
              </li>
              <li>
                <button onClick={() => openLegalModal('disclaimer')} className="hover:text-white transition-colors">
                  {t('footer.disclaimerLink')}
                </button>
              </li>
              <li>
                <button onClick={() => openLegalModal('transparency')} className="hover:text-white transition-colors">
                  {t('footer.transparency')}
                </button>
              </li>
              <li>
                <button onClick={() => openLegalModal('accessibility')} className="hover:text-white transition-colors">
                  {t('footer.accessibility')}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer Banner */}
        <div className="bg-slate-800/90 rounded-2xl p-4 mb-8 border border-slate-700/80 text-xs text-slate-300 space-y-2">
          <div className="flex items-center gap-2 text-amber-400 font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>Educational & Medical Disclaimer</span>
          </div>
          <p className="leading-relaxed">
            {t('footer.disclaimer')}
          </p>
        </div>

        {/* Bottom Rights & Admin Lock */}
        <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} TinyScientist. {t('footer.rights')}</p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setActivePage('admin')}
              className="flex items-center gap-1.5 text-slate-400 hover:text-amber-400 transition-colors"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Administrator Moderation Portal</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
