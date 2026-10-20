import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Play, ArrowUpRight } from "lucide-react";
import IconWrapper from "../../../../shared/components/IconWrapper";
import ProsCons from "../ProsCons";

const getYouTubeVideoId = (url) => {
  if (!url) return null;
  const regex = /(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/;
  const match = url.match(regex);
  return match ? match[1] : null;
};

const LiteYouTubeEmbed = ({ videoId, title, caption }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const thumbnailUrl = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&controls=1&rel=0`;

  return (
    <figure>
      <div className="relative pt-[56.25%] w-full rounded-xl shadow-xs border border-slate-200/90 overflow-hidden bg-slate-900">
        {isPlaying ? (
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src={embedUrl}
            title={`${title} video demonstration`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label={`Play video guide for ${title}`}
            className="group absolute inset-0 w-full h-full flex flex-col items-center justify-center text-white cursor-pointer focus:outline-none"
          >
            <img
              src={thumbnailUrl}
              alt={caption || title}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:opacity-75 transition-opacity"
            />
            <div className="relative z-10 flex flex-col items-center gap-2 px-4">
              <div className="w-12 h-12 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-lg group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Play className="w-5 h-5 fill-current ml-0.5" />
              </div>
              <span className="px-2.5 py-1 rounded-full bg-slate-900/85 text-[11px] font-semibold text-white">
                Click to watch video overview
              </span>
            </div>
          </button>
        )}
      </div>
      {caption && (
        <figcaption className="text-center mt-1.5 text-xs text-slate-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

const renderMediaFigure = (section) => {
  const videoId = getYouTubeVideoId(section.video);
  const imageUrl = section.image;

  if (videoId) {
    return (
      <LiteYouTubeEmbed
        videoId={videoId}
        title={section.title}
        caption={section.alt}
      />
    );
  }

  if (imageUrl) {
    return (
      <figure>
        <div className="w-full rounded-xl border border-slate-200/90 overflow-hidden bg-slate-100 flex items-center justify-center max-h-60">
          <img
            src={imageUrl}
            alt={section.alt || section.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>
        {section.alt && (
          <figcaption className="text-center mt-1.5 text-xs text-slate-500">
            {section.alt}
          </figcaption>
        )}
      </figure>
    );
  }

  return null;
};

const SharedArticleSection = ({ section }) => {
  const SectionIcon = section.Icon;

  return (
    <section id={section.id} className="font-sans space-y-5">
      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-start sm:items-center gap-3">
          {SectionIcon && (
            <IconWrapper color={section.color} accent={section.accent}>
              <SectionIcon size={22} />
            </IconWrapper>
          )}
          <div>
            <span className={`text-xs font-semibold block mb-0.5 ${section.color}`}>
              {section.subtitle}
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {section.title}
            </h2>
          </div>
        </div>

        <Link
          to="/convert"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white text-xs font-semibold transition-colors no-underline shrink-0"
        >
          <span>Convert Format</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Main 2-column content on large screens */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-7 space-y-4">
          <div className="space-y-3 text-xs sm:text-sm leading-relaxed text-slate-600">
            {section.description.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200/80">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 mb-2.5">
              Key Characteristics
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
              {section.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 leading-snug">
                  <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${section.color}`} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="xl:col-span-5">
          {renderMediaFigure(section)}
        </div>
      </div>

      {/* Pros and Cons */}
      <ProsCons pros={section.pros} cons={section.cons} />
    </section>
  );
};

export default SharedArticleSection;
