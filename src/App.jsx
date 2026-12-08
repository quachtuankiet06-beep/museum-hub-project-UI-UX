import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { MuseumProvider, useMuseum } from './context/MuseumContext';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ArtifactModal from './components/ArtifactModal';
import AuthModal from './components/AuthModal';
import FloatingAudioBar from './components/FloatingAudioBar';
import Toast from './components/Toast';

// Pages
import HomePage from './pages/HomePage';
import MuseumsPage from './pages/MuseumsPage';
import MuseumDetailPage from './pages/MuseumDetailPage';
import ExplorePage from './pages/ExplorePage';
import TimelinePage from './pages/TimelinePage';
import BookingPage from './pages/BookingPage';
import EducationPage from './pages/EducationPage';
import QuizPage from './pages/QuizPage';
import EventsPage from './pages/EventsPage';
import AboutPage from './pages/AboutPage';
import ExhibitionDetailPage from './pages/ExhibitionDetailPage';

function AppContent() {
  const { selectedArtifact, setSelectedArtifact } = useMuseum();

  // Route state parsed from window.location.hash
  const [route, setRoute] = useState(() => {
    const hash = window.location.hash.replace(/^#\/?/, '');
    return hash || 'home';
  });
  const [isTimelineEraView, setIsTimelineEraView] = useState(false);
  const lenisRef = useRef(null);

  // Initialize Lenis buttery smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace(/^#\/?/, '');
      setRoute(hash || 'home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (newRoute) => {
    window.location.hash = `#/${newRoute}`;
  };

  // Helper parser for route and query parameters
  const [path, queryStr] = route.split('?');
  const queryParams = new URLSearchParams(queryStr || '');

  const renderCurrentPage = () => {
    switch (path) {
      case 'home':
        return <HomePage navigate={navigate} />;

      case 'museums':
        return (
          <MuseumsPage
            navigate={navigate}
            initialFilter={{
              category: queryParams.get('category') || 'all',
              city: queryParams.get('city') || 'all',
            }}
          />
        );

      case 'museum-detail':
        return (
          <MuseumDetailPage
            slug={queryParams.get('slug') || ''}
            navigate={navigate}
          />
        );

      case 'exhibition-detail':
      case 'exhibition-room':
        return (
          <ExhibitionDetailPage
            exhibitionId={queryParams.get('id') || ''}
            museumSlug={queryParams.get('museum') || ''}
            navigate={navigate}
          />
        );

      case 'explore':
        return (
          <ExplorePage
            filterMode={queryParams.get('filter') || 'all'}
            navigate={navigate}
          />
        );

      case 'timeline':
        return <TimelinePage onEraViewChange={setIsTimelineEraView} />;

      case 'booking':
        return (
          <BookingPage
            initialMuseumSlug={queryParams.get('museum') || ''}
            initialTab={queryParams.get('tab') || 'book'}
            navigate={navigate}
          />
        );

      case 'education':
        return <EducationPage navigate={navigate} />;

      case 'quiz':
        return (
          <QuizPage
            quizId={queryParams.get('id') || 'quiz-01'}
            navigate={navigate}
          />
        );

      case 'events':
        return <EventsPage navigate={navigate} />;

      case 'about':
        return <AboutPage navigate={navigate} />;

      default:
        return <HomePage navigate={navigate} />;
    }
  };

  const isExplore = path === 'explore';
  const isTimelineLocked = path === 'timeline' && isTimelineEraView;

  useEffect(() => {
    if (path !== 'timeline' && isTimelineEraView) {
      setIsTimelineEraView(false);
    }
  }, [path, isTimelineEraView]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (isTimelineLocked) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isTimelineLocked]);

  return (
    <div className={`min-h-screen flex flex-col bg-theme-page text-theme-ink font-sans selection:bg-theme-accent selection:text-white transition-colors duration-300 ${isExplore ? 'h-screen overflow-hidden' : isTimelineLocked ? 'h-screen h-[100dvh] overflow-hidden' : ''}`}>
      {/* Sticky Navbar (Hiển thị đồng bộ trên toàn bộ các trang) */}
      <Navbar currentRoute={path} navigate={navigate} />

      {/* Main Content Area */}
      <main className={`flex-1 ${isExplore ? 'h-[calc(100vh-68px)] mt-[68px] overflow-hidden' : isTimelineLocked ? 'h-screen h-[100dvh] overflow-hidden' : ''}`}>
        {renderCurrentPage()}
      </main>

      {/* Global Artifact Detail Modal */}
      {selectedArtifact && (
        <ArtifactModal
          artifact={selectedArtifact}
          onClose={() => setSelectedArtifact(null)}
          onNavigateTimeline={() => navigate('timeline')}
        />
      )}

      {/* Global Auth Modal */}
      <AuthModal />

      {/* Persistent Audio Guide Bar */}
      <FloatingAudioBar />

      {/* Global Toast Notification */}
      <Toast />

      {/* Footer (Ẩn ở Explore và khi đang xem Kỷ nguyên trong Timeline để giữ sân khấu toàn màn hình) */}
      {!isExplore && !isTimelineLocked && <Footer navigate={navigate} />}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MuseumProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </MuseumProvider>
    </ThemeProvider>
  );
}
