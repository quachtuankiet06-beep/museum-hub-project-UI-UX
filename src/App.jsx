import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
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

// Lazy-loaded Pages (Code splitting để giảm bundle khởi đầu và tránh giật khi chuyển trang)
const HomePage = lazy(() => import('./pages/HomePage'));
const MuseumsPage = lazy(() => import('./pages/MuseumsPage'));
const MuseumDetailPage = lazy(() => import('./pages/MuseumDetailPage'));
const ExplorePage = lazy(() => import('./pages/ExplorePage'));
const TimelinePage = lazy(() => import('./pages/TimelinePage'));
const BookingPage = lazy(() => import('./pages/BookingPage'));
const EducationPage = lazy(() => import('./pages/EducationPage'));
const QuizPage = lazy(() => import('./pages/QuizPage'));
const EventsPage = lazy(() => import('./pages/EventsPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ExhibitionDetailPage = lazy(() => import('./pages/ExhibitionDetailPage'));

function PageFallback() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-theme-page text-theme-muted">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-theme-accent border-t-transparent animate-spin" />
        <span className="text-xs font-medium tracking-wider uppercase">Đang mở không gian...</span>
      </div>
    </div>
  );
}

function AppContent() {
  const { selectedArtifact, setSelectedArtifact } = useMuseum();
  const lenisRef = useRef(null);

  // Route state parsed from window.location.hash
  const [route, setRoute] = useState(() => {
    const hash = window.location.hash.replace(/^#\/?/, '');
    return hash || 'home';
  });

  // Helper parser for route and query parameters
  const [path, queryStr] = route.split('?');
  const isExplore = path === 'explore';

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

  // Tạm dừng Lenis ở Explore (màn hình khóa cuộn) để không tốn RAF loop
  useEffect(() => {
    if (!lenisRef.current) return;
    if (isExplore) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [isExplore]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace(/^#\/?/, '');
      setRoute(hash || 'home');
      // Cuộn tức thì về đầu trang để không xung đột với Lenis khi chuyển trang
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      }
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (newRoute) => {
    window.location.hash = `#/${newRoute}`;
  };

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
        return <TimelinePage navigate={navigate} />;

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

  return (
    <div className={`min-h-screen flex flex-col bg-theme-page text-theme-ink font-sans selection:bg-theme-accent selection:text-white transition-colors duration-300 ${isExplore ? 'h-screen overflow-hidden' : ''}`}>
      {/* Sticky Navbar (Hiển thị đồng bộ trên toàn bộ các trang) */}
      <Navbar currentRoute={path} navigate={navigate} />

      {/* Main Content Area */}
      <main className={`flex-1 ${isExplore ? 'h-[calc(100vh-68px)] mt-[68px] overflow-hidden' : ''}`}>
        <Suspense fallback={<PageFallback />}>
          {renderCurrentPage()}
        </Suspense>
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

      {/* Footer (Chỉ ẩn ở Explore để giữ trải nghiệm sân khấu tương tác toàn màn hình) */}
      {!isExplore && <Footer navigate={navigate} />}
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
