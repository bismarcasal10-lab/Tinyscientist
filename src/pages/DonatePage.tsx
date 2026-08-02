import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import {
  HeartHandshake,
  BookOpen,
  Building2,
  CheckCircle,
  ShieldCheck,
  Heart,
  Sparkles,
  PieChart,
  DollarSign,
  X
} from 'lucide-react';

export const DonatePage: React.FC = () => {
  const { t } = useLanguage();
  const { impactStats, addDonationPledge } = useData();

  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [customAmount, setCustomAmount] = useState('25');
  const [isMonthly, setIsMonthly] = useState(false);
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [pledgeSuccess, setPledgeSuccess] = useState(false);

  const tiers = [
    { title: 'Donate One Book', amount: 10, desc: 'Provides 1 science book to a child in a community reading program.' },
    { title: 'Sponsor Five Books', amount: 50, desc: 'Packs 5 science books for a community book-drive delivery.' },
    { title: 'Sponsor a Reading Kit', amount: 100, desc: 'Provides a complete science book kit with printable worksheets for 10 kids.' },
    { title: 'Support a Classroom', amount: 250, desc: 'Sponsors STEM activity sheets & books for an elementary classroom.' }
  ];

  const handlePledge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!donorName || !donorEmail) return;

    const amt = selectedTier === 'Custom' ? parseFloat(customAmount) || 10 : (tiers.find(t => t.title === selectedTier)?.amount || 10);

    addDonationPledge({
      donorName,
      donorEmail,
      amount: amt,
      tierTitle: selectedTier || 'General Donation',
      isMonthly
    });

    setPledgeSuccess(true);
    setTimeout(() => {
      setPledgeSuccess(false);
      setSelectedTier(null);
      setDonorName('');
      setDonorEmail('');
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-700 rounded-3xl p-8 text-white shadow-xl space-y-3">
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-3 py-1 rounded-full text-xs font-bold">
          <HeartHandshake className="w-4 h-4 text-emerald-200" />
          <span>Transparent Educational Support</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
          Support Free Science Literacy
        </h1>
        <p className="text-emerald-100 text-sm max-w-2xl leading-relaxed">
          100% of book sponsorship donations directly deliver science books and printable learning materials to children in underserved communities, shelters, and public libraries.
        </p>
      </div>

      {/* Legal Non-Tax-Deductible Disclaimer Banner */}
      <div className="bg-amber-50 border-2 border-amber-200 rounded-3xl p-5 text-amber-950 flex items-start gap-4">
        <ShieldCheck className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h3 className="font-bold text-sm uppercase text-amber-900">
            Donation Legal Notice
          </h3>
          <p className="text-xs text-amber-800 leading-relaxed font-medium">
            TinyScientist is currently operating in prototype educational mode. Donations placed below generate sample impact pledges for operational testing. Contributions are not tax-deductible until formal nonprofit / fiscal sponsorship registration is complete.
          </p>
        </div>
      </div>

      {/* Donation Tiers Grid */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-black text-slate-900">Choose a Sponsorship Tier</h2>
          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
            <button
              onClick={() => setIsMonthly(false)}
              className={`px-3 py-1.5 rounded-lg transition-colors ${!isMonthly ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600'}`}
            >
              One-Time Gift
            </button>
            <button
              onClick={() => setIsMonthly(true)}
              className={`px-3 py-1.5 rounded-lg transition-colors ${isMonthly ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600'}`}
            >
              Monthly Support
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map((tier) => (
            <div
              key={tier.title}
              onClick={() => setSelectedTier(tier.title)}
              className={`bg-white rounded-3xl p-6 border-2 transition-all cursor-pointer flex flex-col justify-between space-y-4 ${
                selectedTier === tier.title
                  ? 'border-emerald-500 ring-4 ring-emerald-100 shadow-lg'
                  : 'border-slate-200 hover:border-emerald-300 shadow-sm'
              }`}
            >
              <div className="space-y-2">
                <span className="text-3xl font-black text-emerald-600">${tier.amount}</span>
                {isMonthly && <span className="text-xs text-slate-400 font-bold">/month</span>}
                <h3 className="font-extrabold text-slate-900 text-base">{tier.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{tier.desc}</p>
              </div>

              <button
                type="button"
                className={`w-full py-2.5 rounded-xl font-bold text-xs transition-colors ${
                  selectedTier === tier.title
                    ? 'bg-emerald-600 text-white shadow'
                    : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                }`}
              >
                {selectedTier === tier.title ? 'Selected' : 'Sponsor Now'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Pledge Form Modal/Box */}
      {selectedTier && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-emerald-300 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-lg font-black text-slate-900">
              Complete {selectedTier} Pledge (${tiers.find(t => t.title === selectedTier)?.amount || customAmount})
            </h3>
            <button onClick={() => setSelectedTier(null)} className="p-1 text-slate-400 hover:text-slate-700">
              <X className="w-5 h-5" />
            </button>
          </div>

          {pledgeSuccess ? (
            <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-200 text-emerald-900 flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-emerald-600 shrink-0" />
              <div>
                <h4 className="font-bold text-sm">Thank you for your generous pledge!</h4>
                <p className="text-xs text-emerald-700">Your sample contribution has been recorded in our transparent impact dashboard.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handlePledge} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Donor Name</label>
                  <input
                    type="text"
                    required
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    placeholder="e.g. Dr. Jane Smith"
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-300 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Donor Email</label>
                  <input
                    type="email"
                    required
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    placeholder="jane@example.com"
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-300 outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm rounded-xl shadow-md transition-all"
              >
                Submit Sample Pledge Demonstration
              </button>
            </form>
          )}
        </div>
      )}

      {/* Donation Impact Transparency Breakdown */}
      <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl space-y-6 shadow-xl">
        <div className="flex items-center gap-2 font-bold text-sky-400 text-base">
          <PieChart className="w-5 h-5" />
          <span>Donation Transparency & Expense Breakdown</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center border-y border-slate-800 py-6">
          <div>
            <span className="text-3xl font-black text-emerald-400">${impactStats.amountRaised.toLocaleString()}</span>
            <p className="text-xs text-slate-400 uppercase font-bold mt-1">Amount Raised</p>
          </div>
          <div>
            <span className="text-3xl font-black text-sky-400">{impactStats.booksPurchased.toLocaleString()}</span>
            <p className="text-xs text-slate-400 uppercase font-bold mt-1">Books Purchased</p>
          </div>
          <div>
            <span className="text-3xl font-black text-purple-400">{impactStats.booksDelivered.toLocaleString()}</span>
            <p className="text-xs text-slate-400 uppercase font-bold mt-1">Books Delivered</p>
          </div>
          <div>
            <span className="text-3xl font-black text-amber-400">{impactStats.communitiesServed}</span>
            <p className="text-xs text-slate-400 uppercase font-bold mt-1">Communities Served</p>
          </div>
        </div>

        {/* Expenses Ratio Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold text-slate-300">
            <span>85% Books & Direct Educational Materials</span>
            <span>15% Website Hosting & Operations</span>
          </div>
          <div className="w-full h-4 bg-slate-800 rounded-full overflow-hidden flex">
            <div className="bg-emerald-500 h-full w-[85%]" title="Books & Materials (85%)" />
            <div className="bg-sky-500 h-full w-[15%]" title="Hosting & Operations (15%)" />
          </div>
          <p className="text-[11px] text-slate-400 italic">
            * All figures are sample placeholder data for prototype demonstration purposes.
          </p>
        </div>
      </div>
    </div>
  );
};
