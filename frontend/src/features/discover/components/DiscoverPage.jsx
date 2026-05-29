import React, { Suspense, lazy } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useIntersectionObserver } from "../../../shared/hooks/useIntersectionObserver";
import { useScrollToTop } from "../../../shared/hooks/useScrollToTop";
import PageLoader from "../../../shared/components/PageLoader";

const Navs = lazy(() => import("./Navs")); // Lazy import

const DiscoverPage = () => {
    const hasAnimated = useIntersectionObserver();
    const showScrollTop = useScrollToTop();
    const location = useLocation();

    return (
        <main className="min-h-screen bg-white text-gray-800 pt-20">
        {/* Second navigation bar */}
        <Navs />

        {/* Smooth content transition (without scrolling) */}
        <section
            className={`max-w-6xl mx-auto px-6 py-16 transition-all duration-700 ease-in-out ${
            hasAnimated ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
            }`}
        >
            {/* Lazy-loaded article section */}
            <Suspense fallback={<PageLoader fullscreen text="Loading article..." />}>
               <AnimatePresence mode="wait">
                    <motion.div
                    key={location.pathname}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    >
                        <Outlet />
                    </motion.div>
            </AnimatePresence>
            </Suspense>
        </section>

        {/* scroll-to-top button */}
        <AnimatePresence>
            {showScrollTop && (
            <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="fixed bottom-6 right-6 p-3 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors z-50"
                aria-label="Scroll to top"
            >
                ↑
            </motion.button>
            )}
      </AnimatePresence>
        </main>
    );
};

export default DiscoverPage;