import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import { VideoAnswer, ScienceTopic, AgeGroup } from '../types';
import {
  HelpCircle,
  Play,
  GraduationCap,
  ShieldCheck,
  Send,
  CheckCircle,
  AlertTriangle,
  Captions,
  FileText
} from 'lucide-react';

interface AskScientistPageProps {
  onOpenVideoModal: (video: VideoAnswer) => void;
}

export const AskScientistPage: React.FC<AskScientistPageProps> = ({ onOpenVideoModal }) => {
  const { t } = useLanguage();
  const { videoAnswers, submitQuestion } = useData();

  const [selectedTopic, setSelectedTopic] = useState<ScienceTopic | 'All'>('All');

  // Question Submission Form State
  const [parentEmail, setParentEmail] = useState('');
  const [childAgeRange, setChildAgeRange] = useState<AgeGroup>('Ages 7–9');
  const [questionText, setQuestionText] = useState('');
  const [consentGiven, setConsentGiven] = useState(false);
  const [agreedNoMedicalInfo, setAgreedNoMedicalInfo] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const categories: (ScienceTopic | 'All')[] = [
    'All',
    'The Human Body',
    'The Heart',
    'The Brain',
    'Germs and the Immune System',
    'Cells',
    'DNA and Genetics',
    'Space',
    'Animals',
    'Plants',
    'The Environment',
    'Medical Careers'
  ];

  const filteredVideos = videoAnswers.filter(v => {
    if (v.status !== 'Published') return false;
    if (selectedTopic !== 'All' && v.topic !== selectedTopic) return false;
    return true;
  });

  const handleQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentEmail || !questionText || !consentGiven || !agreedNoMedicalInfo) return;

    submitQuestion({
      parentEmail,
      childAgeRange,
      questionText,
      consentGiven,
      agreedNoMedicalInfo
    });

    setSubmittedSuccess(true);
    setQuestionText('');
    setParentEmail('');
    setConsentGiven(false);
    setAgreedNoMedicalInfo(false);

    setTimeout(() => {
      setSubmittedSuccess(false);
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-sky-600 via-indigo-600 to-purple-700 rounded-3xl p-8 text-white shadow-xl space-y-3">
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-3 py-1 rounded-full text-xs font-bold">
          <GraduationCap className="w-4 h-4 text-sky-200" />
          <span>College Mentors & Role Models</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
          Ask a College Scientist
        </h1>
        <p className="text-sky-100 text-sm max-w-2xl leading-relaxed">
          Children submit general science questions and watch fun, short educational video answers created by approved college STEM mentors.
        </p>
      </div>

      {/* Prominent Medical Disclaimer Banner */}
      <div className="bg-amber-50 border-2 border-amber-200 rounded-3xl p-5 text-amber-950 flex items-start gap-4">
        <ShieldCheck className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h3 className="font-bold text-sm uppercase text-amber-900">
            Educational & Medical Disclaimer
          </h3>
          <p className="text-xs text-amber-800 leading-relaxed font-medium">
            TinyScientist provides general science and health education. It does not diagnose medical conditions or replace advice from a licensed healthcare professional.
          </p>
        </div>
      </div>

      {/* Categories Filter */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm space-y-2">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
          Filter Answers by Topic:
        </span>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedTopic(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedTopic === cat
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Videos Grid */}
      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900">
          Answered Science Questions ({filteredVideos.length})
        </h2>

        {filteredVideos.length === 0 ? (
          <div className="bg-slate-50 p-12 text-center rounded-3xl border border-slate-200 text-slate-500 space-y-2">
            <HelpCircle className="w-12 h-12 text-slate-300 mx-auto" />
            <p className="font-bold text-slate-700">No answered videos under this topic yet.</p>
            <p className="text-xs">Be the first parent to submit a question under this category!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredVideos.map((vid) => (
              <div
                key={vid.id}
                onClick={() => onOpenVideoModal(vid)}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-video bg-slate-900 overflow-hidden flex items-center justify-center">
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />
                    <div className="w-12 h-12 rounded-full bg-sky-500 group-hover:scale-110 text-white flex items-center justify-center shadow-lg relative z-10 transition-transform">
                      <Play className="w-6 h-6 fill-white ml-0.5" />
                    </div>
                    <span className="absolute top-3 left-3 bg-sky-600 text-white font-bold text-[10px] px-2.5 py-0.5 rounded-full z-10">
                      {vid.topic}
                    </span>
                    <span className="absolute bottom-3 right-3 bg-slate-950/80 text-slate-200 font-medium text-[10px] px-2 py-0.5 rounded z-10">
                      {vid.videoDuration}
                    </span>
                  </div>

                  <div className="p-5 space-y-2">
                    <h3 className="font-extrabold text-slate-900 text-base leading-snug group-hover:text-sky-600 transition-colors">
                      "{vid.questionTitle}"
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {vid.educationalResponse}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 border-t border-slate-100 mt-2 flex items-center justify-between text-xs">
                  <div className="space-y-0.5">
                    <span className="font-bold text-slate-900 block text-[11px]">{vid.volunteerName}</span>
                    <span className="text-[10px] text-slate-500 block">{vid.volunteerMajor}</span>
                  </div>
                  <span className="px-3 py-1 bg-sky-50 text-sky-700 font-bold rounded-xl group-hover:bg-sky-100 transition-colors">
                    Watch Answer
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Moderated COPPA Question Submission Form */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-md space-y-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 bg-sky-100 px-3 py-1 rounded-full">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>COPPA Compliant Question Submission</span>
          </div>
          <h2 className="text-2xl font-black text-slate-900">
            Submit a Science Question for College Mentors
          </h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            Parents or guardians submit questions. All questions enter a private moderation queue before publication. Children should never submit personal identifying information.
          </p>
        </div>

        {submittedSuccess ? (
          <div className="p-6 bg-emerald-50 border-2 border-emerald-200 rounded-2xl text-emerald-900 space-y-2">
            <div className="flex items-center gap-2 font-bold text-base text-emerald-800">
              <CheckCircle className="w-6 h-6 text-emerald-600" />
              <span>Question Received Successfully!</span>
            </div>
            <p className="text-xs text-emerald-700">
              Thank you! Your question has been routed to our private moderation queue. Once reviewed and answered by an approved college mentor, it will appear in our video library.
            </p>
          </div>
        ) : (
          <form onSubmit={handleQuestionSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Parent / Guardian Email (Private for moderation)
                </label>
                <input
                  type="email"
                  required
                  value={parentEmail}
                  onChange={(e) => setParentEmail(e.target.value)}
                  placeholder="parent@example.com"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-300 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Child's Age Group (No exact DOB)
                </label>
                <select
                  value={childAgeRange}
                  onChange={(e) => setChildAgeRange(e.target.value as AgeGroup)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-300 outline-none"
                >
                  <option value="Ages 4–6">Ages 4–6</option>
                  <option value="Ages 7–9">Ages 7–9</option>
                  <option value="Ages 10–12">Ages 10–12</option>
                  <option value="Ages 13–14">Ages 13–14</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                General Science Question
              </label>
              <textarea
                required
                rows={3}
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                placeholder="e.g. Why is blood red? How do lungs breathe air? Why do we have fingerprints?"
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-300 outline-none"
              />
            </div>

            {/* Checkboxes */}
            <div className="space-y-2 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-slate-700">
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={consentGiven}
                  onChange={(e) => setConsentGiven(e.target.checked)}
                  className="mt-0.5 rounded text-sky-600 focus:ring-sky-500"
                />
                <span>I am a parent/guardian submitting this science question on behalf of a child.</span>
              </label>

              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={agreedNoMedicalInfo}
                  onChange={(e) => setAgreedNoMedicalInfo(e.target.checked)}
                  className="mt-0.5 rounded text-sky-600 focus:ring-sky-500"
                />
                <span>I confirm this question contains no personal medical symptoms, names, addresses, or private details.</span>
              </label>
            </div>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 w-full py-3.5 bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-sm rounded-xl transition-all shadow-md shadow-sky-600/20"
            >
              <Send className="w-4 h-4" />
              <span>Submit Question to Private Moderation Queue</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
