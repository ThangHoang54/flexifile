import React from "react";
import { archiveData, mainSections, timelineEvents } from "../data/archiveArticle";
import ArticleLayout from "./article/ArticleLayout";

const ArchiveArticle = () => {
  return (
    <ArticleLayout
      categoryBadge="Archive Formats"
      heroData={archiveData}
      introText="The art of compression and archiving emerged from a simple need: fitting more data into less space. From magnetic tape backups to cloud storage, the evolution of archive formats reflects our quest to bundle, shrink, and preserve digital information across 10 essential formats from universal ZIP to high efficiency XZ."
      timelineEvents={timelineEvents}
      sections={mainSections}
      conclusionTitle="Compressed Wisdom"
      conclusionText="From ZIP universal accessibility to TAR Unix heritage, and from GZIP speed to 7Z compression efficiency, each format balances size, speed, and features. Whether distributing software, backing up systems, or archiving files for the future, these 10 formats preserve our digital work while minimizing storage footprint."
    />
  );
};

export default ArchiveArticle;