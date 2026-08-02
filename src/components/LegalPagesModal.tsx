import React from 'react';
import { X, ShieldCheck, Lock, FileText, Heart, Eye } from 'lucide-react';

interface LegalPagesModalProps {
  initialTab?: string;
  onClose: () => void;
}

export const LegalPagesModal: React.FC<LegalPagesModalProps> = ({ initialTab = 'privacy', onClose }) => {
  const [activeTab, setActiveTab] = React.useState(initialTab);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-4xl w-full shadow-2xl border border-slate-100 overflow-hidden my-8 max-h-[92vh] flex flex-col">
        {/* Header Bar */}
        <div className="bg-slate-900 text-white p-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-500/20 flex items-center justify-center text-sky-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-slate-400 font-bold">
                TinyScientist Governance & Compliance
              </span>
              <h3 className="text-xl font-black">Legal & Safety Policies</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
            aria-label="Close legal modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-1.5 p-3 bg-slate-100 border-b border-slate-200 overflow-x-auto text-xs font-bold shrink-0">
          {[
            { id: 'privacy', label: 'Privacy Policy (COPPA)' },
            { id: 'terms', label: 'Terms of Use' },
            { id: 'child-safety', label: 'Child Safety' },
            { id: 'moderation', label: 'Content Moderation' },
            { id: 'disclaimer', label: 'Educational & Medical Disclaimer' },
            { id: 'transparency', label: 'Donation Transparency' },
            { id: 'accessibility', label: 'Accessibility Statement' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-2 rounded-xl whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-sky-700 shadow-sm border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Body */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1 text-slate-800 text-sm leading-relaxed">
          {activeTab === 'privacy' && (
            <div className="space-y-4">
              <h4 className="text-lg font-black text-slate-900">Privacy Policy & COPPA Compliance Notice</h4>
              <p className="text-xs text-slate-500 font-semibold uppercase">Last Updated: July 2026</p>
              <div className="space-y-3 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                <p>
                  TinyScientist is committed to maintaining the highest standard of child privacy protection in full compliance with the Children's Online Privacy Protection Act (COPPA).
                </p>
                <h5 className="font-bold text-slate-900 text-xs uppercase tracking-wider">1. No Child Accounts or Personal Data Collection</h5>
                <p>
                  Children do not create accounts on TinyScientist. We do not request, collect, or store full names, email addresses, phone numbers, home addresses, school names, photographs, or precise location data from children.
                </p>
                <h5 className="font-bold text-slate-900 text-xs uppercase tracking-wider">2. Adult Question Submissions & Reviews</h5>
                <p>
                  Any science question or book review submitted on behalf of a child must be completed by a parent, guardian, or responsible teacher. Email addresses collected during submissions are stored privately for internal moderation purposes and are never displayed publicly.
                </p>
                <h5 className="font-bold text-slate-900 text-xs uppercase tracking-wider">3. Third-Party Analytics & Cookies</h5>
                <p>
                  We do not use behavioral tracking, targeted advertising, or invasive third-party ad networks on TinyScientist.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'terms' && (
            <div className="space-y-4">
              <h4 className="text-lg font-black text-slate-900">Terms of Use</h4>
              <div className="space-y-3 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                <p>
                  TinyScientist provides free educational materials, activities, book references, and Q&A content for non-commercial home and school use.
                </p>
                <p>
                  Users may freely print and download worksheets and experiments for educational purposes in homes, classrooms, public libraries, and community centers. Redistribution for commercial profit is strictly prohibited.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'child-safety' && (
            <div className="space-y-4">
              <h4 className="text-lg font-black text-slate-900">Child Safety Policy</h4>
              <div className="space-y-3 bg-emerald-50/80 p-5 rounded-2xl border border-emerald-200 text-emerald-950">
                <p className="font-medium">
                  At TinyScientist, child safety is our highest priority.
                </p>
                <ul className="list-disc list-inside space-y-2 text-xs">
                  <li><strong>Zero Direct Messaging:</strong> No direct private messaging or unmonitored communication exists between children and volunteers.</li>
                  <li><strong>Administrator Approval:</strong> All Q&A videos, printable activities, and book reviews undergo human administrative review before publication.</li>
                  <li><strong>No Dangerous Experiments:</strong> Science experiments do not include open flames, hazardous chemicals, sharp tools, or harmful medical procedures.</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'moderation' && (
            <div className="space-y-4">
              <h4 className="text-lg font-black text-slate-900">Content Moderation Policy</h4>
              <div className="space-y-3 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                <p>
                  All content on TinyScientist follows a strict moderation workflow: <strong>Draft → Awaiting Review → Approved → Published</strong>.
                </p>
                <p>
                  Any submitted question or parent review containing profanity, personally identifiable information, or medical advice requests is immediately rejected.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'disclaimer' && (
            <div className="space-y-4">
              <h4 className="text-lg font-black text-slate-900">Educational & Medical Disclaimer</h4>
              <div className="space-y-3 bg-amber-50 p-5 rounded-2xl border border-amber-200 text-amber-950">
                <p className="font-semibold">
                  TinyScientist provides general science and health education. It does not diagnose medical conditions or replace advice from a licensed healthcare professional.
                </p>
                <p className="text-xs">
                  If you or your child have a specific medical symptom, illness, or emergency, please consult a qualified physician or healthcare provider immediately.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'transparency' && (
            <div className="space-y-4">
              <h4 className="text-lg font-black text-slate-900">Donation Transparency Policy</h4>
              <div className="space-y-3 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                <p>
                  TinyScientist maintains full transparency regarding donated funds. 100% of book sponsorship donations directly fund book purchasing, community book-drive deliveries, printing expenses, and educational hosting.
                </p>
                <p className="text-xs italic">
                  Note: TinyScientist is currently operating in prototype demo mode. Sample financial numbers are displayed for operational demonstration until formal legal payment processor integration is finalized.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'accessibility' && (
            <div className="space-y-4">
              <h4 className="text-lg font-black text-slate-900">Accessibility Statement</h4>
              <div className="space-y-3 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                <p>
                  TinyScientist is engineered to satisfy WCAG 2.1 AA accessibility guidelines, including strong color contrast ratios, clear aria labels, full keyboard navigation, closed captions on video lessons, and scalable typography for readers of all abilities.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-sm rounded-xl transition-colors"
          >
            Close Policy Viewer
          </button>
        </div>
      </div>
    </div>
  );
};
