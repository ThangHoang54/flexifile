import React from 'react'

import Hero from './Hero';
import Partners from './Partners';
import Testinonial from './Testimonial';
import Features from './Features';

// import { useIntersectionObserver } from '../../../shared/hooks/useIntersectionObserver';

const HomePage = () => {
    // const hasAnimated = useIntersectionObserver();

    return (
        <>
        <Hero />
        <Features />
        {/* 
        <Testinonial hasAnimated={hasAnimated}/>
        <Partners hasAnimated={hasAnimated} /> 
        */}
        </>
    );
};

export default HomePage;