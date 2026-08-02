import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import { Experiment, AgeGroup, DifficultyLevel } from '../types';
import {
  FlaskConical,
  Clock,
  ShieldAlert,
  Search,
  CheckCircle2,
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface ExperimentsPageProps {
  onOpenExperimentModal: (exp: Experiment) => void;
}

export const ExperimentsPage: React.FC<ExperimentsPageProps> = ({ onOpenExperimentModal }) => {
  const { t } = useLanguage();
  const { experiments } = useData();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAge, setSelectedAge] = useState<AgeGroup | 'All'>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | 'All'>('All');

  const ageGroups: (AgeGroup | 'All')[] = ['All', 'Ages 4–6', 'Ages 7–9', 'Ages 10–12', 'Ages 13–14'];

  const filteredExperiments = experiments.filter(exp => {
    if (exp.status !== 'Published') return false;
    if (selectedAge !== 'All' && exp.recommendedAge !== selectedAge) return false;
    if (selectedDifficulty !== 'All' && exp.difficulty !== selectedDifficulty) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = exp.title.toLowerCase().includes(q) || (exp.titleEs && exp.titleEs.toLowerCase().includes(q));
      const matchExplanation = exp.scientificExplanation.toLowerCase().includes(q);
      return matchTitle || matchExplanation;
    }

    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Header Banner */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-3xl p-8 text-white shadow-xl space-y-3">
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-3 py-1 rounded-full text-xs font-bold">
          <FlaskConical className="w-4 h-4 text-emerald-200" />
          <span>Hands-On Family STEM Labs</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
          Parent-and-Child Science Experiments
        </h1>
        <p className="text-emerald-100 text-sm max-w-2xl leading-relaxed">
          Safe, simple science activities children can conduct at home or in the classroom with household ingredients and adult supervision.
        </p>
      </div>

      {/* Safety Notice Banner */}
      <div className="bg-amber-50 border-2 border-amber-200 rounded-3xl p-5 text-amber-900 flex items-start gap-4">
        <ShieldAlert className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h3 className="font-extrabold text-sm uppercase text-amber-900">
            Safety First Guarantee
          </h3>
          <p className="text-xs text-amber-800 leading-relaxed font-medium">
            TinyScientist experiments never require hazardous chemicals, open flames, or sharp medical instruments. Experiments marked with an adult-supervision badge must always be performed alongside a parent, teacher, or responsible adult.
          </p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search experiments (e.g. DNA, lung, soap, bean)..."
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-300 outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500">Difficulty:</span>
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

        {/* Age Chips */}
        <div>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
            Filter by Age Group:
          </span>
          <div className="flex flex-wrap gap-2">
            {ageGroups.map((age) => (
              <button
                key={age}
                onClick={() => setSelectedAge(age)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedAge === age
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {age}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Experiments Grid */}
      {filteredExperiments.length === 0 ? (
        <div className="bg-slate-50 p-12 text-center rounded-3xl border border-slate-200 space-y-2">
          <FlaskConical className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="font-bold text-slate-700">No experiments match your search criteria</h3>
          <p className="text-xs text-slate-500">Try resetting filters or searching for "strawberries", "stethoscope", or "germs".</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExperiments.map((exp) => (
            <div
              key={exp.id}
              onClick={() => onOpenExperimentModal(exp)}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 bg-slate-100 overflow-hidden">
                  <img
                    src={exp.previewImageUrl}
                    alt={exp.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 flex flex-col gap-1">
                    <span className="bg-white/90 backdrop-blur text-emerald-900 font-bold text-[10px] px-2.5 py-1 rounded-full shadow-sm">
                      {exp.recommendedAge}
                    </span>
                  </div>
                  {exp.adultSupervisionRequired && (
                    <span className="absolute bottom-3 left-3 bg-rose-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow flex items-center gap-1">
                      <ShieldAlert className="w-3 h-3" /> Adult Supervision
                    </span>
                  )}
                </div>

                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-emerald-600" />
                      Est. {exp.estimatedMinutes} Mins
                    </span>
                    <span className="bg-amber-50 text-amber-900 px-2 py-0.5 rounded text-[10px]">
                      {exp.difficulty}
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-base leading-snug group-hover:text-emerald-700 transition-colors">
                    {exp.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {exp.scientificExplanation}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0 flex items-center justify-between border-t border-slate-100 mt-2 text-xs font-bold">
                <span className="text-slate-400 font-normal text-[11px]">
                  {exp.steps.length} Steps
                </span>
                <span className="px-4 py-2 bg-emerald-600 group-hover:bg-emerald-700 text-white rounded-xl shadow-sm transition-colors flex items-center gap-1">
                  <span>Start Lab Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
