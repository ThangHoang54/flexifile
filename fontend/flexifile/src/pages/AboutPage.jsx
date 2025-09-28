import React from 'react'
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import { useScrollToTop } from "../hooks/useScrollToTop";

const AboutPage = () => {
    const hasAnimated = useIntersectionObserver();
    const showScrollTop = useScrollToTop();
  return (
    <main className="py-20">
        <div>About</div>
        </main>
        
  );
};

export default AboutPage;