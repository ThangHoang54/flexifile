import React from "react";
import { motion } from "framer-motion";
import { archiveData, mainSections } from "../data/archiveArticle";
import Timeline from "./article/archive/Timeline";
import TableOfContents from "./article/archive/TableOfContents";
import ArticleSection from "./article/archive/ArticleSection";

const ArchiveArticle = () => {
    return (
        <article className="bg-white font-serif">
            {/* Hero Section */}
            <header className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center text-center text-white">
                <img 
                    src={archiveData.heroImage} 
                    alt={`${archiveData.title} background`}
                    fetchpriority="high"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
                <div className="relative z-10 p-6 flex flex-col items-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl md:text-6xl font-bold font-sans tracking-tight mb-4 text-shadow"
                    >
                       
                        {archiveData.title}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-lg md:text-xl max-w-3xl mx-auto text-gray-200 text-shadow-sm"
                    >
                       
                        {archiveData.subtitle}
                    </motion.p>
                </div>
            </header>

            {/* Main Content Layout */}
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-12 gap-8">

                    {/* Table of Contents */}
                    <div className="col-span-12 lg:col-span-3">
                        <TableOfContents />
                    </div>

                    {/* Article Body */}
                    <main className="col-span-12 lg:col-span-9">
                        {/* Introduction and Timeline */}
                        <section className="mb-16">
                            <p className="text-xl leading-relaxed text-gray-700 mb-6">The art of compression and archiving emerged from a simple need: fitting more data into less space. From magnetic tape backups to cloud storage, the evolution of archive formats reflects our endless quest to bundle, shrink, and preserve digital information. This journey examines 10 formats that balance compression ratio, speed, and compatibility—from the universal ZIP to the maximum efficiency of XZ.</p>
                            <Timeline />
                        </section>

                        {/* Dynamic Sections */}
                        <div>
                            {mainSections.map((section) => (
                                <ArticleSection key={section.id} section={section} />
                            ))}
                        </div>

                        {/* Conclusion */}
                        <section className="mt-20 pt-10 border-t text-center">
                            <h2 className="font-sans text-3xl font-bold text-gray-900">Compressed Wisdom</h2>
                        
                            <p className="max-w-3xl mx-auto mt-4 text-lg text-gray-600">From ZIP's universal accessibility to TAR's Unix heritage, from GZIP's speed to 7Z's compression supremacy—each format represents a trade-off between size, speed, and features. Whether distributing software, backing up systems, or archiving data for the long term, these 10 formats are the digital equivalent of time capsules, preserving our files for future use while minimizing the space they occupy today.</p>
                            
                        </section>
                    </main>
                </div>
            </div>
        </article>
    );
};

export default ArchiveArticle;