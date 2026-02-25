import React, { Suspense, lazy } from 'react'
import { Route, Routes } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import PageLoader from '../components/PageLoader'

import ScrollToTop from '../hooks/scrollToTop';

// Eagerly load components that are always visible
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

// Lazy load pages
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const HomePage = lazy(() => import('./pages/HomePage'));
const ConvertPage = lazy(() => import('./pages/ConvertPage'));
const DiscoverPage = lazy(() => import('./pages/DiscoverPage'));
const HelpPage = lazy(() => import('./pages/HelpPage'));

// Lazy load article components
const GeneralPage = lazy(() => import('../components/discover-pg/General'));
const DocumentArticle = lazy(() => import('../components/discover-pg/DocumentArticle'));
const ImageArticle = lazy(() => import('../components/discover-pg/ImageArticle'));
const MediaArticle = lazy(() => import('../components/discover-pg/MediaArticle'));
const ArchiveArticle = lazy(() => import('../components/discover-pg/ArchiveArticle'));
const DataArticle = lazy(() => import('../components/discover-pg/DataArticle'))

const App = () => {

  return (
    <div className="min-h-screen bg-white text-black">
      <Navigation />
      <ScrollToTop /> {/* resets scroll on every route change */}

      <Suspense fallback={<PageLoader fullscreen text="Preparing FlexiFile..." />}>
        <Routes>

          <Route path="*" element={<NotFoundPage />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/convert" element={<ConvertPage />} />

          <Route path="/discover" element={<DiscoverPage />}> {/* Nested Routes*/}
            <Route index element={<GeneralPage />} /> {/* Default */}
            <Route path="documents" element={<DocumentArticle />} />
            <Route path="images" element={<ImageArticle />} />
            <Route path="media" element={<MediaArticle />} />
            <Route path="archives" element={<ArchiveArticle />} />
            <Route path="data" element={<DataArticle />} />
          </Route>

          <Route path="/help" element={<HelpPage />} />
          
        </Routes>
      </Suspense>
      <Analytics />

      <Footer />
    </div>
  );
};

export default App;