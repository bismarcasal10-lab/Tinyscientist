import React from 'react';
import { Activity } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import {
  X,
  Printer,
  Download,
  ShieldAlert,
  BookOpen,
  Sparkles,
  CheckCircle2,
  FileText
} from 'lucide-react';

interface PrintModalProps {
  activity: Activity | null;
  onClose: () => void;
  onNavigateToExperiment?: (expId: string) => void;
}

export const PrintModal: React.FC<PrintModalProps> = ({ activity, onClose, onNavigateToExperiment }) => {
  const { language, t } = useLanguage();
  const { incrementActivityDownloads } = useData();

  if (!activity) return null;

  const isEs = language === 'es';
  const title = isEs && activity.titleEs ? activity.titleEs : activity.title;
  const description = isEs && activity.descriptionEs ? activity.descriptionEs : activity.description;
  const instructions = isEs && activity.instructionsEs ? activity.instructionsEs : activity.instructions;
  const safety = isEs && activity.safetyNotesEs ? activity.safetyNotesEs : activity.safetyNotes;

  const handlePrint = () => {
    incrementActivityDownloads(activity.id);
    window.print();
  };

  const handleDownloadPdf = () => {
    incrementActivityDownloads(activity.id);
    // Create a Blob simulation download for offline printable sheet
    const content = `TinyScientist Printable Worksheet
==================================
Title: ${title}
Age Group: ${activity.recommendedAge}
Topic: ${activity.topic}
Difficulty: ${activity.difficulty}

Description:
${description}

Parent & Teacher Instructions:
${instructions}

Safety Notes:
${safety || 'Standard child activity safety apply.'}

Tagline: Learn. Read. Discover. Grow.
Website: TinyScientist Educational Platform
`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${activity.pdfPlaceholderName || 'tinyscientist_worksheet.txt'}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl border border-slate-100 overflow-hidden my-8 max-h-[90vh] flex flex-col">
        {/* Header Bar */}
        <div className="bg-sky-600 text-white p-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-sky-200 font-bold">
                TinyScientist Printable Worksheet
              </span>
              <h3 className="text-xl font-black">{title}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-sky-200 hover:text-white hover:bg-sky-700/50 rounded-xl transition-colors"
            aria-label="Close worksheet modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Printable Area Container */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1 text-slate-800 font-sans print:p-0">
          {/* Metadata Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-sky-100 text-sky-800 text-xs font-bold px-3 py-1 rounded-full border border-sky-200">
              {activity.recommendedAge}
            </span>
            <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">
              {activity.topic}
            </span>
            <span className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full border border-amber-200">
              {t('common.difficulty')}: {activity.difficulty}
            </span>
            <span className="bg-slate-100 text-slate-700 text-xs font-medium px-3 py-1 rounded-full">
              Downloads: {activity.downloadsCount + 1}
            </span>
          </div>

          {/* Preview Image / Vector Illustration Placeholder */}
          <div className="relative rounded-2xl overflow-hidden border-2 border-dashed border-sky-200 bg-sky-50/50 p-4 text-center">
            <img
              src={activity.previewImageUrl}
              alt={activity.imageAlt}
              className="w-full max-h-64 object-cover rounded-xl shadow-sm mx-auto"
            />
            <div className="mt-2 text-xs text-slate-500 font-medium">
              [Human-created artwork placeholder - Clean educational printable line art]
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">
              Overview
            </h4>
            <p className="text-slate-700 text-base leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
              {description}
            </p>
          </div>

          {/* Instructions */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">
              Parent & Teacher Instructions
            </h4>
            <div className="bg-sky-50/60 p-4 rounded-2xl border border-sky-100 text-slate-800 whitespace-pre-line text-sm leading-relaxed">
              {instructions}
            </div>
          </div>

          {/* Safety Notes */}
          {safety && (
            <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-bold uppercase text-amber-900 tracking-wider">
                  Safety Note
                </h5>
                <p className="text-xs text-amber-800 mt-0.5">{safety}</p>
              </div>
            </div>
          )}

          {/* Related Experiment Link */}
          {activity.relatedExperimentId && onNavigateToExperiment && (
            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-emerald-600" />
                <span className="text-xs font-bold text-emerald-900">
                  Try the hands-on experiment related to this sheet!
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateToExperiment(activity.relatedExperimentId!);
                }}
                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition-colors"
              >
                Go to Experiment
              </button>
            </div>
          )}
        </div>

        {/* Action Footer Buttons */}
        <div className="bg-slate-50 p-4 md:p-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-sm rounded-xl transition-colors"
          >
            {t('common.close')}
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-emerald-600/20"
            >
              <Download className="w-4 h-4" />
              <span>{t('common.downloadPdf')}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="flex items-center gap-2 px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-sky-600/20"
            >
              <Printer className="w-4 h-4" />
              <span>{t('common.print')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
