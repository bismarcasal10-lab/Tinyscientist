import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import {
  UserCheck,
  GraduationCap,
  ShieldCheck,
  CheckCircle,
  Heart,
  Send,
  Video,
  FileText,
  Languages,
  BookOpen
} from 'lucide-react';

export const ForVolunteersPage: React.FC = () => {
  const { t } = useLanguage();
  const { submitVolunteerApp } = useData();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [collegeOrOrg, setCollegeOrOrg] = useState('');
  const [academicMajor, setAcademicMajor] = useState('');
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [relevantExperience, setRelevantExperience] = useState('');
  const [languagesSpoken, setLanguagesSpoken] = useState<string[]>(['English']);
  const [availabilityHours, setAvailabilityHours] = useState(3);
  const [agreedToSafetyRules, setAgreedToSafetyRules] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const availableRoles = [
    'Creating short science lessons',
    'Recording educational videos',
    'Designing printable activities',
    'Reviewing educational books',
    'Translating content (Spanish/English)',
    'Fact-checking science lessons',
    'Community & Library outreach',
    'Donation & book-drive support'
  ];

  const toggleRole = (role: string) => {
    setSelectedRoles(prev =>
      prev.includes(role) ? prev.filter(r => r !== role) : [...prev, role]
    );
  };

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !collegeOrOrg || !academicMajor || !agreedToSafetyRules) return;

    submitVolunteerApp({
      fullName,
      email,
      collegeOrOrg,
      academicMajor,
      rolesOfInterest: selectedRoles,
      relevantExperience,
      languagesSpoken,
      availabilityHoursPerWeek: availabilityHours,
      agreedToSafetyRules
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFullName('');
      setEmail('');
      setCollegeOrOrg('');
      setAcademicMajor('');
      setRelevantExperience('');
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-sky-600 via-indigo-600 to-purple-700 rounded-3xl p-8 text-white shadow-xl space-y-3">
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-3 py-1 rounded-full text-xs font-bold">
          <UserCheck className="w-4 h-4 text-sky-200" />
          <span>College Mentors & Community Partners</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
          Join the TinyScientist Volunteer Network
        </h1>
        <p className="text-sky-100 text-sm max-w-2xl leading-relaxed">
          Inspire young children in underserved communities by creating science lessons, recording Q&A videos, reviewing books, or translating materials.
        </p>
      </div>

      {/* Safety & Approval Process Banner */}
      <div className="bg-sky-50 border-2 border-sky-200 rounded-3xl p-6 text-sky-950 space-y-2">
        <div className="flex items-center gap-2 font-bold text-sky-900 text-sm">
          <ShieldCheck className="w-5 h-5 text-sky-600" />
          <span>Administrative Approval Workflow for Volunteers</span>
        </div>
        <p className="text-xs text-sky-800 leading-relaxed font-medium">
          To protect children’s safety, volunteers do not upload content directly to the public website. All volunteer lesson materials, video recordings, and translations undergo administrative background verification and review before publication. Volunteer contact information is never displayed publicly.
        </p>
      </div>

      {/* Roles Cards */}
      <div className="space-y-4">
        <h2 className="text-2xl font-black text-slate-900">Volunteer Opportunities</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 text-xs space-y-2">
            <Video className="w-6 h-6 text-sky-600" />
            <h3 className="font-bold text-slate-900 text-sm">Video Presenter</h3>
            <p className="text-slate-600">Record short 2-minute video answers responding to children's science questions.</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 text-xs space-y-2">
            <FileText className="w-6 h-6 text-emerald-600" />
            <h3 className="font-bold text-slate-900 text-sm">Worksheet Designer</h3>
            <p className="text-slate-600">Design coloring pages, anatomy diagrams, and STEM puzzle worksheets.</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 text-xs space-y-2">
            <Languages className="w-6 h-6 text-purple-600" />
            <h3 className="font-bold text-slate-900 text-sm">Bilingual Translator</h3>
            <p className="text-slate-600">Translate science lessons and book summaries between English and Spanish.</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 text-xs space-y-2">
            <BookOpen className="w-6 h-6 text-amber-600" />
            <h3 className="font-bold text-slate-900 text-sm">Book Drive Supporter</h3>
            <p className="text-slate-600">Help deliver science books to local elementary schools, shelters, and public libraries.</p>
          </div>
        </div>
      </div>

      {/* Volunteer Application Form */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-md space-y-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-slate-900">Volunteer Application Form</h2>
          <p className="text-xs text-slate-500">
            Submit your application to become an approved TinyScientist mentor or contributor.
          </p>
        </div>

        {submitted ? (
          <div className="p-6 bg-emerald-50 border-2 border-emerald-200 rounded-2xl text-emerald-900 space-y-2">
            <div className="flex items-center gap-2 font-bold text-base text-emerald-800">
              <CheckCircle className="w-6 h-6 text-emerald-600" />
              <span>Application Submitted Successfully!</span>
            </div>
            <p className="text-xs text-emerald-700">
              Thank you for volunteering! Our administrator team will review your application and reach out via email.
            </p>
          </div>
        ) : (
          <form onSubmit={handleVolunteerSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Samantha Rivera"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-300 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="samantha@university.edu"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-300 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">College or Organization</label>
                <input
                  type="text"
                  required
                  value={collegeOrOrg}
                  onChange={(e) => setCollegeOrOrg(e.target.value)}
                  placeholder="e.g. State University"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-300 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Academic Major / Field</label>
                <input
                  type="text"
                  required
                  value={academicMajor}
                  onChange={(e) => setAcademicMajor(e.target.value)}
                  placeholder="e.g. Biology & Pre-Med"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-300 outline-none"
                />
              </div>
            </div>

            {/* Roles checkboxes */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">Volunteer Roles of Interest</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs">
                {availableRoles.map(role => (
                  <label key={role} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedRoles.includes(role)}
                      onChange={() => toggleRole(role)}
                      className="rounded text-sky-600 focus:ring-sky-500"
                    />
                    <span>{role}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Relevant Experience</label>
              <textarea
                rows={3}
                value={relevantExperience}
                onChange={(e) => setRelevantExperience(e.target.value)}
                placeholder="Briefly describe tutoring, STEM club leadership, or community experience..."
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-300 outline-none"
              />
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <label className="flex items-start gap-2 cursor-pointer text-xs text-slate-700 font-bold">
                <input
                  type="checkbox"
                  required
                  checked={agreedToSafetyRules}
                  onChange={(e) => setAgreedToSafetyRules(e.target.checked)}
                  className="mt-0.5 rounded text-sky-600 focus:ring-sky-500"
                />
                <span>I agree to follow TinyScientist child-safety rules, content guidelines, and moderation protocols.</span>
              </label>
            </div>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 w-full py-3.5 bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-sm rounded-xl transition-all shadow-md shadow-sky-600/20"
            >
              <Send className="w-4 h-4" />
              <span>Submit Application for Administrative Review</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
