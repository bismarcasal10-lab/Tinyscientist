import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import { PageView, Activity, Experiment, Book } from '../types';
import {
  Sparkles,
  BookOpen,
  FlaskConical,
  Building2,
  HelpCircle,
  ShieldCheck,
  ArrowRight,
  FileText,
  Printer,
  HeartHandshake,
  CheckCircle2,
  Clock,
  Star
} from 'lucide-react';

interface HomePageProps {
  setActivePage: (page: PageView) => void;
  onOpenActivityModal: (act: Activity) => void;
  onOpenExperimentModal: (exp: Experiment) => void;
  onOpenBookModal: (book: Book) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  setActivePage,
  onOpenActivityModal,
  onOpenExperimentModal,
  onOpenBookModal
}) => {
  const { t } = useLanguage();
  const { activities, experiments, books, impactStats } = useData();

  const publishedActivities = activities.filter(a => a.status === 'Published').slice(0, 3);
  const publishedExperiments = experiments.filter(e => e.status === 'Published').slice(0, 3);
  const publishedBooks = books.filter(b => b.status === 'Published').slice(0, 3);

  // Feature cards data
  const featureCards = [
    {
      id: 'activities' as PageView,
      title: t('cards.printableActivities'),
      desc: t('cards.printableActivitiesDesc'),
      icon: FileText,
      badge: 'Age 4–14',
      bgColor: 'bg-sky-500'
    },
    {
      id: 'experiments' as PageView,
      title: t('cards.scienceExperiments'),
      desc: t('cards.scienceExperimentsDesc'),
      icon: FlaskConical,
      badge: 'Parent & Child',
      bgColor: 'bg-emerald-600'
    },
    {
      id: 'books' as PageView,
      title: t('cards.freeBooks'),
      desc: t('cards.freeBooksDesc'),
      icon: BookOpen,
      badge: 'Public Domain',
      bgColor: 'bg-indigo-600'
    },
    {
      id: 'library-finder' as PageView,
      title: t('cards.libraryFinder'),
      desc: t('cards.libraryFinderDesc'),
      icon: Building2,
      badge: 'Free Access',
      bgColor: 'bg-purple-600'
    },
    {
      id: 'ask-scientist' as PageView,
      title: t('cards.askScientist'),
      desc: t('cards.askScientistDesc'),
      icon: HelpCircle,
      badge: 'College Mentors',
      bgColor: 'bg-amber-500'
    },
    {
      id: 'for-parents' as PageView,
      title: t('cards.forParents'),
      desc: t('cards.forParentsDesc'),
      icon: ShieldCheck,
      badge: 'Safety & Guidance',
      bgColor: 'bg-rose-500'
    }
  ];

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sky-500 via-sky-600 to-blue-700 text-white pt-12 pb-20 px-4 sm:px-6 lg:px-8 rounded-b-[2.5rem] shadow-xl">
        {/* Subtle decorative circles */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-emerald-400/20 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur px-4 py-1.5 rounded-full border border-white/20 text-xs sm:text-sm font-bold text-sky-100 shadow-sm">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Free Science & Health Education for Every Child</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
            {t('hero.headline')}
          </h1>

          <p className="text-base sm:text-xl text-sky-100 max-w-3xl mx-auto font-medium leading-relaxed">
            {t('hero.message')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => setActivePage('activities')}
              className="flex items-center gap-2 px-8 py-4 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-base rounded-2xl transition-all shadow-lg shadow-amber-500/25 transform hover:-translate-y-0.5"
            >
              <span>{t('hero.btnExplore')}</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => setActivePage('books')}
              className="flex items-center gap-2 px-8 py-4 bg-white/15 hover:bg-white/25 text-white font-black text-base rounded-2xl transition-all backdrop-blur border border-white/30"
            >
              <BookOpen className="w-5 h-5" />
              <span>{t('hero.btnFindBook')}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main 6 Feature Introduction Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-10">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Explore Free Learning Pathways
          </h2>
          <p className="text-slate-600 text-sm max-w-2xl mx-auto font-medium">
            Designed for curious young minds, parent guidance, and school activities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                onClick={() => setActivePage(card.id)}
                className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer hover:-translate-y-1"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`w-14 h-14 rounded-2xl ${card.bgColor} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-[11px] font-bold bg-slate-100 text-slate-700 px-3 py-1 rounded-full border border-slate-200">
                      {card.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-sky-600 transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed font-normal">
                      {card.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-sky-600 group-hover:text-sky-700">
                  <span>{t('common.explore')} {card.title}</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Printable Activities Section */}
      <section className="bg-slate-50 py-12 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-sky-700 text-xs font-bold uppercase tracking-wider bg-sky-100 px-3 py-1 rounded-full mb-1">
                <FileText className="w-3.5 h-3.5" />
                <span>Featured Printables</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                Popular Coloring & Worksheet Activities
              </h2>
            </div>
            <button
              onClick={() => setActivePage('activities')}
              className="flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:text-sky-800 bg-white px-4 py-2.5 rounded-xl border border-slate-200 shadow-sm"
            >
              <span>View All Activities</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {publishedActivities.map((act) => (
              <div
                key={act.id}
                onClick={() => onOpenActivityModal(act)}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 bg-slate-100 overflow-hidden">
                    <img
                      src={act.previewImageUrl}
                      alt={act.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur text-sky-800 font-bold text-[10px] px-2.5 py-1 rounded-full shadow-sm">
                      {act.recommendedAge}
                    </span>
                  </div>
                  <div className="p-5 space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                      {act.topic}
                    </span>
                    <h3 className="font-bold text-slate-900 text-base leading-snug">
                      {act.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {act.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 flex items-center justify-between text-xs font-bold text-sky-600">
                  <span className="flex items-center gap-1 text-slate-400 font-medium text-[11px]">
                    <Printer className="w-3.5 h-3.5" /> Ready to Print
                  </span>
                  <span className="bg-sky-50 px-3 py-1.5 rounded-xl hover:bg-sky-100 transition-colors">
                    {t('common.print')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Science Experiments Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-emerald-800 text-xs font-bold uppercase tracking-wider bg-emerald-100 px-3 py-1 rounded-full mb-1">
              <FlaskConical className="w-3.5 h-3.5 text-emerald-600" />
              <span>Safe Hands-On Experiments</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Simple Parent-and-Child Science Labs
            </h2>
          </div>
          <button
            onClick={() => setActivePage('experiments')}
            className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 shadow-sm"
          >
            <span>View All Experiments</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {publishedExperiments.map((exp) => (
            <div
              key={exp.id}
              onClick={() => onOpenExperimentModal(exp)}
              className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded-full">
                    {exp.recommendedAge}
                  </span>
                  <span className="text-slate-500 text-xs font-medium flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-emerald-600" />
                    {exp.estimatedMinutes} mins
                  </span>
                </div>

                <h3 className="font-extrabold text-slate-900 text-lg leading-snug">
                  {exp.title}
                </h3>

                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {exp.scientificExplanation}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md">
                  Adult Supervision
                </span>
                <span className="text-xs font-bold text-emerald-700 hover:underline">
                  View Lab Guide →
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Community Impact Ticker Banner */}
      <section className="bg-gradient-to-r from-slate-900 via-sky-950 to-indigo-950 text-white py-12 px-4 sm:px-6 lg:px-8 rounded-3xl max-w-7xl mx-auto shadow-2xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-black text-sky-400">
              {impactStats.booksDelivered.toLocaleString()}
            </span>
            <p className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              Books Delivered
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-black text-emerald-400">
              {impactStats.worksheetsPrinted.toLocaleString()}
            </span>
            <p className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              Worksheets Printed
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-black text-amber-400">
              {impactStats.communitiesServed}
            </span>
            <p className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              Communities Served
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-black text-purple-400">
              {impactStats.activeVolunteersCount}
            </span>
            <p className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              College Mentors
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
