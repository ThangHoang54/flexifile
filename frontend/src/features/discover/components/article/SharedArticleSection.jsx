import React, { useState } from "react";
import { Check, Play, ArrowUpRight } from "lucide-react";
import IconWrapper from "../../../../shared/components/IconWrapper";
import ProsCons from "../ProsCons";
import Button from "../../../../shared/components/Button";

const getYouTubeVideoId = (url) => {
    if (!url) return null;
    const regex =
        /(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/;
    const match = url.match(regex);
    return match ? match[1] : null;
};

const LiteYouTubeEmbed = ({ videoId, title, caption }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const thumbnailUrl = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
    const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&controls=1&rel=0`;

    return (
        <figure>
            <div className="relative pt-[56.25%] w-full rounded-lg border border-line overflow-hidden bg-ink">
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
                        className="group absolute inset-0 w-full h-full flex flex-col items-center justify-center text-white cursor-pointer"
                    >
                        <img
                            src={thumbnailUrl}
                            alt={caption || title}
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-70 transition-opacity"
                        />
                        <div className="relative z-10 flex flex-col items-center gap-2 px-4">
                            <div className="w-12 h-12 rounded-full bg-surface text-ink flex items-center justify-center shadow-md group-hover:bg-accent group-hover:text-white transition-colors">
                                <Play className="w-5 h-5 fill-current ml-0.5" />
                            </div>
                            <span className="px-3 py-1 rounded-md bg-ink/90 text-xs font-semibold text-white">
                                Watch video overview
                            </span>
                        </div>
                    </button>
                )}
            </div>
            {caption && (
                <figcaption className="text-center mt-2 text-xs text-subtle">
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
                <div className="w-full rounded-lg border border-line overflow-hidden bg-surface-subtle flex items-center justify-center max-h-60">
                    <img
                        src={imageUrl}
                        alt={section.alt || section.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                    />
                </div>
                {section.alt && (
                    <figcaption className="text-center mt-2 text-xs text-subtle">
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
        <section id={section.id} className="space-y-6">
            {/* Header Row */}
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-line">
                <div className="flex items-start sm:items-center gap-3">
                    {SectionIcon && (
                        <IconWrapper>
                            <SectionIcon size={20} />
                        </IconWrapper>
                    )}
                    <div>
                        <h2 className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight">
                            {section.title}
                        </h2>
                        <p className="font-mono text-xs font-medium text-subtle mt-0.5">
                            {section.subtitle}
                        </p>
                    </div>
                </div>

                <Button
                    to={section.id ? `/convert?from=${encodeURIComponent(section.id.toLowerCase())}` : "/convert"}
                    variant="primary"
                    size="sm"
                    className="shrink-0"
                >
                    <span>Convert {section.id ? `.${section.id.toUpperCase()}` : "Format"}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                </Button>
            </div>

            {/* Main 2-column content */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                <div className="xl:col-span-7 space-y-5">
                    <div className="space-y-3 text-sm leading-relaxed text-muted text-pretty">
                        {section.description.map((p, i) => (
                            <p key={i}>{p}</p>
                        ))}
                    </div>

                    {/* Key Characteristics (Hairline section, zero nested card) */}
                    <div className="pt-5 border-t border-line">
                        <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink mb-3">
                            Key Characteristics
                        </h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
                            {section.features.map((feature, i) => (
                                <li
                                    key={i}
                                    className="flex items-start gap-2 text-sm text-muted leading-snug"
                                >
                                    <Check className="w-4 h-4 mt-0.5 shrink-0 text-accent" strokeWidth={2.5} />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="xl:col-span-5">{renderMediaFigure(section)}</div>
            </div>

            {/* Pros and Cons */}
            <ProsCons pros={section.pros} cons={section.cons} />
        </section>
    );
};

export default SharedArticleSection;
