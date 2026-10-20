import React from "react";
import { timelineEvents } from "../../../data/documentArticle";
import SharedTimeline from "../SharedTimeline";

const Timeline = () => <SharedTimeline events={timelineEvents} />;
export default Timeline;