import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { featuresData, gradientMap, bgColorMap } from '../../data/features' 
import { Check, Sparkles, Zap, Shield, ArrowRight} from 'lucide-react';

const Features = () => {
    const [activeFeature, setActiveFeature] = useState(0);

    return (
        <section id="feature" className="relative py-24 bg-gradient-to-b from-white via-slate-50 to-white overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div 
                    className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full opacity-20 blur-3xl"
                    animate={{
                        scale: [1, 1.3, 1],
                        x: [0, 50, 0],
                        y: [0, -30, 0]
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div 
                    className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-br from-orange-100 to-pink-100 rounded-full opacity-20 blur-3xl"
                    animate={{
                        scale: [1.2, 1, 1.2],
                        x: [0, -40, 0],
                        y: [0, 40, 0]
                    }}
                    transition={{
                        duration: 18,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                {/* Header */}
                <motion.div 
                    className="text-center mb-20"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <motion.div
                        className="inline-flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-slate-900 to-slate-700 text-white rounded-full text-sm font-semibold mb-6 shadow-xl"
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <Sparkles className="w-4 h-4 text-yellow-300" />
                        <span>Powerful Features</span>
                    </motion.div>

                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-slate-900">
                        {featuresData.title}
                    </h2>
                    
                    <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                        {featuresData.subtitle}
                    </p>

                    {/* Trust Indicators */}
                    <div className="flex items-center justify-center gap-8 mt-10">
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                            <Zap className="w-5 h-5 text-yellow-500" />
                            <span className="font-medium">Lightning Fast</span>
                        </div>
                        <div className="w-px h-6 bg-slate-300"></div>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                            <Shield className="w-5 h-5 text-green-500" />
                            <span className="font-medium">100% Private</span>
                        </div>
                        <div className="w-px h-6 bg-slate-300"></div>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                            <Sparkles className="w-5 h-5 text-blue-500" />
                            <span className="font-medium">No Watermarks</span>
                        </div>
                    </div>
                </motion.div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                    {featuresData.features.map((feature, index) => {
                        const IconComponent = feature.icon;
                        const gradientClass = gradientMap[feature.category];
                        const bgClass = bgColorMap[feature.category];
                        const isActive = activeFeature === index;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                onMouseEnter={() => setActiveFeature(index)}
                                className="group relative"
                            >
                                <div className={`relative h-full bg-white rounded-3xl border-2 transition-all duration-300 overflow-hidden
                                    ${isActive ? 'border-slate-900 shadow-2xl scale-[1.02]' : 'border-slate-200 shadow-lg hover:border-slate-300'}`}
                                >
                                    {/* Gradient Top Bar */}
                                    <div className={`h-2 bg-gradient-to-r ${gradientClass}`}></div>

                                    <div className="p-8">
                                        {/* Icon */}
                                        <motion.div 
                                            className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${bgClass} mb-6 relative`}
                                            whileHover={{ scale: 1.1, rotate: 5 }}
                                            transition={{ type: "spring", stiffness: 300 }}
                                        >
                                            {/* Solid colored icon */}
                                            <IconComponent 
                                                className="w-8 h-8 relative z-10" 
                                                style={{
                                                    stroke: index === 0 ? '#3b82f6' : 
                                                            index === 1 ? '#a855f7' : 
                                                            index === 2 ? '#f97316' : '#10b981',
                                                    strokeWidth: 2
                                                }}
                                            />
                                            
                                            {/* Animated Ring */}
                                            <motion.div 
                                                className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${gradientClass} opacity-0 group-hover:opacity-20`}
                                                animate={{
                                                    scale: [1, 1.2, 1],
                                                }}
                                                transition={{
                                                    duration: 2,
                                                    repeat: Infinity,
                                                }}
                                            />
                                        </motion.div>

                                        {/* Category & Tagline */}
                                        <div className="mb-4">
                                            <h3 className="text-2xl font-bold text-slate-900 mb-2">
                                                {feature.category}
                                            </h3>
                                            <p className="text-sm font-medium text-slate-500 italic">
                                                {feature.tagline}
                                            </p>
                                        </div>

                                        {/* Description */}
                                        <p className="text-slate-600 leading-relaxed mb-6">
                                            {feature.description}
                                        </p>

                                        {/* Highlights */}
                                        <div className="space-y-3 mb-6">
                                            {feature.highlight.map((item, idx) => (
                                                <motion.div
                                                    key={idx}
                                                    initial={{ opacity: 0, x: -20 }}
                                                    whileInView={{ opacity: 1, x: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{ delay: index * 0.1 + idx * 0.1 }}
                                                    className="flex items-start gap-3"
                                                >
                                                    <div className={`flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br ${gradientClass} flex items-center justify-center mt-0.5`}>
                                                        <Check className="w-3 h-3 text-white" strokeWidth={3} />
                                                    </div>
                                                    <span className="text-sm text-slate-700 leading-relaxed">
                                                        {item}
                                                    </span>
                                                </motion.div>
                                            ))}
                                        </div>

                                        {/* CTA */}
                                        <motion.button
                                            className={`group/btn inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r ${gradientClass} text-white rounded-xl font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-300`}
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            <span>Try {feature.category}</span>
                                            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                        </motion.button>
                                    </div>

                                    {/* Hover Effect Overlay */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${gradientClass} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`}></div>
                                </div>

                                {/* Floating Badge */}
                                <AnimatePresence>
                                    {isActive && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.8, y: 10 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.8, y: 10 }}
                                            className={`absolute -top-3 -right-3 px-4 py-2 bg-gradient-to-r ${gradientClass} text-white text-xs font-bold rounded-full shadow-lg`}
                                        >
                                           {feature.category == "Documents" ? "Most Popular" : "Useful"}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Bottom CTA */}
                <motion.div 
                    className="text-center mt-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <p className="text-slate-600 mb-6">
                        Need something specific? We support 25+ file formats.
                    </p>
                    <motion.button
                        className="inline-flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <span>View All Formats</span>
                        <ArrowRight className="w-5 h-5" />
                    </motion.button>
                </motion.div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-1/4 left-10 w-20 h-20 border-4 border-blue-200 rounded-full opacity-30"></div>
            <div className="absolute bottom-1/4 right-10 w-16 h-16 border-4 border-purple-200 rounded-full opacity-30"></div>

            {/* Floating Element */}
            <div className="absolute top-20 left-10 w-4 h-4 bg-blue-400 rounded-full opacity-60 animate-float"></div>
            <div className="absolute top-40 right-20 w-6 h-6 bg-purple-400 rounded-full opacity-60 animate-float delay-1000"></div>
            <div className="absolute bottom-40 left-20 w-3 h-3 bg-gray-400 rounded-full opacity-60 animate-float delay-2000"></div>
            <div className="absolute bottom-20 right-10 w-5 h-5 bg-orange-400 rounded-full opacity-60 animate-float delay-3000"></div>
            <div className="absolute top-20 left-10 w-40 h-40 bg-blue-400 rounded-full opacity-40 blur-2xl animate-float"></div>
            <div className="absolute top-40 right-20 w-32 h-32 bg-purple-400 rounded-full opacity-40 blur-2xl animate-float delay-1000"></div>
            <div className="absolute bottom-40 left-32 w-36 h-36 bg-gray-400 rounded-full opacity-40 blur-2xl animate-float delay-2000"></div>
            <div className="absolute bottom-20 right-16 w-28 h-28 bg-orange-400 rounded-full opacity-40 blur-2xl animate-float delay-3000"></div>
            <div className="absolute top-1/4 left-1/2 w-44 h-44 bg-yellow-400 rounded-full opacity-40 blur-3xl animate-float delay-1500"></div>
            <div className="absolute top-32 right-1/3 w-24 h-24 bg-red-300 rounded-full opacity-50 blur-2xl animate-float delay-2500"></div>
        </section>
    );
};

export default Features;