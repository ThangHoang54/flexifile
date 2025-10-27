import React, { useState } from 'react';
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from 'framer-motion';
import { featuresData, gradientMap, bgColorMap } from '../../data/features';
import { Check, Sparkles, Zap, Shield, ArrowRight } from 'lucide-react';

const iconColorMap = {
    Documents: "text-blue-600",
    Images: "text-purple-600",
    "Audio & Video": "text-orange-600",
    Archives: "text-green-600",
    Data: "text-indigo-600"
};

// Animation variants
const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: "easeInOut",
            when: "beforeChildren",
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const contentVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: "easeInOut" } },
    exit: { opacity: 0, y: -30, scale: 0.98, transition: { duration: 0.3, ease: "easeInOut" } }
};

const Features = () => {
    const [activeFeature, setActiveFeature] = useState(0);

    if (!featuresData.features || featuresData.features.length === 0) {
        return <div>Error: Features data is missing.</div>;
    }

    const activeData = featuresData.features[activeFeature];
    const activeGradient = gradientMap[activeData.category];
    const activeBg = bgColorMap[activeData.category];
    const ActiveIcon = activeData.icon;

    return (
        <section id="feature" className="relative py-16 md:py-24 bg-gradient-to-b from-white via-slate-50 to-white overflow-hidden">
            {/* Background Gradient Orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
                <motion.div
                    className="absolute -top-20 -right-20 w-96 h-96 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full opacity-20 blur-3xl"
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
                    transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                    className="absolute -bottom-20 -left-20 w-80 h-80 bg-gradient-to-br from-orange-100 to-pink-100 rounded-full opacity-20 blur-3xl"
                    animate={{ scale: [1.2, 1, 1.2], rotate: [0, -90, 0] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-12 md:mb-16"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5 }}
                    variants={containerVariants}
                >
                    <motion.div
                        className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-slate-900 to-slate-700 text-white rounded-full text-sm font-semibold mb-4 shadow-lg"
                        variants={itemVariants}
                    >
                        <Sparkles className="w-4 h-4 text-yellow-300" />
                        <span>Powerful Features</span>
                    </motion.div>

                    <motion.h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900" variants={itemVariants}>
                        {featuresData.title}
                    </motion.h2>

                    <motion.p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto" variants={itemVariants}>
                        {featuresData.subtitle}
                    </motion.p>

                    {/* Trust Indicators */}
                    <motion.div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-6" variants={itemVariants}>
                        <div className="flex items-center gap-2 text-sm text-slate-700">
                            <Zap className="w-4 h-4 text-yellow-500" />
                            <span className="font-medium">Lightning Fast</span>
                        </div>
                        <div className="w-px h-5 bg-slate-300 hidden sm:block"></div>
                        <div className="flex items-center gap-2 text-sm text-slate-700">
                            <Shield className="w-4 h-4 text-green-500" />
                            <span className="font-medium">100% Private</span>
                        </div>
                        <div className="w-px h-5 bg-slate-300 hidden sm:block"></div>
                        <div className="flex items-center gap-2 text-sm text-slate-700">
                            <Sparkles className="w-4 h-4 text-blue-500" />
                            <span className="font-medium">No Watermarks</span>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Feature Selector Grid */}
                <motion.div
                    className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3 mb-10 md:mb-14"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.4 }}
                    variants={containerVariants}
                >
                    {featuresData.features.map((feature, index) => {
                        const IconComponent = feature.icon;
                        const isActive = activeFeature === index;
                        const gradient = gradientMap[feature.category];
                        const colorBg = bgColorMap[feature.category];

                        return (
                            <motion.button
                                key={index}
                                onClick={() => setActiveFeature(index)}
                                className={`
                    group relative flex flex-col items-center justify-center w-full
                    p-3 sm:p-4 rounded-2xl border transition-all duration-300 ease-out
                    ${isActive
                                        ? `bg-gradient-to-br ${gradient} text-white border-transparent shadow-lg`
                                        : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md hover:-translate-y-[2px]'
                                    }
                `}
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                variants={itemVariants}
                            >
                                <div className="flex flex-col items-center gap-2 text-center">
                                    <div
                                        className={`flex items-center justify-center w-9 h-9 rounded-lg transition 
                        ${isActive ? 'bg-white/20' : `${colorBg} group-hover:bg-opacity-60`}
                        `}
                                    >
                                        {IconComponent && (
                                            <IconComponent
                                                className={`w-5 h-5 ${isActive ? 'text-white' : iconColorMap[feature.category]
                                                    }`}
                                                strokeWidth={2.4}
                                            />
                                        )}
                                    </div>

                                    <h3
                                        className={`text-sm font-semibold transition-colors ${isActive ? 'text-white' : 'text-slate-800 group-hover:text-slate-900'
                                            }`}
                                    >
                                        {feature.category}
                                    </h3>
                                </div>

                                {/* Animated glow border */}
                                {isActive && (
                                    <motion.div
                                        layoutId="activeGlow"
                                        className="absolute inset-0 rounded-2xl ring-2 ring-white/40 shadow-[0_0_20px_rgba(0,0,0,0.1)]"
                                        transition={{ type: 'spring', stiffness: 250, damping: 20 }}
                                    />
                                )}
                            </motion.button>
                        );
                    })}
                </motion.div>


                {/* Animated Content Pane */}
                <div className="relative min-h-[360px] sm:min-h-[320px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeFeature}
                            variants={contentVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="relative w-full bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-slate-200"
                        >
                            {/* Top Gradient Border */}
                            <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${activeGradient}`}></div>

                            <div className="flex flex-col lg:flex-row">
                                {/* Left: Description */}
                                <div className={`w-full lg:w-3/5 p-6 sm:p-10 ${activeBg}`}>
                                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white shadow-md mb-4">
                                        {ActiveIcon && (
                                            <ActiveIcon
                                                className={`w-7 h-7 ${iconColorMap[activeData.category]}`}
                                                strokeWidth={2.5}
                                            />
                                        )}
                                    </div>
                                    <h3 className="text-sm font-semibold text-slate-600 italic mb-2">
                                        {activeData.tagline}
                                    </h3>
                                    <h2 className="text-3xl font-bold text-slate-900 mb-4">
                                        {activeData.category}
                                    </h2>
                                    <p className="text-base text-slate-700 leading-relaxed mb-6">
                                        {activeData.description}
                                    </p>
                                    <motion.button
                                        className={`inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r ${activeGradient} text-white rounded-xl font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-300`}
                                        whileHover={{ scale: 1.05, y: -2 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <span>Try {activeData.category} Now</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </motion.button>
                                </div>

                                {/* Right: Highlights */}
                                <div className="w-full lg:w-2/5 p-6 sm:p-10 bg-white border-l border-slate-100">
                                    <h4 className="text-lg font-bold text-slate-900 mb-5">Key Features</h4>
                                    <ul className="space-y-3">
                                        {activeData.highlight.map((item, idx) => (
                                            <motion.li
                                                key={idx}
                                                className="flex items-start gap-3"
                                                initial={{ opacity: 0, x: 10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ duration: 0.3, delay: idx * 0.1 }}
                                            >
                                                <div className={`flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br ${activeGradient} flex items-center justify-center mt-0.5 shadow-sm`}>
                                                    <Check className="w-3 h-3 text-white" strokeWidth={3} />
                                                </div>
                                                <span className="text-sm text-slate-700 leading-relaxed">{item}</span>
                                            </motion.li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Bottom CTA */}
                <motion.div
                    className="text-center mt-12 md:mt-16"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                >
                    <p className="text-sm text-slate-600 mb-4">
                        Need something specific? We support 67+ file formats.
                    </p>
                    <motion.button
                        className="inline-flex items-center gap-2.5 px-6 py-3 bg-slate-900 text-white rounded-xl text-sm font-semibold shadow-lg hover:shadow-xl hover:bg-slate-800 transition-all duration-300"
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <Link to="/discover" className="flex items-center gap-2.5 text-white no-underline">
                            <span>View All Formats</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};

export default Features;