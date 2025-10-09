import React from "react";
import { motion } from "framer-motion";
import { mediaData, mainSections } from "../../data/mediaData";
import Timeline from "./article/media/Timeline";
import TableOfContents from "./article/media/TableOfContents";
import ArticleSection from "./article/media/ArticleSection";

const MediaArticle = () => {
    return (
        <article className="bg-white font-serif">
            {/* Hero Section */}
            <header className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center text-center text-white">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-fixed"
                    style={{ backgroundImage: `url(${mediaData.heroImage})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
                <div className="relative z-10 p-6 flex flex-col items-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl md:text-6xl font-bold font-sans tracking-tight mb-4 text-shadow"
                    >
                        {mediaData.title}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-lg md:text-xl max-w-3xl mx-auto text-gray-200 text-shadow-sm"
                    >
                        {mediaData.subtitle}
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
                            
                            <p className="text-xl leading-relaxed text-gray-700 mb-12">The power of digital media lies in its ability to deliver rich, high-quality audio and video efficiently. However, balancing file size, quality, and universal playback compatibility remains a core challenge.</p>
                            <p className="text-xl leading-relaxed text-gray-700 mb-12">This guide explores the most influential media standards—the streaming king **MP4**, the audio pioneer **MP3**, and the archival heavyweight **AVI**—to understand their roles in modern digital distribution.</p>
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
                            <h2 className="font-sans text-3xl font-bold text-gray-900">The Future of Streaming and Sound</h2>
            
                            <p className="max-w-3xl mx-auto mt-4 text-lg text-gray-600">The evolution of media formats is a race for efficiency. While MP4 dominates streaming and MP3 remains the universal audio standard, codecs continue to advance, promising higher quality at even smaller file sizes.</p>
                            <p className="max-w-3xl mx-auto mt-4 text-lg text-gray-600">For any digital media project, choose the **MP4** container for its web efficiency and use **AVI** only for raw, uncompressed archival work.</p>
                        </section>
                    </main>
                </div>
            </div>
        </article>
    );
};

export default MediaArticle;