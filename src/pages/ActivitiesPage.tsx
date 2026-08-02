import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import { Activity, AgeGroup, ScienceTopic, DifficultyLevel } from '../types';
import {
  FileText,
  Search,
  Filter,
  Printer,
  Download,
  Sparkles,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface ActivitiesPageProps {
  onOpenActivityModal: (act: Activity) => void;
  onNavigateToExperiment?: (expId: string) => void;
}

export const ActivitiesPage: React.FC<ActivitiesPageProps> = ({
  onOpenActivityModal,
  onNavigateToExperiment
}) => {
  const { t } = useLanguage();
  const { activities } = useData();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAge, setSelectedAge] = useState<AgeGroup | 'All'>('All');
  const [selectedTopic, setSelectedTopic] = useState<ScienceTopic | 'All'>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | 'All'>('All');

  const ageGroups: (AgeGroup | 'All')[] = ['All', 'Ages 4–6', 'Ages 7–9', 'Ages 10–12', 'Ages 13–14'];
  
  const topicsList: (ScienceTopic | 'All')[] = [
    'All',
    'The Human Body',
    'The Heart',
    'The Brain',
    'Bones and Muscles',
    'Cells',
    'DNA and Genetics',
    'Germs and the Immune System',
    'Healthy Eating',
    'Animals',
    'Plants',
    'Space',
    'The Environment',
    'Medical Careers',
    'Famous Scientists'
  ];

  const filteredActivities = activities.filter(act => {
    if (act.status !== 'Published') return false;
    if (selectedAge !== 'All' && act.recommendedAge !== selectedAge) return false;
    if (selectedTopic !== 'All' && act.topic !== selectedTopic) return false;
    if (selectedDifficulty !== 'All' && act.difficulty !== selectedDifficulty) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = act.title.toLowerCase().includes(q) || (act.titleEs && act.titleEs.toLowerCase().includes(q));
      const matchDesc = act.description.toLowerCase().includes(q);
      const matchTopic = act.topic.toLowerCase().includes(q);
      return matchTitle || matchDesc || matchTopic;
    }

    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Header Banner */}
      <div className="bg-gradient-to-r from-sky-500 to-blue-600 rounded-3xl p-8 text-white shadow-xl space-y-3">
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-3 py-1 rounded-full text-xs font-bold">
          <FileText className="w-4 h-4 text-sky-200" />
          <span>Free Educational Downloads</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
          Printable Activities & Coloring Pages
        </h1>
        <p className="text-sky-100 text-sm max-w-2xl leading-relaxed">
          Free science coloring sheets, anatomy diagrams, vocabulary puzzles, and STEM challenges for home, classrooms, and libraries.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Keyword Search */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search worksheets by name or keyword..."
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-300 outline-none"
            />
          </div>

          {/* Difficulty Filter */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <span className="text-xs font-bold text-slate-500 whitespace-nowrap">Difficulty:</span>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value as any)}
              className="px-3 py-2 text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl text-slate-700 outline-none"
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        {/* Age Group Selector Chips */}
        <div>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
            Filter by Recommended Age:
          </span>
          <div className="flex flex-wrap gap-2">
            {ageGroups.map((age) => (
              <button
                key={age}
                onClick={() => setSelectedAge(age)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedAge === age
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {age}
              </button>
            ))}
          </div>
        </div>

        {/* Topic Selector Chips */}
        <div>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
            Filter by Science Topic:
          </span>
          <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto pr-2 scrollbar-thin">
            {topicsList.map((top) => (
              <button
                key={top}
                onClick={() => setSelectedTopic(top)}
                className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all ${
                  selectedTopic === top
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {top}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Activities Grid */}
      {filteredActivities.length === 0 ? (
        <div className="bg-slate-50 p-12 text-center rounded-3xl border border-slate-200 space-y-3">
          <FileText className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="font-bold text-slate-700 text-base">No worksheets found matching those filters</h3>
          <p className="text-xs text-slate-500">Try choosing a different age group or resetting your topic selection.</p>
          <button
            onClick={() => {
              setSelectedAge('All');
              setSelectedTopic('All');
              setSelectedDifficulty('All');
              setSearchQuery('');
            }}
            className="px-4 py-2 bg-sky-600 text-white text-xs font-bold rounded-xl"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredActivities.map((act) => (
            <div
              key={act.id}
              onClick={() => onOpenActivityModal(act)}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-52 bg-slate-100 overflow-hidden">
                  <img
                    src={act.previewImageUrl}
                    alt={act.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 flex flex-col gap-1">
                    <span className="bg-white/90 backdrop-blur text-sky-800 font-bold text-[10px] px-2.5 py-1 rounded-full shadow-sm">
                      {act.recommendedAge}
                    </span>
                  </div>
                  <span className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {act.difficulty}
                  </span>
                </div>

                <div className="p-5 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
                    {act.topic}
                  </span>
                  <h3 className="font-bold text-slate-900 text-base leading-snug group-hover:text-sky-600 transition-colors">
                    {act.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {act.description}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0 flex items-center justify-between border-t border-slate-100 mt-2 text-xs font-bold">
                <span className="text-slate-400 font-normal text-[11px]">
                  Downloads: {act.downloadsCount}
                </span>
                <span className="px-4 py-2 bg-sky-600 group-hover:bg-sky-700 text-white rounded-xl shadow-sm transition-colors flex items-center gap-1.5">
                  <Printer className="w-3.5 h-3.5" />
                  <span>Preview & Print</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
