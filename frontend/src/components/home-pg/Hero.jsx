import React, { useEffect, useState, useRef } from 'react';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { heroData } from '../../data/hero';
import api from '../../../api'

const Hero = ({ hasAnimated }) => {
    const [currentTextIndex, setCurrentTextIndex] = useState(0);
    const [currentText, setCurrentText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [typingSpeed, setTypingSpeed] = useState(150);
    const [fileProcessed, setFilesProcessed] = useState(0);
    const [convertedCount, setConvertedCount] = useState(0);
    const [displayedCount, setDisplayedCount] = useState(0);
    const prevCountRef = useRef(0);
    const { roles = [] } = heroData || {};

    useEffect(() => {
        if (roles.length === 0) return;
        const currentRole = roles[currentTextIndex];
        const timeout = setTimeout(() => {
            if(!isDeleting) {
                // Typing effect
                if (currentText.length < currentRole.length) {
                    setCurrentText(currentRole.slice(0, currentText.length + 1));
                } else {
                    setIsDeleting(true);
                    setTypingSpeed(80);
                }
            } else {
                // Deleting effect
                if (currentText.length > 0) {
                    setCurrentText(currentText.slice(0, -1));
                } else {
                    // Move to next word
                    setIsDeleting(false);
                    setTypingSpeed(150);
                    setCurrentTextIndex((prev) => (prev + 1) % roles.length);
                }
            }
        }, typingSpeed);
        return () => clearTimeout(timeout);
    }, [currentText, currentTextIndex, isDeleting, typingSpeed, roles]);

    // Fetch total conversions periodically
    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await api.get("/stats");
                const total = res?.data?.total_conversions ?? 0;
                setConvertedCount(total);
            } catch (err) {
                console.error("Failed to fetch stats: ", err);
            }
        };

        fetchStats(); // first load
        const interval = setInterval(fetchStats, 10000); // update every 10s
        return () => clearInterval(interval);
    }, []);

    // Animate number transition (count-up)
    useEffect(() => {
        const start = prevCountRef.current;
        const end = convertedCount;
        const duration = 2000; // total animation time in ms
        const frameRate = 30;
        const totalFrames = Math.round(duration / (1000 / frameRate));
        let frame = 0;

        if (start === end) return;
        const counter = setInterval(() => {
            frame++;
            const progress = Math.min(frame / totalFrames, 1);
            const eased = start + (end - start) * (1 - Math.pow(1 - progress, 3)); // ease-out cubic
            setDisplayedCount(Math.floor(eased));
            if (frame >= totalFrames) {
                clearInterval(counter);
                prevCountRef.current = end;
                setDisplayedCount(end);
            }
           
        }, 1000 / frameRate);

        return () => clearInterval(counter);
    }, [convertedCount]);

    // Format large numbers 
    const formatLargeNumber = (num) => {
        if (num >= 1_000_000_000_000) return (num / 1_000_000_000_000).toFixed(2).replace(/\.00$/, "") + "T";
        if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(2).replace(/\.00$/, "") + "B";
        if (num >= 1_000_000) return (num / 1_000_000).toFixed(2).replace(/\.00$/, "") + "M";
        if (num >= 1_000) return (num / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
        return num.toLocaleString();
    
    }
    
    const scrollToReview = () => {
        document.getElementById('feature').scrollIntoView( { behavior: 'smooth' });
    };

    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-gray-50 to-gray-100 pt-20">
            { /* Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full opacity-10 blur-3xl animate-pulse"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-green-400 to-blue-600 rounded-full opacity-10 blur-3xl animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-yellow-400 to-green-600 rounded-full opacity-5 blur-3xl animate-pulse delay-500"></div>
            </div>

            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px, transparent_1px), linear-gradient(90deg, rgba(0,0,0,0.02)_1px, transparent_1px)] bg-[size:50px_50px]"></div>

            <div className="relative z-10 max-w-6xl mx-auto px-6 text-center h-full flex flex-col justify-center">
                <div className={`transition-all duration-1000 ${hasAnimated.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-0'}`} id="hero">
                    {/* Greeting */}
                    <div className="mb-4">
                        <span className="inline-block px-4 py-2 bg-black text-white rounded-full text-sm font-medium animate-fade-in">
                            {heroData.greeting}
                        </span>
                    </div>

                    {/* Product Name */}
                    <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight bg-gradient-to-r from-black via-gray-800 to-gray-600 bg-clip-text text-transparent animate-fade-in-up">
                        {heroData.name}
                    </h1>

                    {/* Typewriter Role */}
                    <div className="h-12 md:h-16 mb-6 flex items-center justify-center">
                        <h2 className="text-2xl md:text-4xl font-semibold text-gray-700">
                            Let's {''}
                            <span className="relative">
                                <span className="text-blue-600 font-bold">
                                    {currentText}
                                    <span className="animate-pulse"></span>
                                </span>
                                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-500 to-purple-600"></span>
                            </span>
                        </h2>
                    </div>

                    {/* Description */}
                    <p className="text-base md:text-lg tex-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in-up delay-200">
                        {heroData.description}
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8 animate-fade-in-up delay-300">
                        {heroData.ctaButtons.map((button, index) => (
                            <a key={index} href={button.href} className={`group relative px-5 py-2.5 rounded-lg transition-all duration-300 font-medium text-sm ${button.variant == 'primary' ? 'bg-black text-white shadow-lg hover:shadow-xl hover:bg-gray-800' : 'border-2 border-black text-black hover:bg-black hover:text-white'}`}>
                                {button.variant === 'primary' &&  (<div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg opacity-0 group-hover:opacity-100 duration-300"></div>
                            )}
                            <span className={button.variant === 'primary' ? 'relative z-10' : ''}>
                                {button.text}
                            </span>
                            </a>
                        ))}
                    </div>

                    { /* Social Links */}
                    <div className="flex justify-center space-x-6 mb-8 animate-fade-in-up delay-400">
                        {heroData.socialLinks.map((social, index) => {
                            const IconComponent = social.icon === 'Github' ? Github : social.icon === 'Linkedin' ? Linkedin : Mail;
                            return (
                                <a key={index} href={social.url} target="_blank" rel="noopener noreferrer" className="group p-3 bg-white rounded-full shadow-md hover:shadow-l transition-all duration-300 transform hover:scale-110 hover:-translate-y-1">
                                    <IconComponent className="w-6 h-6 text-gray-700 group-hover:text-black transition-colors" />
                                </a>
                            );
                        })}
                    </div>

                    {/* States */}
                    <div className="grid grid-cols-4 gap-6 max-w-2xl mx-auto mb-8 automate-fade-in-up delay-500">
                        {heroData.stats.map((stat, i) => {
                            const number = stat.label === "Converted Files" ? formatLargeNumber(displayedCount) : stat.number;
                            
                            return (
                                <div key={i} className="text-center">
                                    <div className="text-2xl font-bold text-black mb-1">
                                        {number}
                                    </div>
                                    <div className="text-xs text-gray-600">
                                        {stat.label}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    
                    {/* Scroll Indicator */}
                    <div className="animate-bounce">
                        <button onClick={scrollToReview} className="group flex flex-col items-center text-gray-600 hover:text-black transition-colors cursor-pointer">
                            <span className="text-sm mb-2">Learn more</span>
                            <ArrowDown className="w-6 h-6 group-hover:transform group-hover:translate-y-1 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Floating Element */}
            <div className="absolute top-20 left-10 w-4 h-4 bg-blue-400 rounded-full opacity-60 animate-float"></div>
            <div className="absolute top-40 right-20 w-6 h-6 bg-purple-400 rounded-full opacity-60 animate-float delay-1000"></div>
            <div className="absolute bottom-40 left-20 w-3 h-3 bg-gray-400 rounded-full opacity-60 animate-float delay-2000"></div>
            <div className="absolute bottom-20 right-10 w-5 h-5 bg-orange-400 rounded-full opacity-60 animate-float delay-3000"></div>
        </section>
    );
};

export default Hero;