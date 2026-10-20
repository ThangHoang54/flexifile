import React from "react";
import { imageData, mainSections, timelineEvents } from "../data/imageArticle";
import ArticleLayout from "./article/ArticleLayout";

const ImageArticle = () => {
  return (
    <ArticleLayout
      categoryBadge="Image Formats"
      heroData={imageData}
      introText="Every image we see online is the result of decades of innovation in compression, color science, and digital representation. From the limited 256 color palettes of the 1980s to modern high dynamic range standards, image formats have evolved to balance quality, file size, and compatibility across 23 supported formats and 14 format families."
      timelineEvents={timelineEvents}
      sections={mainSections}
      conclusionTitle="Painting the Digital Canvas"
      conclusionText="From JPEG universal compression to PNG transparent precision, and from WebP modern efficiency to RAW uncompromising quality, each format serves a vital role in our visual ecosystem. Whether optimizing for web performance, preserving professional photography, or enabling creative design workflows, these formats give us the tools to capture and share the world pixel by pixel."
    />
  );
};

export default ImageArticle;