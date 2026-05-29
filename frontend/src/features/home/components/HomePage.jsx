import React from 'react'

import Hero from './Hero';
import Partners from './Partners';
import Testimonial from './Testimonial';
import Features from './Features';

// import { useIntersectionObserver } from '../../../shared/hooks/useIntersectionObserver';

const HomePage = () => {
    // const hasAnimated = useIntersectionObserver();

    return (
        <>
        <Hero />
        <Features />
        {/* 
        <Testimonial hasAnimated={hasAnimated}/>
        <Partners hasAnimated={hasAnimated} /> 
        */}
        </>
    );
};

export default HomePage;