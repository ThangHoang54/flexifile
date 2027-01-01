import React, { Suspense, lazy, useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';

// Core & Shared
import RouteSeo from './core/seo/RouteSeo';
import ScrollToTop from './shared/components/ScrollToTop';
import PageLoader from './shared/components/PageLoader';

import Navigation from './shared/components/Navigation';
import Footer from './shared/components/Footer';
import UniversalDropOverlay from './shared/components/UniversalDropOverlay';
import SupportToast from './shared/components/SupportToast';
import SupportModal from './shared/components/SupportModal';

import { HomePage } from './features/home';

// Chat is non-critical: load it after the first paint
const ChatWidget = lazy(() => import('./features/chat').then(m => ({ default: m.ChatWidget })));

// Lazy load feature modules via their public index.js gateways
const NotFoundPage = lazy(() => import('./shared/components/NotFoundPage'));
const ConvertPage = lazy(() => import('./features/convert').then(m => ({ default: m.ConvertPage })));
const ConversionLandingPage = lazy(() => import('./features/convert').then(m => ({ default: m.ConversionLandingPage })));
const CategoryHubPage = lazy(() => import('./features/convert').then(m => ({ default: m.CategoryHubPage })));
const HelpPage = lazy(() => import('./features/help').then(m => ({ default: m.HelpPage })));

// Discover Pages
const DiscoverPage = lazy(() => import('./features/discover').then(m => ({ default: m.DiscoverPage })));
const GeneralPage = lazy(() => import('./features/discover').then(m => ({ default: m.GeneralPage })));
const DocumentArticle = lazy(() => import('./features/discover').then(m => ({ default: m.DocumentArticle })));
const ImageArticle = lazy(() => import('./features/discover').then(m => ({ default: m.ImageArticle })));
const MediaArticle = lazy(() => import('./features/discover').then(m => ({ default: m.MediaArticle })));
const ArchiveArticle = lazy(() => import('./features/discover').then(m => ({ default: m.ArchiveArticle })));
const DataArticle = lazy(() => import('./features/discover').then(m => ({ default: m.DataArticle })));

const PrivacyPage = lazy(() => import('./features/legal').then(m => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import('./features/legal').then(m => ({ default: m.TermsPage })));
const SecurityPage = lazy(() => import('./features/legal').then(m => ({ default: m.SecurityPage })));

const App = () => {
  useEffect(() => {
    const preventImageSave = (e) => {
      if (e.target instanceof Element && e.target.closest('img')) {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', preventImageSave);
    document.addEventListener('dragstart', preventImageSave);
    return () => {
      document.removeEventListener('contextmenu', preventImageSave);
      document.removeEventListener('dragstart', preventImageSave);
    };
  }, []);

  return (
    <div className="min-h-screen bg-paper text-ink pt-16 flex flex-col">
        <RouteSeo />
        <Navigation />
        <UniversalDropOverlay />
        <ScrollToTop /> {/* resets scroll on every route change */}

        <div className="flex-1">
            <Suspense fallback={<PageLoader fullscreen text="Preparing FlexiFile..." />}>
                    <Routes>

                        <Route path="*" element={<NotFoundPage />} />
                        <Route path="/" element={<HomePage />} />
                        <Route path="/convert" element={<ConvertPage />} />
                        <Route path="/convert/:slug" element={<ConversionLandingPage />} />
                        <Route path="/converters/:category" element={<CategoryHubPage />} />

                        <Route path="/discover" element={<DiscoverPage />}> {/* Nested Routes*/}
                            <Route index element={<GeneralPage />} /> {/* Default */}
                            <Route path="documents" element={<DocumentArticle />} />
                            <Route path="images" element={<ImageArticle />} />
                            <Route path="media" element={<MediaArticle />} />
                            <Route path="archives" element={<ArchiveArticle />} />
                            <Route path="data" element={<DataArticle />} />
                        </Route>

                        <Route path="/help" element={<HelpPage />} />

                        <Route path="/privacy" element={<PrivacyPage />} />
                        <Route path="/terms" element={<TermsPage />} />
                        <Route path="/security" element={<SecurityPage />} />

                    </Routes>
            </Suspense>
        </div>

        <Suspense fallback={null}>
            <ChatWidget />
        </Suspense>

        <SupportToast />
        <SupportModal />
        <Analytics />
        <Footer />
    </div>
  );
};

export default App;
