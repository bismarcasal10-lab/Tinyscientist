import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import { Activity, Book, Experiment, VideoAnswer, PageView } from '../types';
import {
  X,
  Search,
  BookOpen,
  FlaskConical,
  FileText,
  HelpCircle,
  ArrowRight
} from 'lucide-react';

interface SearchModalProps {
  initialQuery: string;
  onClose: () => void;
  onNavigateToActivity: (act: Activity) => void;
  onNavigateToExperiment: (exp: Experiment) => void;
  onNavigateToBook: (book: Book) => void;
  onNavigateToVideo: (vid: VideoAnswer) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  initialQuery,
  onClose,
  onNavigateToActivity,
  onNavigateToExperiment,
  onNavigateToBook,
  onNavigateToVideo
}) => {
  const { t } = useLanguage();
  const { activities, experiments, books, videoAnswers } = useData();

  const [query, setQuery] = useState(initialQuery);
  const [activeTab, setActiveTab] = useState<'all' | 'activities' | 'experiments' | 'books' | 'videos'>('all');

  const q = query.toLowerCase().trim();

  // Search filter
  const matchedActivities = activities.filter(a =>
    a.title.toLowerCase().includes(q) ||
    a.description.toLowerCase().includes(q) ||
    a.topic.toLowerCase().includes(q)
  );

  const matchedExperiments = experiments.filter(e =>
    e.title.toLowerCase().includes(q) ||
    e.scientificExplanation.toLowerCase().includes(q)
  );

  const matchedBooks = books.filter(b =>
    b.title.toLowerCase().includes(q) ||
    b.author.toLowerCase().includes(q) ||
    b.summary.toLowerCase().includes(q) ||
    b.topic.toLowerCase().includes(q)
  );

  const matchedVideos = videoAnswers.filter(v =>
    v.questionTitle.toLowerCase().includes(q) ||
    v.educationalResponse.toLowerCase().includes(q) ||
    v.topic.toLowerCase().includes(q)
  );

  const totalResults = matchedActivities.length + matchedExperiments.length + matchedBooks.length + matchedVideos.length;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-sm flex items-start justify-center p-4 pt-12">
      <div className="bg-white rounded-3xl max-w-4xl w-full shadow-2xl border border-slate-100 overflow-hidden max-h-[88vh] flex flex-col">
        {/* Search Header Bar */}
        <div className="p-6 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by topic, keyword, title, age..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-300 rounded-2xl text-slate-900 font-medium text-base focus:ring-2 focus:ring-sky-300 outline-none shadow-sm"
            />
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 rounded-xl hover:bg-slate-200 transition-colors"
            aria-label="Close search modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tab Filters */}
        <div className="flex items-center gap-2 px-6 py-3 bg-white border-b border-slate-200 overflow-x-auto text-xs font-bold shrink-0">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 rounded-xl transition-colors ${activeTab === 'all' ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
          >
            All Results ({totalResults})
          </button>
          <button
            onClick={() => setActiveTab('activities')}
            className={`px-3 py-1.5 rounded-xl transition-colors ${activeTab === 'activities' ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
          >
            Activities ({matchedActivities.length})
          </button>
          <button
            onClick={() => setActiveTab('experiments')}
            className={`px-3 py-1.5 rounded-xl transition-colors ${activeTab === 'experiments' ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
          >
            Experiments ({matchedExperiments.length})
          </button>
          <button
            onClick={() => setActiveTab('books')}
            className={`px-3 py-1.5 rounded-xl transition-colors ${activeTab === 'books' ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
          >
            Books ({matchedBooks.length})
          </button>
          <button
            onClick={() => setActiveTab('videos')}
            className={`px-3 py-1.5 rounded-xl transition-colors ${activeTab === 'videos' ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
          >
            Q&A Videos ({matchedVideos.length})
          </button>
        </div>

        {/* Results List */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {totalResults === 0 ? (
            <div className="py-12 text-center text-slate-500 space-y-2">
              <Search className="w-12 h-12 text-slate-300 mx-auto" />
              <p className="font-bold text-slate-700">{t('common.searchNoResults')}</p>
              <p className="text-xs">Try searching for "heart", "DNA", "cells", "germs", "space", or "lungs".</p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Activities */}
              {(activeTab === 'all' || activeTab === 'activities') && matchedActivities.map(act => (
                <div
                  key={act.id}
                  onClick={() => {
                    onClose();
                    onNavigateToActivity(act);
                  }}
                  className="p-4 bg-sky-50/50 hover:bg-sky-50 rounded-2xl border border-sky-100 flex items-center justify-between gap-4 cursor-pointer transition-all hover:border-sky-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-sky-500 text-white flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] bg-sky-200 text-sky-900 px-2 py-0.5 rounded-full font-bold uppercase">
                          Printable Worksheet
                        </span>
                        <span className="text-xs font-bold text-slate-500">{act.recommendedAge}</span>
                      </div>
                      <h5 className="font-bold text-slate-900 text-sm">{act.title}</h5>
                      <p className="text-xs text-slate-600 line-clamp-1">{act.description}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-sky-600 shrink-0" />
                </div>
              ))}

              {/* Experiments */}
              {(activeTab === 'all' || activeTab === 'experiments') && matchedExperiments.map(exp => (
                <div
                  key={exp.id}
                  onClick={() => {
                    onClose();
                    onNavigateToExperiment(exp);
                  }}
                  className="p-4 bg-emerald-50/50 hover:bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center justify-between gap-4 cursor-pointer transition-all hover:border-emerald-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                      <FlaskConical className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded-full font-bold uppercase">
                          Experiment
                        </span>
                        <span className="text-xs font-bold text-slate-500">{exp.recommendedAge}</span>
                      </div>
                      <h5 className="font-bold text-slate-900 text-sm">{exp.title}</h5>
                      <p className="text-xs text-slate-600 line-clamp-1">{exp.scientificExplanation}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-emerald-600 shrink-0" />
                </div>
              ))}

              {/* Books */}
              {(activeTab === 'all' || activeTab === 'books') && matchedBooks.map(book => (
                <div
                  key={book.id}
                  onClick={() => {
                    onClose();
                    onNavigateToBook(book);
                  }}
                  className="p-4 bg-indigo-50/50 hover:bg-indigo-50 rounded-2xl border border-indigo-100 flex items-center justify-between gap-4 cursor-pointer transition-all hover:border-indigo-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] bg-indigo-200 text-indigo-900 px-2 py-0.5 rounded-full font-bold uppercase">
                          Book Catalog
                        </span>
                        <span className="text-xs font-bold text-slate-500">{book.recommendedAge}</span>
                      </div>
                      <h5 className="font-bold text-slate-900 text-sm">{book.title} (by {book.author})</h5>
                      <p className="text-xs text-slate-600 line-clamp-1">{book.summary}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-indigo-600 shrink-0" />
                </div>
              ))}

              {/* Q&A Videos */}
              {(activeTab === 'all' || activeTab === 'videos') && matchedVideos.map(vid => (
                <div
                  key={vid.id}
                  onClick={() => {
                    onClose();
                    onNavigateToVideo(vid);
                  }}
                  className="p-4 bg-purple-50/50 hover:bg-purple-50 rounded-2xl border border-purple-100 flex items-center justify-between gap-4 cursor-pointer transition-all hover:border-purple-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0">
                      <HelpCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] bg-purple-200 text-purple-900 px-2 py-0.5 rounded-full font-bold uppercase">
                          Scientist Video Q&A
                        </span>
                        <span className="text-xs font-bold text-slate-500">{vid.volunteerName}</span>
                      </div>
                      <h5 className="font-bold text-slate-900 text-sm">{vid.questionTitle}</h5>
                      <p className="text-xs text-slate-600 line-clamp-1">{vid.educationalResponse}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-purple-600 shrink-0" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
