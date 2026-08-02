import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import { PageView } from '../types';
import {
  Search,
  Globe,
  Sparkles,
  BookOpen,
  FlaskConical,
  HeartHandshake,
  HelpCircle,
  Menu,
  X,
  ShieldCheck,
  Building2,
  FileText,
  Lock,
  UserCheck
} from 'lucide-react';

interface HeaderProps {
  activePage: PageView;
  setActivePage: (page: PageView) => void;
  openSearchWithQuery?: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activePage, setActivePage, openSearchWithQuery }) => {
  const { language, setLanguage, t } = useLanguage();
  const { isAdminLoggedIn } = useData();
  const [searchInput, setSearchInput] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim() && openSearchWithQuery) {
      openSearchWithQuery(searchInput.trim());
    }
  };

  const navItems: { id: PageView; labelKey: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'home', labelKey: 'nav.home', icon: Sparkles },
    { id: 'activities', labelKey: 'nav.activities', icon: FileText },
    { id: 'experiments', labelKey: 'nav.experiments', icon: FlaskConical },
    { id: 'books', labelKey: 'nav.books', icon: BookOpen },
    { id: 'library-finder', labelKey: 'nav.libraryFinder', icon: Building2 },
    { id: 'ask-scientist', labelKey: 'nav.askScientist', icon: HelpCircle },
    { id: 'for-parents', labelKey: 'nav.forParents', icon: ShieldCheck },
    { id: 'for-volunteers', labelKey: 'nav.forVolunteers', icon: UserCheck },
    { id: 'donate', labelKey: 'nav.donate', icon: HeartHandshake },
    { id: 'about-us', labelKey: 'nav.aboutUs', icon: Sparkles },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white shadow-md">
      {/* Top Bar: Logo, Search, Language, Admin Badge */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Logo & Tagline */}
        <div 
          onClick={() => setActivePage('home')} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-500 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-sky-500/20 group-hover:scale-105 transition-transform duration-200">
            <FlaskConical className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-black tracking-tight text-slate-900 font-sans">
                Tiny<span className="text-sky-600">Scientist</span>
              </span>
              <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full border border-emerald-200 hidden sm:inline-block">
                Free & Safe
              </span>
            </div>
            <p className="text-xs font-medium text-slate-500 tracking-wide">
              {t('brand.tagline')}
            </p>
          </div>
        </div>

        {/* Global Search Bar */}
        <form onSubmit={handleSearchSubmit} className="flex-1 max-w-md mx-2 min-w-[220px]">
          <div className="relative">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={t('header.searchPlaceholder')}
              className="w-full pl-10 pr-24 py-2 text-sm bg-slate-50 hover:bg-slate-100/80 focus:bg-white text-slate-800 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <button
              type="submit"
              className="absolute right-1 top-1 bottom-1 px-3 bg-sky-600 hover:bg-sky-700 text-white font-semibold text-xs rounded-lg transition-colors"
            >
              {t('header.searchButton')}
            </button>
          </div>
        </form>

        {/* Language Selector & Admin Controls */}
        <div className="flex items-center gap-3">
          {/* Language Selector */}
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
            <Globe className="w-4 h-4 text-slate-500 ml-1.5" />
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
                language === 'en'
                  ? 'bg-white text-sky-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('es')}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
                language === 'es'
                  ? 'bg-white text-sky-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ES
            </button>
          </div>

          {/* Admin Panel Link */}
          <button
            type="button"
            onClick={() => setActivePage('admin')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
              activePage === 'admin' || isAdminLoggedIn
                ? 'bg-amber-500 text-white border-amber-600 shadow-sm'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
            title="Administrator Dashboard"
          >
            <Lock className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t('header.adminAccess')}</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-xl focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Large Blue Navigation Bar */}
      <nav className="bg-sky-600 text-white shadow-inner hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between overflow-x-auto py-1 scrollbar-none">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-white text-sky-700 shadow-md transform -translate-y-0.5'
                      : 'text-sky-50 hover:bg-sky-500/80 hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-sky-600' : 'text-sky-200'}`} />
                  <span>{t(item.labelKey)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-sky-600 text-white border-t border-sky-500 px-4 pt-2 pb-4 space-y-1 shadow-2xl">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActivePage(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm text-left transition-all ${
                  isActive
                    ? 'bg-white text-sky-800 shadow-md'
                    : 'text-sky-50 hover:bg-sky-500'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-sky-600' : 'text-sky-200'}`} />
                <span>{t(item.labelKey)}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
