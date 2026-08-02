import React, { useState } from 'react';
import { Book } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import {
  X,
  BookOpen,
  Building2,
  Star,
  Download,
  CheckCircle,
  MessageSquare,
  ShieldCheck,
  Send,
  AlertTriangle
} from 'lucide-react';

interface BookDetailModalProps {
  book: Book | null;
  onClose: () => void;
  onSearchInLibraryFinder?: (titleOrIsbn: string) => void;
}

export const BookDetailModal: React.FC<BookDetailModalProps> = ({
  book,
  onClose,
  onSearchInLibraryFinder
}) => {
  const { language, t } = useLanguage();
  const { parentReviews, submitReview, reportReview } = useData();

  const [readingOnline, setReadingOnline] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);

  // Review form state
  const [parentNickname, setParentNickname] = useState('');
  const [childAgeRange, setChildAgeRange] = useState<'Ages 4–6' | 'Ages 7–9' | 'Ages 10–12' | 'Ages 13–14'>('Ages 7–9');
  const [starRating, setStarRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [readingLevelFeedback, setReadingLevelFeedback] = useState('');
  const [privateEmail, setPrivateEmail] = useState('');
  const [consentGiven, setConsentGiven] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  if (!book) return null;

  const isEs = language === 'es';
  const summary = isEs && book.summaryEs ? book.summaryEs : book.summary;
  const educatorNotes = isEs && book.parentEducatorNotesEs ? book.parentEducatorNotesEs : book.parentEducatorNotes;
  const fullText = isEs && book.fullTextContentEs ? book.fullTextContentEs : book.fullTextContent;

  const publishedBookReviews = parentReviews.filter(
    r => r.targetId === book.id && r.status === 'Published'
  );

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentNickname || !reviewText || !privateEmail || !consentGiven) return;

    submitReview({
      targetId: book.id,
      targetTitle: book.title,
      targetType: 'Book',
      parentNickname,
      childAgeRange,
      starRating,
      reviewText,
      readingLevelFeedback,
      parentEmailPrivate: privateEmail,
      consentGiven
    });

    setFormSubmitted(true);
    setTimeout(() => {
      setShowReviewForm(false);
      setFormSubmitted(false);
      setReviewText('');
      setParentNickname('');
      setPrivateEmail('');
    }, 2500);
  };

  const handleReport = (reviewId: string) => {
    const reason = prompt('Please enter the reason for reporting this review (e.g., spam, inappropriate language):');
    if (reason) {
      reportReview(reviewId, reason);
      alert('Thank you. The review has been flagged and submitted to our private moderation queue.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-4xl w-full shadow-2xl border border-slate-100 overflow-hidden my-8 max-h-[92vh] flex flex-col">
        {/* Top Header */}
        <div className="bg-indigo-600 text-white p-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-indigo-200 font-bold">
                Science & Health Book Catalog
              </span>
              <h3 className="text-xl font-black">{book.title}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-indigo-200 hover:text-white hover:bg-indigo-700/50 rounded-xl transition-colors"
            aria-label="Close book detail modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Scroll Body */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1 text-slate-800 font-sans">
          {/* Main Book Intro Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {/* Book Cover Placeholder */}
            <div className="space-y-2">
              <div className="rounded-2xl overflow-hidden border-2 border-slate-200 shadow-md bg-slate-100">
                <img
                  src={book.coverPlaceholderUrl}
                  alt={book.coverAlt}
                  className="w-full h-72 object-cover"
                />
              </div>
              <p className="text-center text-[10px] text-slate-400 font-medium">
                [Neutral book cover placeholder]
              </p>
            </div>

            {/* Book Info */}
            <div className="md:col-span-2 space-y-4">
              <div>
                <h4 className="text-2xl font-black text-slate-900">{book.title}</h4>
                <p className="text-sm font-semibold text-slate-600">By {book.author}</p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-indigo-100 text-indigo-800 text-xs font-bold px-3 py-1 rounded-full">
                  {book.recommendedAge}
                </span>
                <span className="bg-sky-100 text-sky-800 text-xs font-bold px-3 py-1 rounded-full">
                  Level: {book.readingLevel}
                </span>
                <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full">
                  {book.topic}
                </span>
                <span className="bg-purple-100 text-purple-800 text-xs font-bold px-3 py-1 rounded-full">
                  {book.language}
                </span>
                <span className="bg-amber-100 text-amber-900 text-xs font-bold px-3 py-1 rounded-full">
                  {book.availabilityType}
                </span>
              </div>

              {/* Summary */}
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Summary
                </h5>
                <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  {summary}
                </p>
              </div>

              {/* Parent & Educator Notes */}
              <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200 text-emerald-900 text-xs space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-emerald-800">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Parent & Educator Guidance</span>
                </div>
                <p>{educatorNotes}</p>
              </div>

              {/* Legal Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {(book.availabilityType === 'Public Domain' || book.availabilityType === 'Open License') && (
                  <button
                    type="button"
                    onClick={() => setReadingOnline(!readingOnline)}
                    className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md shadow-indigo-600/20 transition-all"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>{readingOnline ? 'Hide Book Reader' : 'Read Legally Online'}</span>
                  </button>
                )}

                {onSearchInLibraryFinder && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSearchInLibraryFinder(book.isbn || book.title);
                    }}
                    className="flex items-center gap-2 px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-md shadow-sky-600/20 transition-all"
                  >
                    <Building2 className="w-4 h-4" />
                    <span>{t('common.findAtLibrary')}</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Embedded Online Book Reader Modal/Section */}
          {readingOnline && fullText && (
            <div className="bg-amber-50/70 border-2 border-amber-200 p-6 rounded-3xl space-y-4 text-slate-800 font-serif shadow-inner">
              <div className="flex items-center justify-between border-b border-amber-200/80 pb-3 font-sans">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                  <BookOpen className="w-5 h-5 text-amber-700" />
                  <span>Public Domain / Open License Online Reader</span>
                </div>
                <span className="text-xs bg-amber-200 text-amber-900 px-2.5 py-0.5 rounded-full font-bold">
                  Legally Permitted
                </span>
              </div>
              <div className="whitespace-pre-line text-sm leading-relaxed max-h-80 overflow-y-auto p-4 bg-white/80 rounded-2xl border border-amber-200">
                {fullText}
              </div>
            </div>
          )}

          {/* Parent Reviews Section */}
          <div className="border-t border-slate-200 pt-6 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                <span>Parent Reviews ({publishedBookReviews.length})</span>
              </h4>
              <button
                type="button"
                onClick={() => setShowReviewForm(!showReviewForm)}
                className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors"
              >
                {showReviewForm ? 'Cancel Review' : 'Write a Parent Review'}
              </button>
            </div>

            {/* Review Form */}
            {showReviewForm && (
              <form onSubmit={handleReviewSubmit} className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
                <h5 className="font-bold text-sm text-slate-800">Submit a Moderated Parent Review</h5>
                <p className="text-xs text-slate-500">
                  Reviews are moderated by administrators before appearing publicly. Children cannot post public comments.
                </p>

                {formSubmitted ? (
                  <div className="p-4 bg-emerald-100 border border-emerald-300 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>Thank you! Your review has been submitted to our moderation queue.</span>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Parent Nickname (Publicly visible)
                        </label>
                        <input
                          type="text"
                          required
                          value={parentNickname}
                          onChange={(e) => setParentNickname(e.target.value)}
                          placeholder="e.g. ScienceMom_AZ"
                          className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-300 outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Child's Age Group
                        </label>
                        <select
                          value={childAgeRange}
                          onChange={(e) => setChildAgeRange(e.target.value as any)}
                          className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-300 outline-none"
                        >
                          <option value="Ages 4–6">Ages 4–6</option>
                          <option value="Ages 7–9">Ages 7–9</option>
                          <option value="Ages 10–12">Ages 10–12</option>
                          <option value="Ages 13–14">Ages 13–14</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Star Rating
                        </label>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setStarRating(star)}
                              className="p-1 text-amber-400 focus:outline-none"
                            >
                              <Star className={`w-5 h-5 ${star <= starRating ? 'fill-amber-400' : 'text-slate-300'}`} />
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Private Parent Email (Never shared publicly)
                        </label>
                        <input
                          type="email"
                          required
                          value={privateEmail}
                          onChange={(e) => setPrivateEmail(e.target.value)}
                          placeholder="parent@example.com"
                          className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-300 outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Your Written Review
                      </label>
                      <textarea
                        required
                        rows={3}
                        value={reviewText}
                        onChange={(e) => setReviewText(e.target.value)}
                        placeholder="How did your child react to this book? Was the reading level appropriate?"
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-300 outline-none"
                      />
                    </div>

                    <div className="flex items-start gap-2 pt-1">
                      <input
                        type="checkbox"
                        id="consent-book-review"
                        required
                        checked={consentGiven}
                        onChange={(e) => setConsentGiven(e.target.checked)}
                        className="mt-0.5 rounded text-indigo-600 focus:ring-indigo-500"
                      />
                      <label htmlFor="consent-book-review" className="text-xs text-slate-600">
                        I confirm I am a parent or educator submitting feedback for educational purposes.
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition-all shadow-md shadow-indigo-600/20"
                    >
                      Submit Review to Moderation Queue
                    </button>
                  </>
                )}
              </form>
            )}

            {/* Published Reviews List */}
            {publishedBookReviews.length === 0 ? (
              <p className="text-xs text-slate-500 italic bg-slate-50 p-4 rounded-xl border border-slate-100">
                No published reviews yet. Be the first parent to share feedback!
              </p>
            ) : (
              <div className="space-y-3">
                {publishedBookReviews.map((rev) => (
                  <div key={rev.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-800 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">{rev.parentNickname}</span>
                        <span className="text-[10px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full font-semibold">
                          {rev.childAgeRange}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-amber-400">
                        {[...Array(rev.starRating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                        ))}
                      </div>
                    </div>

                    <p className="text-slate-700">{rev.reviewText}</p>

                    <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
                      <span>Reviewed on {rev.createdAt}</span>
                      <button
                        type="button"
                        onClick={() => handleReport(rev.id)}
                        className="text-slate-400 hover:text-rose-600 underline flex items-center gap-1"
                      >
                        <AlertTriangle className="w-3 h-3" />
                        <span>Report Review</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-sm rounded-xl transition-colors"
          >
            {t('common.close')}
          </button>
        </div>
      </div>
    </div>
  );
};
