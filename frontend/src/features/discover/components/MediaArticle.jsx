import React from "react";
import { mediaData, mainSections, timelineEvents } from "../data/mediaArticle";
import ArticleLayout from "./article/ArticleLayout";

const MediaArticle = () => {
  return (
    <ArticleLayout
      categoryBadge="Audio & Video Formats"
      heroData={mediaData}
      introText="Sound and motion transformed from physical media to digital streams through decades of codec innovation and compression breakthroughs. From the MP3 revolution that made music portable to the streaming standards that deliver billions of videos daily, this guide explores 19 audio and video formats that power everything from podcasts to cinema."
      timelineEvents={timelineEvents}
      sections={mainSections}
      conclusionTitle="The Symphony of Bytes"
      conclusionText="From MP3 portable convenience to FLAC lossless fidelity, and from MP4 streaming dominance to MKV flexible containers, each format represents a careful balance between quality, size, and compatibility. Whether preserving studio music, streaming video globally, or archiving professional footage, these 19 formats bring sound and motion to life."
    />
  );
};

export default MediaArticle;