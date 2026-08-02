export type Language = 'en' | 'es';

export type ContentStatus = 'Draft' | 'Awaiting Review' | 'Approved' | 'Published' | 'Rejected' | 'Archived';

export type AgeGroup = 'Ages 4–6' | 'Ages 7–9' | 'Ages 10–12' | 'Ages 13–14';

export type ScienceTopic = 
  | 'The Human Body'
  | 'The Heart'
  | 'The Brain'
  | 'Bones and Muscles'
  | 'Cells'
  | 'DNA and Genetics'
  | 'Germs and the Immune System'
  | 'Healthy Eating'
  | 'Animals'
  | 'Plants'
  | 'Space'
  | 'The Environment'
  | 'Medical Careers'
  | 'Famous Scientists'
  | 'Chemistry'
  | 'Physics';

export type DifficultyLevel = 'Easy' | 'Medium' | 'Advanced';

export interface Activity {
  id: string;
  title: string;
  titleEs?: string;
  recommendedAge: AgeGroup;
  topic: ScienceTopic;
  difficulty: DifficultyLevel;
  description: string;
  descriptionEs?: string;
  previewImageUrl: string;
  imageAlt: string;
  pdfPlaceholderName: string;
  instructions: string;
  instructionsEs?: string;
  safetyNotes?: string;
  safetyNotesEs?: string;
  relatedExperimentId?: string;
  status: ContentStatus;
  downloadsCount: number;
}

export interface ExperimentStep {
  stepNumber: number;
  title: string;
  titleEs?: string;
  instruction: string;
  instructionEs?: string;
  tip?: string;
}

export interface Experiment {
  id: string;
  title: string;
  titleEs?: string;
  recommendedAge: AgeGroup;
  estimatedMinutes: number;
  difficulty: DifficultyLevel;
  materialsNeeded: string[];
  materialsNeededEs?: string[];
  adultSupervisionRequired: boolean;
  safetyWarnings: string[];
  safetyWarningsEs?: string[];
  steps: ExperimentStep[];
  scientificExplanation: string;
  scientificExplanationEs?: string;
  questionsToThinkAbout: string[];
  questionsToThinkAboutEs?: string[];
  relatedActivityId?: string;
  relatedBookId?: string;
  previewImageUrl: string;
  status: ContentStatus;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  recommendedAge: AgeGroup;
  readingLevel: string;
  topic: ScienceTopic;
  language: 'English' | 'Spanish' | 'Bilingual';
  pageCount: number;
  summary: string;
  summaryEs?: string;
  parentEducatorNotes: string;
  parentEducatorNotesEs?: string;
  availabilityType: 'Public Domain' | 'Open License' | 'Library Catalog' | 'Authorized Seller';
  readOnlineUrl?: string;
  fullTextContent?: string;
  fullTextContentEs?: string;
  pdfDownloadUrl?: string;
  isbn?: string;
  coverPlaceholderUrl: string;
  coverAlt: string;
  relatedLessons?: string[];
  status: ContentStatus;
}

export interface QuestionSubmission {
  id: string;
  parentEmail: string;
  childAgeRange: AgeGroup;
  questionText: string;
  consentGiven: boolean;
  agreedNoMedicalInfo: boolean;
  createdAt: string;
  status: ContentStatus;
}

export interface VideoAnswer {
  id: string;
  questionTitle: string;
  questionTitleEs?: string;
  volunteerName: string;
  volunteerMajor: string;
  collegeName: string;
  topic: ScienceTopic;
  educationalResponse: string;
  educationalResponseEs?: string;
  videoPlaceholderUrl?: string;
  videoDuration: string;
  captionsAvailable: boolean;
  transcript: string;
  transcriptEs?: string;
  sourcesUsed: string[];
  reviewedDate: string;
  reviewerName: string;
  reviewerRole: string;
  status: ContentStatus;
}

export interface ParentReview {
  id: string;
  targetId: string; // book or activity ID
  targetTitle: string;
  targetType: 'Book' | 'Activity' | 'Experiment';
  parentNickname: string;
  childAgeRange: AgeGroup;
  starRating: number; // 1 to 5
  reviewText: string;
  readingLevelFeedback?: string;
  languageFeedback?: string;
  parentEmailPrivate: string;
  consentGiven: boolean;
  isReported: boolean;
  reportReason?: string;
  createdAt: string;
  status: ContentStatus;
}

export interface VolunteerApplication {
  id: string;
  fullName: string;
  email: string;
  collegeOrOrg: string;
  academicMajor: string;
  rolesOfInterest: string[];
  relevantExperience: string;
  languagesSpoken: string[];
  availabilityHoursPerWeek: number;
  agreedToSafetyRules: boolean;
  submittedAt: string;
  status: ContentStatus;
}

export interface ImpactStats {
  amountRaised: number;
  booksPurchased: number;
  booksDelivered: number;
  communitiesServed: number;
  activeVolunteersCount: number;
  worksheetsPrinted: number;
}

export interface DonationPledge {
  id: string;
  donorName: string;
  donorEmail: string;
  amount: number;
  tierTitle: string;
  isMonthly: boolean;
  date: string;
}

export type PageView = 
  | 'home'
  | 'activities'
  | 'experiments'
  | 'books'
  | 'library-finder'
  | 'ask-scientist'
  | 'for-parents'
  | 'for-volunteers'
  | 'donate'
  | 'about-us'
  | 'admin';
