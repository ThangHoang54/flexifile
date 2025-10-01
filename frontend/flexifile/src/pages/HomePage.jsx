import React from 'react'

import Hero from '../components/home-pg/Hero';
import Partners from '../components/home-pg/Partners';
import Testinominal from '../components/home-pg/Testimonial';

import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const HomePage = () => {
  const hasAnimated = useIntersectionObserver();

  return (
    <>
      <Hero hasAnimated={hasAnimated} />
      <Partners hasAnimated={hasAnimated} />
      <Testinominal hasAnimated={hasAnimated}/>
    </>
  );
};

export default HomePage;