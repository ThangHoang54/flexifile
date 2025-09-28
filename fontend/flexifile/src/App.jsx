import React from 'react'

// import component
import Navigation from './components/Navigation';
import Footer from './components/Footer';

// import page
import HomePage from './pages/HomePage';
import FeaturePage from './pages/FeaturePage';
import MuseumPage from './pages/MuseumPage';
import AboutPage from './pages/AboutPage';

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
          <Route path="/" element={<HomePage />} />
          <Route path="/feature" element={<FeaturePage />} />
          <Route path="/museum" element={<MuseumPage />} />
          <Route path="/about" element={<AboutPage />} />

        </Routes>

        <Footer />

    </div>
  );
};

export default App;