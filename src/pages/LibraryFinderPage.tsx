import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import {
  Building2,
  Search,
  ExternalLink,
  ShieldAlert,
  BookOpen,
  MapPin,
  CheckCircle2,
  HelpCircle
} from 'lucide-react';

interface LibraryFinderPageProps {
  initialSearchTerm?: string;
}

export const LibraryFinderPage: React.FC<LibraryFinderPageProps> = ({ initialSearchTerm = '' }) => {
  const { t } = useLanguage();
  const { books } = useData();

  const [bookTitle, setBookTitle] = useState(initialSearchTerm);
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [cityState, setCityState] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
  };

  const openWorldCat = () => {
    const query = encodeURIComponent(`${bookTitle} ${author} ${isbn}`.trim() || 'children science biology');
    window.open(`https://www.worldcat.org/search?q=${query}`, '_blank');
  };

  const openOpenLibrary = () => {
    const query = encodeURIComponent(`${bookTitle} ${author} ${isbn}`.trim() || 'children science');
    window.open(`https://openlibrary.org/search?q=${query}`, '_blank');
  };

  const openLocalLibrarySearch = () => {
    const locationQuery = encodeURIComponent(`${zipCode} ${cityState} public library catalog`.trim() || 'public library catalog');
    const titleQuery = encodeURIComponent(bookTitle || 'science books');
    window.open(`https://www.google.com/search?q=${locationQuery}+${titleQuery}`, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Header Banner */}
      <div className="bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl space-y-3">
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-3 py-1 rounded-full text-xs font-bold">
          <Building2 className="w-4 h-4 text-sky-200" />
          <span>Public Library Catalog Lookup</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
          Public Library Book Finder
        </h1>
        <p className="text-sky-100 text-sm max-w-2xl leading-relaxed">
          Locate free physical and digital copies of recommended science books at your local public library system.
        </p>
      </div>

      {/* Disclaimers & Privacy Notice Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Availability Notice */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-amber-900 text-xs flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold uppercase tracking-wider text-amber-950 block text-[11px]">
              Library Availability Notice
            </span>
            <p className="mt-0.5 leading-relaxed">
              Library availability may change. Please confirm availability with the library before visiting.
            </p>
          </div>
        </div>

        {/* Location Privacy Guarantee */}
        <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 text-sky-900 text-xs flex items-start gap-3">
          <MapPin className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold uppercase tracking-wider text-sky-950 block text-[11px]">
              COPPA Location Privacy Notice
            </span>
            <p className="mt-0.5 leading-relaxed">
              Location information should be entered by a parent or adult and is never permanently stored or shared.
            </p>
          </div>
        </div>
      </div>

      {/* Search Form Card */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-md space-y-6">
        <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
          <Search className="w-5 h-5 text-sky-600" />
          <span>Search Book & Library Location</span>
        </h2>

        <form onSubmit={handleSearch} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Book Title</label>
              <input
                type="text"
                value={bookTitle}
                onChange={(e) => setBookTitle(e.target.value)}
                placeholder="e.g. The Human Body"
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-300 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Author Name</label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g. Dr. Mary Elizabeth"
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-300 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">ISBN Number (Optional)</label>
              <input
                type="text"
                value={isbn}
                onChange={(e) => setIsbn(e.target.value)}
                placeholder="e.g. 978-0-123456-78-9"
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-300 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">ZIP Code (Entered by Parent)</label>
              <input
                type="text"
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value)}
                placeholder="e.g. 90210"
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-300 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">City, State</label>
              <input
                type="text"
                value={cityState}
                onChange={(e) => setCityState(e.target.value)}
                placeholder="e.g. Los Angeles, CA"
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-300 outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-sm rounded-xl transition-all shadow-md shadow-sky-600/20"
          >
            Check External Library Catalog Services
          </button>
        </form>

        {/* Catalog Action Options */}
        {hasSearched && (
          <div className="bg-sky-50/70 p-6 rounded-2xl border border-sky-200 space-y-4">
            <h3 className="font-bold text-sky-950 text-sm flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-sky-600" />
              <span>Select External Library Catalog System:</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button
                type="button"
                onClick={openWorldCat}
                className="p-4 bg-white hover:bg-sky-100/60 rounded-2xl border border-sky-200 text-left transition-colors space-y-1 shadow-sm"
              >
                <div className="flex items-center justify-between font-bold text-sky-900 text-sm">
                  <span>WorldCat Global Catalog</span>
                  <ExternalLink className="w-4 h-4 text-sky-600" />
                </div>
                <p className="text-xs text-slate-600">
                  Find this book in over 10,000 public library systems worldwide.
                </p>
              </button>

              <button
                type="button"
                onClick={openOpenLibrary}
                className="p-4 bg-white hover:bg-sky-100/60 rounded-2xl border border-sky-200 text-left transition-colors space-y-1 shadow-sm"
              >
                <div className="flex items-center justify-between font-bold text-sky-900 text-sm">
                  <span>Open Library</span>
                  <ExternalLink className="w-4 h-4 text-sky-600" />
                </div>
                <p className="text-xs text-slate-600">
                  Borrow free digital eBooks legally through internet archive library lending.
                </p>
              </button>

              <button
                type="button"
                onClick={openLocalLibrarySearch}
                className="p-4 bg-white hover:bg-sky-100/60 rounded-2xl border border-sky-200 text-left transition-colors space-y-1 shadow-sm"
              >
                <div className="flex items-center justify-between font-bold text-sky-900 text-sm">
                  <span>Local Library Catalog</span>
                  <ExternalLink className="w-4 h-4 text-sky-600" />
                </div>
                <p className="text-xs text-slate-600">
                  Direct search in your city/county library network catalog.
                </p>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Suggested Book Catalog Shortcuts */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-900">Recommended Books Available in Libraries</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {books.slice(0, 4).map(book => (
            <div key={book.id} className="p-4 bg-white rounded-2xl border border-slate-200 text-xs space-y-2">
              <span className="bg-sky-100 text-sky-800 font-bold px-2 py-0.5 rounded text-[10px]">
                {book.recommendedAge}
              </span>
              <h4 className="font-bold text-slate-900 text-sm line-clamp-1">{book.title}</h4>
              <p className="text-slate-500 text-[11px]">Author: {book.author}</p>
              <button
                type="button"
                onClick={() => {
                  setBookTitle(book.title);
                  setIsbn(book.isbn || '');
                  setHasSearched(true);
                }}
                className="w-full py-1.5 bg-slate-100 hover:bg-sky-100 text-sky-800 font-bold rounded-xl transition-colors text-center"
              >
                Lookup in Library
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
