import React, { useState } from "react";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import { useScrollToTop } from "../hooks/useScrollToTop";

import Navs from "../components/discover-pg/Navs";
import General from "../components/discover-pg/General";
import DocumentArticle from "../components/discover-pg/DocumentArticle";
import ImageArticle from "../components/discover-pg/ImageArticle";
import MediaArticle from "../components/discover-pg/MediaArticle";
import ArchiveArticle from "../components/discover-pg/ArchiveArticle";

const DiscoverPage = () => {
  const hasAnimated = useIntersectionObserver();
  const showScrollTop = useScrollToTop();

  // Track current active tab
  const [activeTab, setActiveTab] = useState("general");

  // Component swap logic
  const renderContent = () => {
    switch (activeTab) {
      case "Document":
        return <DocumentArticle />;
      case "Image":
        return <ImageArticle />;
      case "Media":
        return <MediaArticle />;
      case "Archive":
        return <ArchiveArticle />
      default:
        return <General />;
    }
  };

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
        {renderContent()}
      </section>

      {/* Optional scroll-to-top button */}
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