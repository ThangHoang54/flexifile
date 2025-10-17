import React, { Suspense, useState, lazy } from "react";
import { Outlet } from "react-router-dom";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import { useScrollToTop } from "../hooks/useScrollToTop";

const Navs = lazy(() => import("../components/discover-pg/Navs")); // Lazy import

// Loading fallback component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <div className="text-center">
      <div className="inline-block w-12 h-12 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
      <p className="mt-4 text-gray-600">Loading...</p>
    </div>
  </div>
);

const DiscoverPage = () => {
  const hasAnimated = useIntersectionObserver();
  const showScrollTop = useScrollToTop();

  // Track current active tab
  const [activeTab, setActiveTab] = useState("General");

  return (
    <main className="min-h-screen bg-white text-gray-800 pt-20">
      {/* Second navigation bar */}
      <Navs active={activeTab} onSelect={setActiveTab} />

      {/* Smooth content transition (without scrolling) */}
      <section
        className={`max-w-6xl mx-auto px-6 py-16 transition-all duration-700 ease-in-out ${
          hasAnimated ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
        }`}
      >
        {/* Lazy-loaded article section */}
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </section>

      {/* scroll-to-top button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 p-3 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-all"
        >
          ↑
        </button>
      )}
    </main>
  );
};

export default DiscoverPage;