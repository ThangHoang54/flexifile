import React, { useState } from 'react';
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from 'framer-motion';
import { featuresData, gradientMap, bgColorMap } from '../../data/features' 
import { Check, Sparkles, Zap, Shield, ArrowRight} from 'lucide-react';

const Features = () => {
    const [activeFeature, setActiveFeature] = useState(0);

    return (
        <section id="feature" className="relative py-12 bg-gradient-to-b from-white via-slate-50 to-white overflow-hidden">
            {/* Simplified Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div 
                    className="absolute top-10 right-10 w-64 h-64 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full opacity-15 blur-3xl"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div 
                    className="absolute bottom-10 left-10 w-48 h-48 bg-gradient-to-br from-orange-100 to-pink-100 rounded-full opacity-15 blur-3xl"
                    animate={{ scale: [1.2, 1, 1.2] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative justify-center">
                {/* Compact Header */}
                <motion.div 
                    className="text-center mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <motion.div
                        className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-slate-900 to-slate-700 text-white rounded-full text-xs font-semibold mb-3 shadow-lg"
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4 }}
                    >
                        <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                        <span>Powerful Features</span>
                    </motion.div>

                    <h2 className="text-3xl md:text-4xl font-bold mb-3 text-slate-900">
                        {featuresData.title}
                    </h2>
                    
                    <p className="text-sm md:text-base text-slate-600 max-w-2xl mx-auto">
                        {featuresData.subtitle}
                    </p>

                    {/* Compact Trust Indicators */}
                    <div className="flex items-center justify-center gap-4 mt-4">
                        <div className="flex items-center gap-1.5 text-xs text-slate-600">
                            <Zap className="w-4 h-4 text-yellow-500" />
                            <span className="font-medium">Lightning Fast</span>
                        </div>
                        <div className="w-px h-4 bg-slate-300"></div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-600">
                            <Shield className="w-4 h-4 text-green-500" />
                            <span className="font-medium">100% Private</span>
                        </div>
                        <div className="w-px h-4 bg-slate-300"></div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-600">
                            <Sparkles className="w-4 h-4 text-blue-500" />
                            <span className="font-medium">No Watermarks</span>
                        </div>
                    </div>
                </motion.div>

                {/* Compact Features Grid - 4 columns */}
                <div className='flex justify-center'>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
                        {featuresData.features.map((feature, index) => {
                            const IconComponent = feature.icon;
                            const gradientClass = gradientMap[feature.category];
                            const bgClass = bgColorMap[feature.category];
                            const isActive = activeFeature === index;

                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.05 }}
                                    onMouseEnter={() => setActiveFeature(index)}
                                    className="group relative"
                                >
                                    <div className={`relative h-full bg-white rounded-2xl border-2 transition-all duration-300 overflow-hidden
                                        ${isActive ? 'border-slate-900 shadow-xl scale-[1.02]' : 'border-slate-200 shadow-md hover:border-slate-300'}`}
                                    >
                                        {/* Gradient Top Bar */}
                                        <div className={`h-1.5 bg-gradient-to-r ${gradientClass}`}></div>

                                        <div className="p-4">
                                            {/* Compact Icon */}
                                            <motion.div 
                                                className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${bgClass} mb-3 relative`}
                                                whileHover={{ scale: 1.1, rotate: 5 }}
                                                transition={{ type: "spring", stiffness: 300 }}
                                            >
                                                <IconComponent 
                                                    className="w-5 h-5 relative z-10" 
                                                    style={{
                                                        stroke: index === 0 ? '#3b82f6' : 
                                                                index === 1 ? '#a855f7' : 
                                                                index === 2 ? '#f97316' : '#10b981',
                                                        strokeWidth: 2
                                                    }}
                                                />
                                            </motion.div>

                                            {/* Category */}
                                            <h3 className="text-base font-bold text-slate-900 mb-1">
                                                {feature.category}
                                            </h3>
                                            <p className="text-[10px] font-medium text-slate-500 italic mb-2">
                                                {feature.tagline}
                                            </p>

                                            {/* Compact Description */}
                                            <p className="text-xs text-slate-600 leading-relaxed mb-3 line-clamp-2">
                                                {feature.description}
                                            </p>

                                            {/* Compact Highlights - Show only 2 */}
                                            <div className="space-y-1.5 mb-3">
                                                {feature.highlight.slice(0, 2).map((item, idx) => (
                                                    <div key={idx} className="flex items-start gap-2">
                                                        <div className={`flex-shrink-0 w-3.5 h-3.5 rounded-full bg-gradient-to-br ${gradientClass} flex items-center justify-center mt-0.5`}>
                                                            <Check className="w-2 h-2 text-white" strokeWidth={3} />
                                                        </div>
                                                        <span className="text-[10px] text-slate-700 leading-relaxed line-clamp-1">
                                                            {item}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>

                                            {/* Compact CTA */}
                                            <motion.button
                                                className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-gradient-to-r ${gradientClass} text-white rounded-lg font-semibold text-[11px] shadow-md hover:shadow-lg transition-all duration-300`}
                                                whileHover={{ scale: 1.03 }}
                                                whileTap={{ scale: 0.98 }}
                                            >
                                                <span>Try Now</span>
                                                <ArrowRight className="w-3 h-3" />
                                            </motion.button>
                                        </div>

                                        {/* Hover Effect */}
                                        <div className={`absolute inset-0 bg-gradient-to-br ${gradientClass} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`}></div>
                                    </div>

                                    {/* Compact Badge */}
                                    <AnimatePresence>
                                        {isActive && (
                                            <motion.div
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.8 }}
                                                className={`absolute -top-2 -right-2 px-2 py-1 bg-gradient-to-r ${gradientClass} text-white text-[9px] font-bold rounded-full shadow-md`}
                                            >
                                                {feature.category == "Documents" ? "Popular" : "New"}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Compact Bottom CTA */}
                <motion.div 
                    className="text-center"
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <p className="text-xs text-slate-600 mb-3">
                        Need something specific? We support 67+ file formats.
                    </p>
                    <motion.button
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <Link 
                            to="/discover" 
                            className="flex items-center gap-2 text-white no-underline"
                        >
                            <span>View All Formats</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </motion.button>
                </motion.div>
            </div>

            {/* Minimal Decorative Elements */}
            <div className="absolute top-1/4 left-8 w-12 h-12 border-2 border-blue-200 rounded-full opacity-20"></div>
            <div className="absolute bottom-1/4 right-8 w-10 h-10 border-2 border-purple-200 rounded-full opacity-20"></div>
        </section>
    );
};

export default Features;