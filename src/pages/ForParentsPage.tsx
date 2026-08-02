import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  ShieldCheck,
  BookOpen,
  FlaskConical,
  HelpCircle,
  AlertTriangle,
  Globe,
  Sparkles,
  ChevronDown,
  Send,
  CheckCircle,
  FileText
} from 'lucide-react';

interface ForParentsPageProps {
  openLegalModal: (key: string) => void;
}

export const ForParentsPage: React.FC<ForParentsPageProps> = ({ openLegalModal }) => {
  const { t } = useLanguage();

  const [reportReason, setReportReason] = useState('');
  const [reportEmail, setReportEmail] = useState('');
  const [reportSubmitted, setReportSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportReason || !reportEmail) return;
    setReportSubmitted(true);
    setTimeout(() => {
      setReportSubmitted(false);
      setReportReason('');
      setReportEmail('');
    }, 3000);
  };

  const faqs = [
    {
      q: 'Is TinyScientist completely free to use for families and teachers?',
      a: 'Yes, 100% free! All printable activities, coloring sheets, experiment guides, public domain books, and college scientist Q&A videos are freely available without any subscription or mandatory account registration.'
    },
    {
      q: 'How does TinyScientist protect children’s online privacy (COPPA)?',
      a: 'We do not require children to create accounts, nor do we collect full names, email addresses, phone numbers, or photographs from children. Questions and reviews must be submitted through a parent or responsible adult, and email addresses are stored in a private moderation queue.'
    },
    {
      q: 'Are the science experiments safe for young elementary children?',
      a: 'All experiments use safe, everyday household materials (water, paper towels, food coloring, baking soda, dish soap). Any activity marked with an Adult Supervision badge should be conducted alongside a parent or teacher.'
    },
    {
      q: 'How are video answers and printable activities reviewed for medical and scientific accuracy?',
      a: 'Content undergoes a strict moderation workflow. Medical and biology topics are reviewed by licensed physicians, science educators, or qualified content reviewers before being published.'
    },
    {
      q: 'Does TinyScientist offer Spanish language support?',
      a: 'Yes! You can toggle between English and Spanish at any time using the language selector in the top header.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-rose-500 via-pink-600 to-purple-600 rounded-3xl p-8 text-white shadow-xl space-y-3">
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-3 py-1 rounded-full text-xs font-bold">
          <ShieldCheck className="w-4 h-4 text-rose-200" />
          <span>Parent & Educator Resource Hub</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
          Guidance for Parents, Teachers & Guardians
        </h1>
        <p className="text-rose-100 text-sm max-w-2xl leading-relaxed">
          Everything you need to know about safety, choosing age-appropriate books, encouraging curiosity, screen time, and privacy rules.
        </p>
      </div>

      {/* Guide Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card 1 */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-slate-900 text-lg">Choosing Age-Appropriate Books</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Match reading levels with your child’s grade. Look for clear illustrations, vocabulary definitions, and interactive questions at the end of chapters.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
            <FlaskConical className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-slate-900 text-lg">Experiment Safety Guidance</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Review the materials list together before beginning. Ensure a clutter-free work surface, use child-safe scissors, and follow step-by-step instructions.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-slate-900 text-lg">Tips for Encouraging Curiosity</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Ask open-ended questions like "Why do you think that happened?" or "What should we test next?" Celebrate questions as much as correct answers.
          </p>
        </div>

        {/* Card 4 */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
            <HelpCircle className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-slate-900 text-lg">Screen-Time & Video Guidance</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Our Q&A videos are short (under 3 minutes) and educational. Watch together and discuss the scientist's explanation afterward.
          </p>
        </div>

        {/* Card 5 */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-slate-900 text-lg">COPPA Privacy Information</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Children do not create accounts or post public comments. All form submissions are completed by parents and held in a private moderation queue.
          </p>
        </div>

        {/* Card 6 */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
            <Globe className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-slate-900 text-lg">Bilingual Spanish Support</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            All key materials include human-reviewed Spanish translations to support dual-language learners and Spanish-speaking families.
          </p>
        </div>
      </div>

      {/* Frequently Asked Questions (Accordion) */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
        <h2 className="text-2xl font-black text-slate-900">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="border border-slate-200 rounded-2xl overflow-hidden transition-colors">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-4 text-left font-bold text-sm text-slate-900 flex items-center justify-between bg-slate-50 hover:bg-slate-100 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="p-4 bg-white text-xs text-slate-600 leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* How Parent Reviews Work & Report Form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Review Guidelines */}
        <div className="bg-slate-900 text-white p-6 rounded-3xl space-y-4 shadow-lg">
          <div className="flex items-center gap-2 font-bold text-sky-400 text-sm">
            <ShieldCheck className="w-5 h-5" />
            <span>How Parent Reviews Work</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Parents can submit reviews for recommended books and printable activities without creating a public user account.
          </p>
          <ul className="list-disc list-inside text-xs text-slate-300 space-y-1.5">
            <li>You provide a nickname, child's age group, and rating.</li>
            <li>Your private email is collected strictly for administrative moderation and spam prevention.</li>
            <li>All reviews are approved by administrators before appearing on the site.</li>
            <li>Children are never permitted to post public comments or communicate with adults.</li>
          </ul>
        </div>

        {/* Report Inappropriate Content Form */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-rose-700 font-bold text-sm">
            <AlertTriangle className="w-5 h-5" />
            <span>Report Inappropriate Content</span>
          </div>

          {reportSubmitted ? (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-800 text-xs font-bold flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Thank you. Your report has been submitted to site administrators.</span>
            </div>
          ) : (
            <form onSubmit={handleReportSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Private Email for Contact
                </label>
                <input
                  type="email"
                  required
                  value={reportEmail}
                  onChange={(e) => setReportEmail(e.target.value)}
                  placeholder="parent@example.com"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-300 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Reason for Concern
                </label>
                <textarea
                  required
                  rows={2}
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  placeholder="Describe any error, safety concern, or inappropriate content observed..."
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-300 outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl transition-all"
              >
                Submit Concern to Site Administrators
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
