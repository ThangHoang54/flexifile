import React, { Suspense, useState, lazy } from "react";
import { Outlet } from "react-router-dom";
import { useIntersectionObserver } from "../../../shared/hooks/useIntersectionObserver";
import { useScrollToTop } from "../../../shared/hooks/useScrollToTop";
import PageLoader from "../../../shared/components/PageLoader";

const Navs = lazy(() => import("./Navs")); // Lazy import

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
        <Suspense fallback={<PageLoader fullscreen text="Loading article..." />}>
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