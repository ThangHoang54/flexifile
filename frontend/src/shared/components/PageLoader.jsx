import React from "react";

/** Lightweight CSS-only loader (no JS animation library). */
const PageLoader = ({ text = "Loading...", fullscreen = false }) => (
  <div
    className={`flex flex-col items-center justify-center bg-paper text-muted ${
      fullscreen ? "fixed inset-0 z-40" : "min-h-[60vh]"
    }`}
    role="status"
  >
    <div className="w-7 h-7 rounded-full border-2 border-line border-t-ink animate-spin" />
    <p className="mt-3 text-sm font-medium text-muted">{text}</p>
  </div>
);

export default PageLoader;
