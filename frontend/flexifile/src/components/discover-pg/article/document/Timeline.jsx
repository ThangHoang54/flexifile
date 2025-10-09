import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { timelineEvents } from "../../../../data/documentArticle";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

const Timeline = () => {
  return (
  <motion.div
    variants={containerVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
    className="relative pl-8 py-8 border-l-2 border-gray-200"
  >
    <div className="absolute -left-5 top-8">
      <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center ring-8 ring-white">
        <Clock className="text-white w-6 h-6" />
      </div>
    </div>

    {timelineEvents.map((event, index) => (
      <motion.div key={index} variants={itemVariants} className="mb-10 relative">
        <div className="absolute -left-[42px] top-1 w-4 h-4 bg-white border-2 border-indigo-500 rounded-full"></div>
        <p className="font-sans text-indigo-500 font-bold text-lg">{event.year}</p>
        <h3 className="font-sans text-xl font-semibold text-gray-800 mt-1">{event.title}</h3>
        <p className="text-gray-600 mt-1">{event.description}</p>
      </motion.div>
    ))}
  </motion.div>
);
};

export default Timeline