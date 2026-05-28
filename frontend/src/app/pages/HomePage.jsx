import React from 'react'

import Hero from '../../components/home-pg/Hero';
import Partners from '../../components/home-pg/Partners';
import Testinominal from '../../components/home-pg/Testimonial';
import Features from '../../components/home-pg/Features';

import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';

const HomePage = () => {
  const hasAnimated = useIntersectionObserver();

  return (
    <>
      <Hero hasAnimated={hasAnimated} />
      <Features />
      {/* <Testinominal hasAnimated={hasAnimated}/>
      <Partners hasAnimated={hasAnimated} /> */}
    </>
  );
};

export default HomePage;