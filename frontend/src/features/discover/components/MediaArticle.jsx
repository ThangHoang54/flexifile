import React from "react";
import { motion } from "framer-motion";
import { mediaData, mainSections } from "../data/mediaArticle";
import Timeline from "./article/media/Timeline";
import TableOfContents from "./article/media/TableOfContents";
import ArticleSection from "./article/media/ArticleSection";

const MediaArticle = () => {
    return (
        <article className="bg-white font-serif">
            {/* Hero Section */}
            <header className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center text-center text-white">
                <img
                    src={mediaData.heroImage}
                    alt={`${mediaData.title} background`}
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
                            
                            <p className="text-xl leading-relaxed text-gray-700 mb-12">Sound and motion transformed from physical media to digital streams through decades of codec innovation and compression breakthroughs. From the MP3 revolution that made music portable to the streaming standards that deliver billions of videos daily, media formats have shaped how we consume entertainment, communicate, and preserve memories. This exploration covers 20 formats—10 audio and 10 video—that power everything from podcasts to cinema.</p>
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
                            <h2 className="font-sans text-3xl font-bold text-gray-900">The Symphony of Bytes</h2>
            
                            <p className="max-w-3xl mx-auto mt-4 text-lg text-gray-600">From MP3's portable revolution to FLAC's lossless fidelity, from MP4's streaming dominance to MKV's feature-rich flexibility—each format represents a careful balance between quality, size, and compatibility. Whether preserving audiophile-grade music, streaming video to billions, or archiving professional footage, these 20 formats are the invisible infrastructure that brings sound and motion to life in the digital age.</p>
                           
                        </section>
                    </main>
                </div>
            </div>
        </article>
    );
};

export default MediaArticle;