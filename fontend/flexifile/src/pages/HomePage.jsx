import React from 'react'

import Hero from '../components/Hero';

import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useScrollToTop } from '../hooks/useScrollToTop';

const HomePage = () => {
  const hasAnimated = useIntersectionObserver();
  const showScrollTop = useScrollToTop();

  return (
      <Hero hasAnimated={hasAnimated} />
  );
};

export default HomePage;