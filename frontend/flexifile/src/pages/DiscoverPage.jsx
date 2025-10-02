// DiscoverPage.jsx
import React from 'react';
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import { useScrollToTop } from "../hooks/useScrollToTop";

import Navs from '../components/discover-pg/Navs';

const DiscoverPage = () => {
  const hasAnimated = useIntersectionObserver();
  const showScrollTop = useScrollToTop();

  return (
    <main className="pt-20"> {/* Push down so it's not under the main Navigation */}
      <Navs />
      
      <section className="max-w-6xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold">Discover Page</h1>
        <p className="mt-4 text-gray-600 dark:text-gray-300">
          Your Discover content goes here...
        </p>
      </section>
    </main>
  );
};

export default DiscoverPage;