import React, { Suspense, lazy } from 'react'
import { Route, Routes } from 'react-router-dom';
import PageLoader from './components/discover-pg/Navs'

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
const DataArticle = lazy(() => import('./components/discover-pg/DataArticle'))

const App = () => {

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
          <Route path="/discover/data" element={<DataArticle />} />
        </Routes>
      </Suspense>

      <Footer />
    </div>
  );
};

export default App;