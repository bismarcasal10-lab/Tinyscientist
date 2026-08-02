import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  Sparkles,
  Heart,
  Globe,
  ShieldCheck,
  Award,
  Users,
  CheckCircle2,
  Mail,
  Building2,
  GraduationCap
} from 'lucide-react';

export const AboutUsPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl space-y-3">
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-3 py-1 rounded-full text-xs font-bold">
          <Sparkles className="w-4 h-4 text-sky-200" />
          <span>Our Mission & Vision</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
          About TinyScientist
        </h1>
        <p className="text-sky-100 text-sm max-w-2xl leading-relaxed">
          A child-friendly science and health-literacy platform making STEM education, medical curiosity, books, experiments, and creative learning accessible to every child.
        </p>
      </div>

      {/* Core Values Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-slate-900 text-lg">Accessible to Every Child</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Designed for children from low-income, immigrant, and refugee communities with zero subscription barriers or hidden paywalls.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-slate-900 text-lg">Child Safety & Privacy First</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Strict COPPA compliance with no child accounts, public commentary, or direct private messaging between children and volunteers.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
            <Globe className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-slate-900 text-lg">Bilingual Learning Support</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Full English and Spanish dual-language accessibility so immigrant families and English language learners can explore together.
          </p>
        </div>
      </div>

      {/* Resource Selection Criteria & Review Process */}
      <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 bg-sky-100 px-3 py-1 rounded-full">
            <Award className="w-3 h-3" />
            <span>Quality Control Standard</span>
          </div>
          <h2 className="text-2xl font-black text-slate-900">
            Resource Selection & Review Process
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Every science worksheet, experiment guide, and video response follows a rigorous multi-tier review process:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-bold">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
            <span className="text-sky-600 font-black text-sm">Step 1</span>
            <h4 className="text-slate-900 font-extrabold text-sm">Drafting</h4>
            <p className="text-slate-500 font-normal text-[11px]">College mentors create lessons following safety guidelines.</p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
            <span className="text-sky-600 font-black text-sm">Step 2</span>
            <h4 className="text-slate-900 font-extrabold text-sm">Science Verification</h4>
            <p className="text-slate-500 font-normal text-[11px]">Fact-checkers verify medical & biological concepts.</p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
            <span className="text-sky-600 font-black text-sm">Step 3</span>
            <h4 className="text-slate-900 font-extrabold text-sm">Pedagogical Review</h4>
            <p className="text-slate-500 font-normal text-[11px]">Teachers adjust language for age-appropriate clarity.</p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
            <span className="text-sky-600 font-black text-sm">Step 4</span>
            <h4 className="text-slate-900 font-extrabold text-sm">Publication</h4>
            <p className="text-slate-500 font-normal text-[11px]">Administrators approve and publish to the public catalog.</p>
          </div>
        </div>
      </div>

      {/* Community Partners & Contact Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl space-y-4 shadow-xl">
          <div className="flex items-center gap-2 font-bold text-sky-400 text-base">
            <Building2 className="w-5 h-5" />
            <span>Who We Partner With</span>
          </div>
          <ul className="list-disc list-inside space-y-2 text-xs text-slate-300">
            <li>Title I Elementary & Middle Schools</li>
            <li>Public Library Children's Departments</li>
            <li>Community Centers & After-School Programs</li>
            <li>Family Shelters & Refugee Resettlement Agencies</li>
            <li>University Pre-Med & STEM Student Organizations</li>
          </ul>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex items-center gap-2 font-bold text-slate-900 text-base">
            <Mail className="w-5 h-5 text-sky-600" />
            <span>Contact Information</span>
          </div>
          <div className="space-y-2 text-xs text-slate-600">
            <p><strong>General Inquiries & Book Drives:</strong> contact@tinyscientist.org</p>
            <p><strong>Educator & Library Partnerships:</strong> partners@tinyscientist.org</p>
            <p><strong>Volunteer Program Office:</strong> volunteers@tinyscientist.org</p>
            <p className="pt-2 text-slate-400 text-[11px]">
              TinyScientist is an open-access educational initiative designed for public benefit.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
