import React from 'react'

import Hero from '../components/home-pg/Hero';
import Testinominal from '../components/home-pg/Testimonial';

import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useScrollToTop } from '../hooks/useScrollToTop';

const HomePage = () => {
  const hasAnimated = useIntersectionObserver();
  const showScrollTop = useScrollToTop();

  return (
    <>
      <Hero hasAnimated={hasAnimated} />
      <Testinominal />
    </>
  );
};

export default HomePage;