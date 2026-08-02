import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import {
  ShieldAlert,
  Lock,
  CheckCircle2,
  XCircle,
  FileText,
  FlaskConical,
  BookOpen,
  HelpCircle,
  Users,
  Plus,
  Trash2,
  Edit,
  Eye,
  LogOut,
  Save,
  PieChart
} from 'lucide-react';
import { ContentStatus, Activity, Experiment, Book } from '../types';

export const AdminDashboardPage: React.FC = () => {
  const {
    isAdminLoggedIn,
    loginAdmin,
    logoutAdmin,
    activities,
    experiments,
    books,
    videoAnswers,
    submittedQuestions,
    parentReviews,
    volunteerApplications,
    impactStats,
    updateContentStatus,
    updateQuestionStatus,
    updateReviewStatus,
    updateVolunteerAppStatus,
    addActivity,
    addExperiment,
    addBook,
    updateImpactStats
  } = useData();

  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [loginError, setLoginError] = useState(false);
  const [activeAdminTab, setActiveAdminTab] = useState<'catalog' | 'questions' | 'reviews' | 'volunteers' | 'stats' | 'new-item'>('questions');

  // New Item State
  const [newItemType, setNewItemType] = useState<'activity' | 'experiment' | 'book'>('activity');
  const [newTitle, setNewTitle] = useState('');
  const [newTopic, setNewTopic] = useState('The Human Body');
  const [newAge, setNewAge] = useState<any>('Ages 7–9');
  const [newDesc, setNewDesc] = useState('');

  // Local Editable Stats
  const [statsForm, setStatsForm] = useState(impactStats);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = loginAdmin(adminPasswordInput);
    if (!success) {
      setLoginError(true);
    } else {
      setLoginError(false);
    }
  };

  const handleSaveStats = (e: React.FormEvent) => {
    e.preventDefault();
    updateImpactStats(statsForm);
    alert('Impact statistics updated successfully!');
  };

  const handleCreateItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDesc) return;

    if (newItemType === 'activity') {
      const newAct: Activity = {
        id: `act-${Date.now()}`,
        title: newTitle,
        description: newDesc,
        topic: newTopic as any,
        recommendedAge: newAge,
        difficulty: 'Easy',
        status: 'Published',
        previewImageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80',
        imageAlt: newTitle,
        pdfDownloadUrl: '#',
        instructions: ['Step 1: Download sheet.', 'Step 2: Color and complete exercises.'],
        materialsNeeded: ['Crayons', 'Pencil'],
        createdDate: new Date().toISOString().split('T')[0],
        downloadsCount: 0
      };
      addActivity(newAct);
    } else if (newItemType === 'experiment') {
      const newExp: Experiment = {
        id: `exp-${Date.now()}`,
        title: newTitle,
        topic: newTopic as any,
        recommendedAge: newAge,
        difficulty: 'Medium',
        estimatedMinutes: 20,
        adultSupervisionRequired: true,
        status: 'Published',
        materialsNeeded: ['Water', 'Paper towel', 'Cup'],
        steps: [
          { stepNumber: 1, title: 'Setup', description: newDesc }
        ],
        scientificExplanation: newDesc,
        safetyNotice: 'Supervise children at all times.',
        previewImageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&auto=format&fit=crop&q=80',
        createdDate: new Date().toISOString().split('T')[0]
      };
      addExperiment(newExp);
    } else if (newItemType === 'book') {
      const newBk: Book = {
        id: `bk-${Date.now()}`,
        title: newTitle,
        author: 'Admin Contributor',
        summary: newDesc,
        recommendedAge: newAge,
        topic: newTopic as any,
        language: 'English',
        availabilityType: 'Public Domain',
        coverPlaceholderUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&auto=format&fit=crop&q=80',
        coverAlt: newTitle,
        status: 'Published',
        readingLevel: 'Intermediate',
        readOnlineUrl: '#',
        createdDate: new Date().toISOString().split('T')[0]
      };
      addBook(newBk);
    }

    alert('New published item created successfully!');
    setNewTitle('');
    setNewDesc('');
    setActiveAdminTab('catalog');
  };

  // If NOT logged in as Admin, show login form
  if (!isAdminLoggedIn) {
    return (
      <div className="max-w-md mx-auto my-16 p-8 bg-white rounded-3xl border border-slate-200 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-sky-400 flex items-center justify-center mx-auto font-bold">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-black text-slate-900">Administrator Login</h2>
          <p className="text-xs text-slate-500">
            Access internal moderation queue and content publishing dashboard.
          </p>
        </div>

        {loginError && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs font-bold text-center">
            Incorrect password! (Default demo password: admin123)
          </div>
        )}

        <form onSubmit={handleAdminLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Admin Password
            </label>
            <input
              type="password"
              required
              value={adminPasswordInput}
              onChange={(e) => setAdminPasswordInput(e.target.value)}
              placeholder="Enter password..."
              className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-300 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs rounded-xl transition-colors shadow-md"
          >
            Authenticate Admin Portal
          </button>
        </form>

        <p className="text-[11px] text-center text-slate-400">
          Demo Admin Password: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-700 font-bold">admin123</code>
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Header */}
      <div className="bg-slate-900 text-white p-6 rounded-3xl flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              TinyScientist Governance Portal
            </span>
            <h1 className="text-xl font-black">Content Moderation & Admin Dashboard</h1>
          </div>
        </div>

        <button
          onClick={logoutAdmin}
          className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-rose-900/60 text-slate-200 hover:text-white rounded-xl text-xs font-bold transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Exit Admin Portal</span>
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 bg-slate-100 p-2 rounded-2xl border border-slate-200 text-xs font-bold">
        <button
          onClick={() => setActiveAdminTab('questions')}
          className={`px-4 py-2 rounded-xl transition-all ${activeAdminTab === 'questions' ? 'bg-white text-sky-700 shadow' : 'text-slate-600 hover:text-slate-900'}`}
        >
          Questions Queue ({submittedQuestions.filter(q => q.status === 'Awaiting Review').length} pending)
        </button>

        <button
          onClick={() => setActiveAdminTab('reviews')}
          className={`px-4 py-2 rounded-xl transition-all ${activeAdminTab === 'reviews' ? 'bg-white text-sky-700 shadow' : 'text-slate-600 hover:text-slate-900'}`}
        >
          Parent Reviews ({parentReviews.filter(r => r.status === 'Awaiting Review').length} pending)
        </button>

        <button
          onClick={() => setActiveAdminTab('volunteers')}
          className={`px-4 py-2 rounded-xl transition-all ${activeAdminTab === 'volunteers' ? 'bg-white text-sky-700 shadow' : 'text-slate-600 hover:text-slate-900'}`}
        >
          Volunteer Applicants ({volunteerApplications.filter(v => v.status === 'Pending').length} pending)
        </button>

        <button
          onClick={() => setActiveAdminTab('catalog')}
          className={`px-4 py-2 rounded-xl transition-all ${activeAdminTab === 'catalog' ? 'bg-white text-sky-700 shadow' : 'text-slate-600 hover:text-slate-900'}`}
        >
          Content Catalog ({activities.length + experiments.length + books.length} items)
        </button>

        <button
          onClick={() => setActiveAdminTab('stats')}
          className={`px-4 py-2 rounded-xl transition-all ${activeAdminTab === 'stats' ? 'bg-white text-sky-700 shadow' : 'text-slate-600 hover:text-slate-900'}`}
        >
          Impact Stats
        </button>

        <button
          onClick={() => setActiveAdminTab('new-item')}
          className={`px-4 py-2 bg-emerald-600 text-white rounded-xl shadow hover:bg-emerald-700 transition-all flex items-center gap-1`}
        >
          <Plus className="w-4 h-4" />
          <span>Publish New Content</span>
        </button>
      </div>

      {/* TAB 1: Questions Queue */}
      {activeAdminTab === 'questions' && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
          <h2 className="text-lg font-black text-slate-900">Submitted Science Questions Queue</h2>

          {submittedQuestions.length === 0 ? (
            <p className="text-xs text-slate-500 py-8 text-center">No submitted questions in queue.</p>
          ) : (
            <div className="space-y-3">
              {submittedQuestions.map(q => (
                <div key={q.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sky-800 bg-sky-100 px-2 py-0.5 rounded text-[10px]">
                      {q.childAgeRange}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      q.status === 'Published' ? 'bg-emerald-100 text-emerald-800' :
                      q.status === 'Rejected' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {q.status}
                    </span>
                  </div>

                  <p className="font-extrabold text-slate-900 text-sm">"{q.questionText}"</p>
                  <p className="text-[11px] text-slate-500">Submitted by Parent: {q.parentEmail} on {q.submittedDate}</p>

                  <div className="pt-2 flex items-center gap-2">
                    {q.status !== 'Published' && (
                      <button
                        onClick={() => updateQuestionStatus(q.id, 'Published')}
                        className="px-3 py-1.5 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-colors"
                      >
                        Approve & Publish
                      </button>
                    )}
                    {q.status !== 'Rejected' && (
                      <button
                        onClick={() => updateQuestionStatus(q.id, 'Rejected')}
                        className="px-3 py-1.5 bg-rose-600 text-white font-bold rounded-xl hover:bg-rose-700 transition-colors"
                      >
                        Reject Question
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Parent Reviews */}
      {activeAdminTab === 'reviews' && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
          <h2 className="text-lg font-black text-slate-900">Parent Book & Activity Reviews Queue</h2>

          {parentReviews.length === 0 ? (
            <p className="text-xs text-slate-500 py-8 text-center">No reviews in queue.</p>
          ) : (
            <div className="space-y-3">
              {parentReviews.map(r => (
                <div key={r.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">
                      {r.parentNickname} (Rating: {r.rating}/5)
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      r.status === 'Published' ? 'bg-emerald-100 text-emerald-800' :
                      r.status === 'Rejected' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {r.status}
                    </span>
                  </div>

                  <p className="text-slate-700 italic">"{r.reviewText}"</p>
                  <p className="text-[11px] text-slate-400">Target Item ID: {r.targetId} | Email: {r.parentEmail}</p>

                  <div className="pt-2 flex items-center gap-2">
                    {r.status !== 'Published' && (
                      <button
                        onClick={() => updateReviewStatus(r.id, 'Published')}
                        className="px-3 py-1.5 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-colors"
                      >
                        Approve & Publish Review
                      </button>
                    )}
                    {r.status !== 'Rejected' && (
                      <button
                        onClick={() => updateReviewStatus(r.id, 'Rejected')}
                        className="px-3 py-1.5 bg-rose-600 text-white font-bold rounded-xl hover:bg-rose-700 transition-colors"
                      >
                        Reject Review
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Volunteer Applications */}
      {activeAdminTab === 'volunteers' && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
          <h2 className="text-lg font-black text-slate-900">Volunteer Mentor Applications</h2>

          {volunteerApplications.length === 0 ? (
            <p className="text-xs text-slate-500 py-8 text-center">No volunteer applications submitted yet.</p>
          ) : (
            <div className="space-y-3">
              {volunteerApplications.map(v => (
                <div key={v.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-extrabold text-slate-900 text-sm">{v.fullName}</h3>
                      <p className="text-[11px] text-slate-500">{v.collegeOrOrg} - {v.academicMajor}</p>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      v.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' :
                      v.status === 'Rejected' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {v.status}
                    </span>
                  </div>

                  <p className="text-slate-600"><strong>Roles:</strong> {v.rolesOfInterest.join(', ')}</p>
                  <p className="text-slate-600"><strong>Experience:</strong> {v.relevantExperience}</p>

                  <div className="pt-2 flex items-center gap-2">
                    {v.status !== 'Approved' && (
                      <button
                        onClick={() => updateVolunteerAppStatus(v.id, 'Approved')}
                        className="px-3 py-1.5 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-colors"
                      >
                        Approve Application
                      </button>
                    )}
                    {v.status !== 'Rejected' && (
                      <button
                        onClick={() => updateVolunteerAppStatus(v.id, 'Rejected')}
                        className="px-3 py-1.5 bg-rose-600 text-white font-bold rounded-xl hover:bg-rose-700 transition-colors"
                      >
                        Reject Application
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: Content Catalog */}
      {activeAdminTab === 'catalog' && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
          <h2 className="text-lg font-black text-slate-900">Manage Published Content Catalog</h2>

          {/* Activities */}
          <div className="space-y-3">
            <h3 className="font-bold text-sky-900 text-sm flex items-center gap-1">
              <FileText className="w-4 h-4 text-sky-600" />
              <span>Printable Activities ({activities.length})</span>
            </h3>
            <div className="space-y-2">
              {activities.map(act => (
                <div key={act.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-900">{act.title}</span>
                    <span className="text-slate-500 ml-2">({act.recommendedAge})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={act.status}
                      onChange={(e) => updateContentStatus('activity', act.id, e.target.value as ContentStatus)}
                      className="px-2 py-1 text-[11px] font-bold bg-white border border-slate-300 rounded-lg outline-none"
                    >
                      <option value="Draft">Draft</option>
                      <option value="Awaiting Review">Awaiting Review</option>
                      <option value="Approved">Approved</option>
                      <option value="Published">Published</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experiments */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h3 className="font-bold text-emerald-900 text-sm flex items-center gap-1">
              <FlaskConical className="w-4 h-4 text-emerald-600" />
              <span>Science Experiments ({experiments.length})</span>
            </h3>
            <div className="space-y-2">
              {experiments.map(exp => (
                <div key={exp.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-900">{exp.title}</span>
                    <span className="text-slate-500 ml-2">({exp.recommendedAge})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={exp.status}
                      onChange={(e) => updateContentStatus('experiment', exp.id, e.target.value as ContentStatus)}
                      className="px-2 py-1 text-[11px] font-bold bg-white border border-slate-300 rounded-lg outline-none"
                    >
                      <option value="Draft">Draft</option>
                      <option value="Awaiting Review">Awaiting Review</option>
                      <option value="Approved">Approved</option>
                      <option value="Published">Published</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Books */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h3 className="font-bold text-indigo-900 text-sm flex items-center gap-1">
              <BookOpen className="w-4 h-4 text-indigo-600" />
              <span>Books Catalog ({books.length})</span>
            </h3>
            <div className="space-y-2">
              {books.map(bk => (
                <div key={bk.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-900">{bk.title}</span>
                    <span className="text-slate-500 ml-2">by {bk.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={bk.status}
                      onChange={(e) => updateContentStatus('book', bk.id, e.target.value as ContentStatus)}
                      className="px-2 py-1 text-[11px] font-bold bg-white border border-slate-300 rounded-lg outline-none"
                    >
                      <option value="Draft">Draft</option>
                      <option value="Awaiting Review">Awaiting Review</option>
                      <option value="Approved">Approved</option>
                      <option value="Published">Published</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: Impact Stats */}
      {activeAdminTab === 'stats' && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
          <h2 className="text-lg font-black text-slate-900">Manage Community Impact Metrics</h2>
          <form onSubmit={handleSaveStats} className="space-y-4 max-w-xl text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Books Delivered</label>
              <input
                type="number"
                value={statsForm.booksDelivered}
                onChange={(e) => setStatsForm({ ...statsForm, booksDelivered: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Worksheets Printed</label>
              <input
                type="number"
                value={statsForm.worksheetsPrinted}
                onChange={(e) => setStatsForm({ ...statsForm, worksheetsPrinted: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Communities Served</label>
              <input
                type="number"
                value={statsForm.communitiesServed}
                onChange={(e) => setStatsForm({ ...statsForm, communitiesServed: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Amount Raised ($)</label>
              <input
                type="number"
                value={statsForm.amountRaised}
                onChange={(e) => setStatsForm({ ...statsForm, amountRaised: parseFloat(e.target.value) || 0 })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700"
            >
              Save Metrics
            </button>
          </form>
        </div>
      )}

      {/* TAB 6: New Content Creation Form */}
      {activeAdminTab === 'new-item' && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
          <h2 className="text-lg font-black text-slate-900">Publish New Educational Resource</h2>

          <form onSubmit={handleCreateItem} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Resource Type</label>
              <select
                value={newItemType}
                onChange={(e) => setNewItemType(e.target.value as any)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
              >
                <option value="activity">Printable Worksheet</option>
                <option value="experiment">Science Experiment</option>
                <option value="book">Book Catalog Item</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Title</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Exploring the Brain Cells"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Topic</label>
              <select
                value={newTopic}
                onChange={(e) => setNewTopic(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
              >
                <option value="The Human Body">The Human Body</option>
                <option value="The Heart">The Heart</option>
                <option value="The Brain">The Brain</option>
                <option value="Germs and the Immune System">Germs and the Immune System</option>
                <option value="Cells">Cells</option>
                <option value="DNA and Genetics">DNA and Genetics</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Age Group</label>
              <select
                value={newAge}
                onChange={(e) => setNewAge(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
              >
                <option value="Ages 4–6">Ages 4–6</option>
                <option value="Ages 7–9">Ages 7–9</option>
                <option value="Ages 10–12">Ages 10–12</option>
                <option value="Ages 13–14">Ages 13–14</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Description / Summary</label>
              <textarea
                required
                rows={3}
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Educational description..."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow"
            >
              Publish Resource Immediately
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
