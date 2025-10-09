import { motion } from "framer-motion";
import IconWrapper from "../../../ui/IconWrapper";
import ProsCons from "../../../ui/ProsCons";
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
 * Renders the correct media element based on available properties.
 * It checks for 'video' first, then falls back to 'image'.
 */
const renderMediaFigure = (section, itemVariants) => {
  const mediaSrc = section.video || section.image;
  if (!mediaSrc) return null; // Return nothing if no media path is provided

  // Determine if it's an image or a video/audio based on property presence or extension
  const isVideo = !!section.video;
  const isAudio = isVideo && mediaSrc.toLowerCase().endsWith('.mp3');

  let mediaElement;
  
  if (isAudio) {
    // Render Audio Player (e.g., for MP3)
    mediaElement = (
      <audio controls className="w-full h-12">
        <source src={mediaSrc} type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
    );
  } else if (isVideo) {
    // Render Video Player (e.g., for MP4, AVI)
    mediaElement = (
      <video
        src={mediaSrc}
        alt={section.title}
        controls // Crucial for user interaction
        poster={section.image} // Use image as a poster if available
        className="w-full"
      >
        {/* Assumes MP4 type for general video */}
        <source src={mediaSrc} type="video/mp4" /> 
        Your browser does not support the video tag.
      </video>
    );
  } else {
    // Render Image (for Documents, Images, Archives)
    mediaElement = (
      <img
        src={mediaSrc}
        alt={section.title}
        className="w-full rounded-xl shadow-lg border border-gray-100"
      />
    );
  }

  return (
    <motion.div variants={itemVariants}>
      <figure className="my-10">
        <div className="w-full rounded-xl shadow-lg border border-gray-100 overflow-hidden bg-gray-900 flex items-center justify-center">
          {mediaElement}
        </div>
        <figcaption className="text-center mt-3 text-sm text-gray-500">
            {section.alt} 
        </figcaption>
      </figure>
    </motion.div>
  );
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

      {renderMediaFigure(section, itemVariants)} 

      <motion.div variants={itemVariants} className="p-8 rounded-xl bg-gray-50/70 border">
        <h3 className="font-sans text-xl font-semibold text-gray-800 mb-4">Key Features</h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
          {section.features.map((feature, i) => (
            <li key={i} className="flex items-center">
              <CheckCircle2 className={`w-5 h-5 mr-3 flex-shrink-0 ${section.color}`}/>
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