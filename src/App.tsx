import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { LanguageProvider } from './context/LanguageContext';
import { DataProvider } from './context/DataContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

// Pages
import { HomePage } from './pages/HomePage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { ExperimentsPage } from './pages/ExperimentsPage';
import { BooksPage } from './pages/BooksPage';
import { LibraryFinderPage } from './pages/LibraryFinderPage';
import { AskScientistPage } from './pages/AskScientistPage';
import { ForParentsPage } from './pages/ForParentsPage';
import { ForVolunteersPage } from './pages/ForVolunteersPage';
import { DonatePage } from './pages/DonatePage';
import { AboutUsPage } from './pages/AboutUsPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

// Modals
import { PrintModal } from './components/PrintModal';
import { ExperimentModal } from './components/ExperimentModal';
import { BookDetailModal } from './components/BookDetailModal';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { SearchModal } from './components/SearchModal';
import { LegalPagesModal } from './components/LegalPagesModal';

const pageToPath: Record<PageView, string> = {
  home: '/',
  activities: '/activities',
  experiments: '/experiments',
  books: '/books',
  'library-finder': '/library-finder',
  'ask-scientist': '/ask-a-scientist',
  'for-parents': '/parents',
  'for-volunteers': '/volunteers',
  donate: '/donate',
  'about-us': '/about',
  'admin-dashboard': '/admin',
};

const pathToPage: Record<string, PageView> = Object.fromEntries(
  Object.entries(pageToPath).map(([page, path]) => [path, page as PageView])
);

const AppContent: React.FC = () => {
  const navigate = useNavigate();
const location = useLocation();

const activePage: PageView = pathToPage[location.pathname] ?? 'home';

const setActivePage: React.Dispatch<React.SetStateAction<PageView>> = (value) => {
  const nextPage =
    typeof value === 'function'
      ? value(activePage)
      : value;

  const nextPath = pageToPath[nextPage] ?? '/';

  navigate(nextPath);
};

useEffect(() => {
  window.scrollTo(0, 0);
}, [location.pathname]);

useEffect(() => {
  if (!pathToPage[location.pathname]) {
    navigate('/', { replace: true });
  }
}, [location.pathname, navigate]);

  // Modals state
  const [activeActivityModal, setActiveActivityModal] = useState<Activity | null>(null);
  const [activeExperimentModal, setActiveExperimentModal] = useState<Experiment | null>(null);
  const [activeBookModal, setActiveBookModal] = useState<Book | null>(null);
  const [activeVideoModal, setActiveVideoModal] = useState<VideoAnswer | null>(null);

  // Search Modal
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState('');

  // Legal Modal
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalInitialTab, setLegalInitialTab] = useState('privacy');

  // Library Finder Pre-fill state
  const [librarySearchTerm, setLibrarySearchTerm] = useState('');

  const handleOpenSearch = (initialQuery: string = '') => {
    setSearchInitialQuery(initialQuery);
    setSearchModalOpen(true);
  };

  const handleOpenLegalModal = (tab: string = 'privacy') => {
    setLegalInitialTab(tab);
    setLegalModalOpen(true);
  };

  const handleSearchLibraryFinder = (term: string) => {
    setLibrarySearchTerm(term);
    setActivePage('library-finder');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-800 antialiased selection:bg-amber-300 selection:text-slate-900">
      {/* Header */}
      <Header
        activePage={activePage}
        setActivePage={setActivePage}
        onOpenSearch={handleOpenSearch}
      />

      {/* Main Content View Switcher */}
      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            setActivePage={setActivePage}
            onOpenActivityModal={(act) => setActiveActivityModal(act)}
            onOpenExperimentModal={(exp) => setActiveExperimentModal(exp)}
            onOpenBookModal={(bk) => setActiveBookModal(bk)}
          />
        )}

        {activePage === 'activities' && (
          <ActivitiesPage
            onOpenActivityModal={(act) => setActiveActivityModal(act)}
          />
        )}

        {activePage === 'experiments' && (
          <ExperimentsPage
            onOpenExperimentModal={(exp) => setActiveExperimentModal(exp)}
          />
        )}

        {activePage === 'books' && (
          <BooksPage
            onOpenBookModal={(bk) => setActiveBookModal(bk)}
            setActivePage={setActivePage}
            onSearchLibraryFinder={handleSearchLibraryFinder}
          />
        )}

        {activePage === 'library-finder' && (
          <LibraryFinderPage
            initialSearchTerm={librarySearchTerm}
          />
        )}

        {activePage === 'ask-scientist' && (
          <AskScientistPage
            onOpenVideoModal={(vid) => setActiveVideoModal(vid)}
          />
        )}

        {activePage === 'for-parents' && (
          <ForParentsPage
            openLegalModal={handleOpenLegalModal}
          />
        )}

        {activePage === 'for-volunteers' && (
          <ForVolunteersPage />
        )}

        {activePage === 'donate' && (
          <DonatePage />
        )}

        {activePage === 'about-us' && (
          <AboutUsPage />
        )}

        {activePage === 'admin-dashboard' && (
          <AdminDashboardPage />
        )}
      </main>

      {/* Footer */}
      <Footer
        setActivePage={setActivePage}
        openLegalModal={handleOpenLegalModal}
      />

      {/* Modals */}
      {activeActivityModal && (
        <PrintModal
          activity={activeActivityModal}
          onClose={() => setActiveActivityModal(null)}
        />
      )}

      {activeExperimentModal && (
        <ExperimentModal
          experiment={activeExperimentModal}
          onClose={() => setActiveExperimentModal(null)}
        />
      )}

      {activeBookModal && (
        <BookDetailModal
          book={activeBookModal}
          onClose={() => setActiveBookModal(null)}
          onSearchLibraryFinder={handleSearchLibraryFinder}
        />
      )}

      {activeVideoModal && (
        <VideoPlayerModal
          video={activeVideoModal}
          onClose={() => setActiveVideoModal(null)}
        />
      )}

      {searchModalOpen && (
        <SearchModal
          initialQuery={searchInitialQuery}
          onClose={() => setSearchModalOpen(false)}
          onNavigateToActivity={(act) => setActiveActivityModal(act)}
          onNavigateToExperiment={(exp) => setActiveExperimentModal(exp)}
          onNavigateToBook={(bk) => setActiveBookModal(bk)}
          onNavigateToVideo={(vid) => setActiveVideoModal(vid)}
        />
      )}

      {legalModalOpen && (
        <LegalPagesModal
          initialTab={legalInitialTab}
          onClose={() => setLegalModalOpen(false)}
        />
      )}
    </div>
  );
};

export function App() {
  return (
    <LanguageProvider>
      <DataProvider>
        <AppContent />
      </DataProvider>
    </LanguageProvider>
  );
}

export default App;
