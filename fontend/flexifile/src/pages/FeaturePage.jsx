import React from 'react'
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import { useScrollToTop } from "../hooks/useScrollToTop";

const FeaturePage = () => {
    const hasAnimated = useIntersectionObserver();
    const showScrollTop = useScrollToTop();
  return (
  
        <div>Feature</div>
        
  );
};

export default FeaturePage;