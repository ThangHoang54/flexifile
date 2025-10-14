import React from "react";
import { motion } from "framer-motion";
import { archiveData, mainSections } from "../../data/archiveArticle";
import Timeline from "./article/archive/Timeline";
import TableOfContents from "./article/archive/TableOfContents";
import ArticleSection from "./article/archive/ArticleSection";

const ArchiveArticle = () => {
    return (
        <article className="bg-white font-serif">
            {/* Hero Section */}
            <header className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center text-center text-white">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-fixed"
                    
                    style={{ backgroundImage: `url(${archiveData.heroImage})` }}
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
                            
                            <p className="text-xl leading-relaxed text-gray-700 mb-6">Archive formats are the backbone of efficient data management, enabling the simple transfer of complex folder structures and the necessary reduction of file size for storage and download.</p>
                            <p className="text-xl leading-relaxed text-gray-700 mb-12">This guide dissects the three key standards: ZIP (the universal bundle), TAR (the Unix bundler), and GZ (the separate compressor) to show how they work together to create manageable digital packages.</p>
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
                            <h2 className="font-sans text-3xl font-bold text-gray-900">The Power of Packaging Data</h2>
                        
                            <p className="max-w-3xl mx-auto mt-4 text-lg text-gray-600">The difference between a simple archive and an efficient one often comes down to understanding the distinction between bundling (TAR) and compression (GZ). While ZIP simplifies this for the desktop, the TAR + GZ combo remains the most powerful and flexible method for system administration and software distribution.</p>
                            <p className="max-w-3xl mx-auto mt-4 text-lg text-gray-600">For cross-platform simplicity, rely on ZIP. For reliable system backups and complex Linux packages, the TAR/GZ pairing is unmatched.</p>
                        </section>
                    </main>
                </div>
            </div>
        </article>
    );
};

export default ArchiveArticle;