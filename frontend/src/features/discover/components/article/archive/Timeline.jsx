import React from "react";
import { timelineEvents } from "../../../data/archiveArticle";
import SharedTimeline from "../SharedTimeline";

const Timeline = () => <SharedTimeline events={timelineEvents} />;
export default Timeline;