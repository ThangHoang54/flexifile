import { motion } from "framer-motion";
import IconWrapper from "../../../../../shared/components/IconWrapper";
import ProsCons from "../../ProsCons";
import { CheckCircle2 } from "lucide-react";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

/**
 * Converts a standard YouTube URL or ID into a secure embed URL.
 * @param {string} url - The video URL or ID.
 * @returns {string|null} The secure YouTube embed URL.
 */
const getYouTubeEmbedUrl = (url) => {
  const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
  const match = url.match(regex);
  const videoId = match ? match[1] : null;

  if (videoId) {
    // Using 'embed/' for iframe embedding
    // 'autoplay=0&controls=1' ensures standard behavior
    return `https://www.youtube.com/embed/${videoId}?autoplay=0&controls=1`;
  }
  return null;
};

/**
 * Renders the correct media element (Image, External Video, or External Audio).
 * Prioritizes external video if section.video is a YouTube URL.
 */
const renderMediaFigure = (section, itemVariants) => {
  const videoUrl = section.video;
  const imageUrl = section.image;

  // 1. Check for External Video (YouTube)
  const youtubeEmbedUrl = videoUrl ? getYouTubeEmbedUrl(videoUrl) : null;

  if (youtubeEmbedUrl) {
    // Renders a responsive YouTube iframe
    return (
      <motion.div variants={itemVariants}>
        <figure className="my-10">
          {/* 16:9 Aspect Ratio Container for Responsive Video */}
          <div className="relative pt-[56.25%] w-full rounded-xl shadow-2xl border border-gray-100 overflow-hidden">
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src={youtubeEmbedUrl}
              title={`${section.title} video demonstration`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <figcaption className="text-center mt-3 text-sm text-gray-500">
            {section.alt} (via Youtube)
          </figcaption>
        </figure>
      </motion.div>
    );
  }

  // 2. Fallback to Image Display (General purpose)
  else if (imageUrl) {
    return (
      <motion.div variants={itemVariants}>
        <figure className="my-10">
          <div className="w-full rounded-xl shadow-lg border border-gray-100 overflow-hidden bg-gray-100 flex items-center justify-center">
            <img
              src={imageUrl}
              alt={section.title}
              className="w-full"
            />
          </div>
          <figcaption className="text-center mt-3 text-sm text-gray-500">
            {section.alt}
          </figcaption>
        </figure>
      </motion.div>
    );
  }

  return null; // Nothing to render
};

const ArticleSection = ({ section }) => {
  return (
    <motion.section
      id={section.id}
      className="py-16 scroll-mt-20 border-t border-gray-100"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <motion.div variants={itemVariants}>
        <IconWrapper color={section.color} accent={section.accent}>
          <section.Icon size={28} />
        </IconWrapper>
      </motion.div>

      <motion.h2 variants={itemVariants} className="font-sans text-4xl font-bold text-gray-900 mt-6">
        {section.title} <span className={section.color}>{section.subtitle}</span>
      </motion.h2>

      <motion.div variants={itemVariants} className="mt-8 space-y-5 text-lg leading-relaxed text-gray-700">
        {section.description.map((p, i) => <p key={i}>{p}</p>)}
      </motion.div>

      {/* Renders YouTube iframe or standard image */}
      {renderMediaFigure(section, itemVariants)}

      <motion.div variants={itemVariants} className="p-8 rounded-xl bg-gray-50/70 border">
        <h3 className="font-sans text-xl font-semibold text-gray-800 mb-4">Key Features</h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
          {section.features.map((feature, i) => (
            <li key={i} className="flex items-center">
              <CheckCircle2 className={`w-5 h-5 mr-3 flex-shrink-0 ${section.color}`} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div variants={itemVariants}>
        <ProsCons pros={section.pros} cons={section.cons} />
      </motion.div>
    </motion.section>
  );
};

export default ArticleSection;