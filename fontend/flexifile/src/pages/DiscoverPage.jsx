import React from 'react'
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import { useScrollToTop } from "../hooks/useScrollToTop";

const DiscoverPage = () => {
    const hasAnimated = useIntersectionObserver();
      const showScrollTop = useScrollToTop();
  return (
    
        <div>Museum</div>
        
  );
};

export default DiscoverPage;