import React from 'react'

// import component
import Navigation from './components/Navigation';
import Footer from './components/Footer';

// import page
import NotFoundPage from './pages/NotFoundPage';
import HomePage from './pages/HomePage';
import ConvertPage from './pages/ConvertPage';
import DiscoverPage from './pages/DiscoverPage';
import AboutPage from './pages/AboutPage';

import DocumentArticle from './components/discover-pg/DocumentArticle';
import ImageArticle from './components/discover-pg/ImageArticle';
import MediaArticle from './components/discover-pg/MediaArticle';
import ArchiveArticle from './components/discover-pg/ArchiveArticle';

import { useIntersectionObserver } from './hooks/useIntersectionObserver';
import { useScrollToTop } from './hooks/useScrollToTop';
import { Route, Routes } from 'react-router-dom';

const App = () => {
  const hasAnimated = useIntersectionObserver();
  const showScrollTop = useScrollToTop();

  return (
    <div className="min-h-screen bg-white text-black">

        <Navigation />
        
        <Routes>
          
          <Route path="*" element={<NotFoundPage />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/convert" element={<ConvertPage />} />
          <Route path="/discover" element={<DiscoverPage />} />
          <Route path="/about" element={<AboutPage />} />

          <Route path="/discover/documents" element={<DocumentArticle />} />
          <Route path="/discover/images" element={<ImageArticle />} />
          <Route path="/discover/media" element={<MediaArticle />} />
          <Route path="/discover/archives" element={<ArchiveArticle />} />
          
        </Routes>

        <Footer />

    </div>
  );
};

export default App;