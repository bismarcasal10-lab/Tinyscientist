import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  Activity,
  Experiment,
  Book,
  VideoAnswer,
  ParentReview,
  VolunteerApplication,
  ImpactStats,
  QuestionSubmission,
  DonationPledge,
  ContentStatus
} from '../types';
import {
  initialActivities,
  initialExperiments,
  initialBooks,
  initialVideoAnswers,
  initialParentReviews,
  initialVolunteers,
  initialImpactStats
} from '../data/mockData';

interface DataContextType {
  activities: Activity[];
  experiments: Experiment[];
  books: Book[];
  videoAnswers: VideoAnswer[];
  submittedQuestions: QuestionSubmission[];
  parentReviews: ParentReview[];
  volunteers: VolunteerApplication[];
  impactStats: ImpactStats;
  donationPledges: DonationPledge[];
  isAdminLoggedIn: boolean;
  setIsAdminLoggedIn: (val: boolean) => void;

  // Increment counters
  incrementActivityDownloads: (id: string) => void;

  // Submissions
  submitQuestion: (question: Omit<QuestionSubmission, 'id' | 'createdAt' | 'status'>) => void;
  submitReview: (review: Omit<ParentReview, 'id' | 'createdAt' | 'status' | 'isReported'>) => void;
  reportReview: (reviewId: string, reason: string) => void;
  submitVolunteerApp: (app: Omit<VolunteerApplication, 'id' | 'submittedAt' | 'status'>) => void;
  addDonationPledge: (pledge: Omit<DonationPledge, 'id' | 'date'>) => void;

  // Admin Actions
  updateContentStatus: (type: 'activity' | 'experiment' | 'book' | 'video' | 'question' | 'review' | 'volunteer', id: string, status: ContentStatus) => void;
  addNewBook: (book: Omit<Book, 'id'>) => void;
  addNewActivity: (activity: Omit<Activity, 'id' | 'downloadsCount'>) => void;
  updateImpactStats: (newStats: Partial<ImpactStats>) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activities, setActivities] = useState<Activity[]>(() => {
    const saved = localStorage.getItem('ts_activities');
    return saved ? JSON.parse(saved) : initialActivities;
  });

  const [experiments, setExperiments] = useState<Experiment[]>(() => {
    const saved = localStorage.getItem('ts_experiments');
    return saved ? JSON.parse(saved) : initialExperiments;
  });

  const [books, setBooks] = useState<Book[]>(() => {
    const saved = localStorage.getItem('ts_books');
    return saved ? JSON.parse(saved) : initialBooks;
  });

  const [videoAnswers, setVideoAnswers] = useState<VideoAnswer[]>(() => {
    const saved = localStorage.getItem('ts_video_answers');
    return saved ? JSON.parse(saved) : initialVideoAnswers;
  });

  const [submittedQuestions, setSubmittedQuestions] = useState<QuestionSubmission[]>(() => {
    const saved = localStorage.getItem('ts_questions');
    return saved ? JSON.parse(saved) : [];
  });

  const [parentReviews, setParentReviews] = useState<ParentReview[]>(() => {
    const saved = localStorage.getItem('ts_reviews');
    return saved ? JSON.parse(saved) : initialParentReviews;
  });

  const [volunteers, setVolunteers] = useState<VolunteerApplication[]>(() => {
    const saved = localStorage.getItem('ts_volunteers');
    return saved ? JSON.parse(saved) : initialVolunteers;
  });

  const [impactStats, setImpactStats] = useState<ImpactStats>(() => {
    const saved = localStorage.getItem('ts_impact_stats');
    return saved ? JSON.parse(saved) : initialImpactStats;
  });

  const [donationPledges, setDonationPledges] = useState<DonationPledge[]>(() => {
    const saved = localStorage.getItem('ts_donation_pledges');
    return saved ? JSON.parse(saved) : [];
  });

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(false);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('ts_activities', JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    localStorage.setItem('ts_experiments', JSON.stringify(experiments));
  }, [experiments]);

  useEffect(() => {
    localStorage.setItem('ts_books', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem('ts_video_answers', JSON.stringify(videoAnswers));
  }, [videoAnswers]);

  useEffect(() => {
    localStorage.setItem('ts_questions', JSON.stringify(submittedQuestions));
  }, [submittedQuestions]);

  useEffect(() => {
    localStorage.setItem('ts_reviews', JSON.stringify(parentReviews));
  }, [parentReviews]);

  useEffect(() => {
    localStorage.setItem('ts_volunteers', JSON.stringify(volunteers));
  }, [volunteers]);

  useEffect(() => {
    localStorage.setItem('ts_impact_stats', JSON.stringify(impactStats));
  }, [impactStats]);

  useEffect(() => {
    localStorage.setItem('ts_donation_pledges', JSON.stringify(donationPledges));
  }, [donationPledges]);

  const incrementActivityDownloads = (id: string) => {
    setActivities(prev => prev.map(a => a.id === id ? { ...a, downloadsCount: a.downloadsCount + 1 } : a));
    setImpactStats(prev => ({ ...prev, worksheetsPrinted: prev.worksheetsPrinted + 1 }));
  };

  const submitQuestion = (q: Omit<QuestionSubmission, 'id' | 'createdAt' | 'status'>) => {
    const newQuestion: QuestionSubmission = {
      ...q,
      id: `q-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      status: 'Awaiting Review'
    };
    setSubmittedQuestions(prev => [newQuestion, ...prev]);
  };

  const submitReview = (r: Omit<ParentReview, 'id' | 'createdAt' | 'status' | 'isReported'>) => {
    const newReview: ParentReview = {
      ...r,
      id: `rev-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      status: 'Awaiting Review',
      isReported: false
    };
    setParentReviews(prev => [newReview, ...prev]);
  };

  const reportReview = (reviewId: string, reason: string) => {
    setParentReviews(prev => prev.map(rev => rev.id === reviewId ? {
      ...rev,
      isReported: true,
      reportReason: reason,
      status: 'Awaiting Review'
    } : rev));
  };

  const submitVolunteerApp = (app: Omit<VolunteerApplication, 'id' | 'submittedAt' | 'status'>) => {
    const newApp: VolunteerApplication = {
      ...app,
      id: `vol-${Date.now()}`,
      submittedAt: new Date().toISOString().split('T')[0],
      status: 'Awaiting Review'
    };
    setVolunteers(prev => [newApp, ...prev]);
  };

  const addDonationPledge = (pledge: Omit<DonationPledge, 'id' | 'date'>) => {
    const newPledge: DonationPledge = {
      ...pledge,
      id: `don-${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };
    setDonationPledges(prev => [newPledge, ...prev]);
    setImpactStats(prev => ({
      ...prev,
      amountRaised: prev.amountRaised + pledge.amount,
      booksPurchased: prev.booksPurchased + Math.floor(pledge.amount / 10),
      booksDelivered: prev.booksDelivered + Math.floor(pledge.amount / 12)
    }));
  };

  const updateContentStatus = (type: string, id: string, status: ContentStatus) => {
    if (type === 'activity') {
      setActivities(prev => prev.map(item => item.id === id ? { ...item, status } : item));
    } else if (type === 'experiment') {
      setExperiments(prev => prev.map(item => item.id === id ? { ...item, status } : item));
    } else if (type === 'book') {
      setBooks(prev => prev.map(item => item.id === id ? { ...item, status } : item));
    } else if (type === 'video') {
      setVideoAnswers(prev => prev.map(item => item.id === id ? { ...item, status } : item));
    } else if (type === 'question') {
      setSubmittedQuestions(prev => prev.map(item => item.id === id ? { ...item, status } : item));
    } else if (type === 'review') {
      setParentReviews(prev => prev.map(item => item.id === id ? { ...item, status } : item));
    } else if (type === 'volunteer') {
      setVolunteers(prev => prev.map(item => item.id === id ? { ...item, status } : item));
    }
  };

  const addNewBook = (bookData: Omit<Book, 'id'>) => {
    const newBook: Book = {
      ...bookData,
      id: `book-${Date.now()}`
    };
    setBooks(prev => [newBook, ...prev]);
  };

  const addNewActivity = (actData: Omit<Activity, 'id' | 'downloadsCount'>) => {
    const newAct: Activity = {
      ...actData,
      id: `act-${Date.now()}`,
      downloadsCount: 0
    };
    setActivities(prev => [newAct, ...prev]);
  };

  const updateImpactStats = (newStats: Partial<ImpactStats>) => {
    setImpactStats(prev => ({ ...prev, ...newStats }));
  };

  return (
    <DataContext.Provider value={{
      activities,
      experiments,
      books,
      videoAnswers,
      submittedQuestions,
      parentReviews,
      volunteers,
      impactStats,
      donationPledges,
      isAdminLoggedIn,
      setIsAdminLoggedIn,
      incrementActivityDownloads,
      submitQuestion,
      submitReview,
      reportReview,
      submitVolunteerApp,
      addDonationPledge,
      updateContentStatus,
      addNewBook,
      addNewActivity,
      updateImpactStats
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
