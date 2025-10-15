import React, { Suspense, lazy } from 'react'
import { Route, Routes } from 'react-router-dom';

// Eagerly load components that are always visible
import Navigation from './components/Navigation';
import Footer from './components/Footer';

// Lazy load pages
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const HomePage = lazy(() => import('./pages/HomePage'));
const ConvertPage = lazy(() => import('./pages/ConvertPage'));
const DiscoverPage = lazy(() => import('./pages/DiscoverPage'));
const HelpPage = lazy(() => import('./pages/HelpPage'));

// Lazy load article components
const DocumentArticle = lazy(() => import('./components/discover-pg/DocumentArticle'));
const ImageArticle = lazy(() => import('./components/discover-pg/ImageArticle'));
const MediaArticle = lazy(() => import('./components/discover-pg/MediaArticle'));
const ArchiveArticle = lazy(() => import('./components/discover-pg/ArchiveArticle'));

// Import hooks
import { useIntersectionObserver } from './hooks/useIntersectionObserver';
import { useScrollToTop } from './hooks/useScrollToTop';

// Loading fallback component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <div className="text-center">
      <div className="inline-block w-12 h-12 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
      <p className="mt-4 text-gray-600">Loading...</p>
    </div>
  </div>
);

const App = () => {
  const hasAnimated = useIntersectionObserver();
  const showScrollTop = useScrollToTop();

  return (
    <div className="min-h-screen bg-white text-black">
      <Navigation />
      
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="*" element={<NotFoundPage />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/convert" element={<ConvertPage />} />
          <Route path="/discover" element={<DiscoverPage />} />
          <Route path="/help" element={<HelpPage />} />

          <Route path="/discover/documents" element={<DocumentArticle />} />
          <Route path="/discover/images" element={<ImageArticle />} />
          <Route path="/discover/media" element={<MediaArticle />} />
          <Route path="/discover/archives" element={<ArchiveArticle />} />
        </Routes>
      </Suspense>

      <Footer />
    </div>
  );
};

export default App;