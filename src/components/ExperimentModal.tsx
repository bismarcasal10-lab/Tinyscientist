import React, { useState } from 'react';
import { Experiment } from '../types';
import { useLanguage } from '../context/LanguageContext';
import {
  X,
  FlaskConical,
  Clock,
  ShieldAlert,
  CheckSquare,
  Square,
  HelpCircle,
  Lightbulb,
  Printer,
  Sparkles,
  BookOpen
} from 'lucide-react';

interface ExperimentModalProps {
  experiment: Experiment | null;
  onClose: () => void;
  onNavigateToActivity?: (actId: string) => void;
  onNavigateToBook?: (bookId: string) => void;
}

export const ExperimentModal: React.FC<ExperimentModalProps> = ({
  experiment,
  onClose,
  onNavigateToActivity,
  onNavigateToBook
}) => {
  const { language, t } = useLanguage();
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  if (!experiment) return null;

  const isEs = language === 'es';
  const title = isEs && experiment.titleEs ? experiment.titleEs : experiment.title;
  const explanation = isEs && experiment.scientificExplanationEs ? experiment.scientificExplanationEs : experiment.scientificExplanation;
  const materials = isEs && experiment.materialsNeededEs ? experiment.materialsNeededEs : experiment.materialsNeeded;
  const warnings = isEs && experiment.safetyWarningsEs ? experiment.safetyWarningsEs : experiment.safetyWarnings;
  const questions = isEs && experiment.questionsToThinkAboutEs ? experiment.questionsToThinkAboutEs : experiment.questionsToThinkAbout;

  const toggleStep = (stepNum: number) => {
    setCompletedSteps(prev =>
      prev.includes(stepNum) ? prev.filter(s => s !== stepNum) : [...prev, stepNum]
    );
  };

  const handlePrintSheet = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl border border-slate-100 overflow-hidden my-8 max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-emerald-600 text-white p-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
              <FlaskConical className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-emerald-100 font-bold">
                Parent & Child Science Experiment
              </span>
              <h3 className="text-xl font-black">{title}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-emerald-100 hover:text-white hover:bg-emerald-700/50 rounded-xl transition-colors"
            aria-label="Close experiment modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1 text-slate-800 font-sans print:p-0">
          {/* Metadata Bar */}
          <div className="flex flex-wrap items-center gap-3 bg-emerald-50/60 p-4 rounded-2xl border border-emerald-100">
            <span className="bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full">
              {experiment.recommendedAge}
            </span>
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <Clock className="w-4 h-4 text-emerald-600" />
              <span>Est. {experiment.estimatedMinutes} mins</span>
            </div>
            <span className="bg-amber-100 text-amber-900 text-xs font-bold px-3 py-1 rounded-full border border-amber-200">
              Difficulty: {experiment.difficulty}
            </span>
            {experiment.adultSupervisionRequired && (
              <span className="bg-rose-100 text-rose-900 text-xs font-bold px-3 py-1 rounded-full border border-rose-200 flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                Adult Supervision Required
              </span>
            )}
          </div>

          {/* Safety Warnings Banner */}
          {warnings && warnings.length > 0 && (
            <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-4 text-rose-900 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-sm text-rose-800">
                <ShieldAlert className="w-5 h-5 text-rose-600" />
                <span>{t('common.safetyWarning')}</span>
              </div>
              <ul className="list-disc list-inside text-xs space-y-1 text-rose-800 font-medium">
                {warnings.map((warn, idx) => (
                  <li key={idx}>{warn}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Image Illustration */}
          <div className="rounded-2xl overflow-hidden border border-slate-200">
            <img
              src={experiment.previewImageUrl}
              alt={title}
              className="w-full max-h-60 object-cover"
            />
            <p className="p-2 text-center text-xs text-slate-400 bg-slate-50 border-t border-slate-100">
              [Human-created artwork placeholder - Experiment setup illustration]
            </p>
          </div>

          {/* Materials Checklist */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-emerald-600" />
              {t('common.materials')}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-slate-700">
              {materials.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Step-by-Step Interactive Guide */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                Step-by-Step Experiment Guide
              </h4>
              <span className="text-xs font-bold text-emerald-700">
                {completedSteps.length} of {experiment.steps.length} Steps Done
              </span>
            </div>

            <div className="space-y-3">
              {experiment.steps.map((step) => {
                const isChecked = completedSteps.includes(step.stepNumber);
                const stepTitle = isEs && step.titleEs ? step.titleEs : step.title;
                const stepInstr = isEs && step.instructionEs ? step.instructionEs : step.instruction;

                return (
                  <div
                    key={step.stepNumber}
                    onClick={() => toggleStep(step.stepNumber)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                      isChecked
                        ? 'bg-emerald-50/80 border-emerald-300'
                        : 'bg-white border-slate-200 hover:border-emerald-300'
                    }`}
                  >
                    <button type="button" className="mt-0.5 shrink-0 text-emerald-600">
                      {isChecked ? (
                        <CheckSquare className="w-5 h-5 text-emerald-600 fill-emerald-100" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-400" />
                      )}
                    </button>
                    <div>
                      <h5 className={`text-sm font-bold ${isChecked ? 'line-through text-slate-500' : 'text-slate-900'}`}>
                        Step {step.stepNumber}: {stepTitle}
                      </h5>
                      <p className={`text-xs mt-1 leading-relaxed ${isChecked ? 'text-slate-400' : 'text-slate-600'}`}>
                        {stepInstr}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Scientific Explanation */}
          <div className="bg-sky-50 p-5 rounded-2xl border border-sky-200 space-y-2">
            <div className="flex items-center gap-2 font-bold text-sky-900 text-sm">
              <Lightbulb className="w-5 h-5 text-amber-500" />
              <span>Scientific Explanation</span>
            </div>
            <p className="text-xs sm:text-sm text-sky-900 leading-relaxed font-medium">
              {explanation}
            </p>
          </div>

          {/* Questions to Think About */}
          {questions && questions.length > 0 && (
            <div className="bg-indigo-50/80 p-5 rounded-2xl border border-indigo-200 space-y-2">
              <div className="flex items-center gap-2 font-bold text-indigo-900 text-sm">
                <HelpCircle className="w-5 h-5 text-indigo-600" />
                <span>Questions for the Child to Think About</span>
              </div>
              <ul className="list-disc list-inside text-xs sm:text-sm text-indigo-900 space-y-1">
                {questions.map((q, idx) => (
                  <li key={idx}>{q}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Related Links */}
          <div className="flex flex-wrap gap-3 pt-2">
            {experiment.relatedActivityId && onNavigateToActivity && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateToActivity(experiment.relatedActivityId!);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-sky-100 hover:bg-sky-200 text-sky-900 font-bold text-xs rounded-xl transition-colors border border-sky-200"
              >
                <Sparkles className="w-4 h-4 text-sky-600" />
                <span>View Related Printable Worksheet</span>
              </button>
            )}

            {experiment.relatedBookId && onNavigateToBook && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateToBook(experiment.relatedBookId!);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-100 hover:bg-indigo-200 text-indigo-900 font-bold text-xs rounded-xl transition-colors border border-indigo-200"
              >
                <BookOpen className="w-4 h-4 text-indigo-600" />
                <span>View Recommended STEM Book</span>
              </button>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 p-4 md:p-6 border-t border-slate-200 flex items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-sm rounded-xl transition-colors"
          >
            {t('common.close')}
          </button>

          <button
            type="button"
            onClick={handlePrintSheet}
            className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-emerald-600/20"
          >
            <Printer className="w-4 h-4" />
            <span>{t('common.print')} Instruction Sheet</span>
          </button>
        </div>
      </div>
    </div>
  );
};
