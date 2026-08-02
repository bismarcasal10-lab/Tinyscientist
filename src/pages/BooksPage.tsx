import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import { Book, AgeGroup, ScienceTopic, PageView } from '../types';
import {
  BookOpen,
  Search,
  Building2,
  CheckCircle,
  ExternalLink,
  ShieldCheck,
  Globe
} from 'lucide-react';

interface BooksPageProps {
  onOpenBookModal: (book: Book) => void;
  setActivePage: (page: PageView) => void;
  onSearchLibraryFinder: (term: string) => void;
}

export const BooksPage: React.FC<BooksPageProps> = ({
  onOpenBookModal,
  setActivePage,
  onSearchLibraryFinder
}) => {
  const { t } = useLanguage();
  const { books } = useData();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAge, setSelectedAge] = useState<AgeGroup | 'All'>('All');
  const [selectedLanguage, setSelectedLanguage] = useState<'All' | 'English' | 'Spanish' | 'Bilingual'>('All');
  const [selectedTopic, setSelectedTopic] = useState<ScienceTopic | 'All'>('All');
  const [onlyFreeOnline, setOnlyFreeOnline] = useState(false);

  const ageGroups: (AgeGroup | 'All')[] = ['All', 'Ages 4–6', 'Ages 7–9', 'Ages 10–12', 'Ages 13–14'];

  const filteredBooks = books.filter(book => {
    if (book.status !== 'Published') return false;
    if (selectedAge !== 'All' && book.recommendedAge !== selectedAge) return false;
    if (selectedLanguage !== 'All' && book.language !== selectedLanguage) return false;
    if (selectedTopic !== 'All' && book.topic !== selectedTopic) return false;
    if (onlyFreeOnline && book.availabilityType !== 'Public Domain' && book.availabilityType !== 'Open License') return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = book.title.toLowerCase().includes(q);
      const matchAuthor = book.author.toLowerCase().includes(q);
      const matchSummary = book.summary.toLowerCase().includes(q);
      return matchTitle || matchAuthor || matchSummary;
    }

    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Header Banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 rounded-3xl p-8 text-white shadow-xl space-y-3">
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-3 py-1 rounded-full text-xs font-bold">
          <BookOpen className="w-4 h-4 text-indigo-200" />
          <span>Curated Science & Biology Library</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
          Children's Science & Medical Book Catalog
        </h1>
        <p className="text-indigo-100 text-sm max-w-2xl leading-relaxed">
          Public domain, open-licensed, and public library recommended books on anatomy, biology, space, nature, and STEM discovery.
        </p>
      </div>

      {/* Legal & Neutral Cover Notice */}
      <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-4 text-indigo-900 text-xs flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold block uppercase text-[11px] tracking-wider text-indigo-950">
            Authorized & Legal Book Policy
          </span>
          <p className="mt-0.5 leading-relaxed">
            TinyScientist only catalogs public domain, open-licensed, or public-library recommended titles. Neutral cover placeholders are used to respect copyright law.
          </p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, author, or keyword..."
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-300 outline-none"
            />
          </div>

          {/* Language Selector Filter */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500">Language:</span>
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value as any)}
              className="px-3 py-2 text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl text-slate-700 outline-none"
            >
              <option value="All">All Languages</option>
              <option value="English">English</option>
              <option value="Spanish">Spanish</option>
              <option value="Bilingual">Bilingual</option>
            </select>
          </div>

          {/* Free Online Checkbox */}
          <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-700">
            <input
              type="checkbox"
              checked={onlyFreeOnline}
              onChange={(e) => setOnlyFreeOnline(e.target.checked)}
              className="rounded text-indigo-600 focus:ring-indigo-500"
            />
            <span>Free Online Text Available Only</span>
          </label>
        </div>

        {/* Age Filter */}
        <div>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
            Age Group:
          </span>
          <div className="flex flex-wrap gap-2">
            {ageGroups.map((age) => (
              <button
                key={age}
                onClick={() => setSelectedAge(age)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedAge === age
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {age}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Book Catalog Grid */}
      {filteredBooks.length === 0 ? (
        <div className="bg-slate-50 p-12 text-center rounded-3xl border border-slate-200 space-y-2">
          <BookOpen className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="font-bold text-slate-700">No books found matching your search</h3>
          <p className="text-xs text-slate-500">Try removing filters or unchecking "Free Online Text Available Only".</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBooks.map((book) => (
            <div
              key={book.id}
              onClick={() => onOpenBookModal(book)}
              className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="w-24 h-32 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                    <img
                      src={book.coverPlaceholderUrl}
                      alt={book.coverAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="bg-indigo-100 text-indigo-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                      {book.recommendedAge}
                    </span>
                    <h3 className="font-extrabold text-slate-900 text-sm leading-snug group-hover:text-indigo-600 transition-colors">
                      {book.title}
                    </h3>
                    <p className="text-xs font-semibold text-slate-500">By {book.author}</p>
                    <p className="text-[11px] text-emerald-700 font-bold">{book.availabilityType}</p>
                  </div>
                </div>

                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {book.summary}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSearchLibraryFinder(book.isbn || book.title);
                    setActivePage('library-finder');
                  }}
                  className="text-sky-600 hover:underline flex items-center gap-1 text-[11px]"
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Library Finder</span>
                </button>

                <span className="px-3.5 py-1.5 bg-indigo-600 group-hover:bg-indigo-700 text-white rounded-xl shadow-sm transition-colors">
                  Details & Read
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
