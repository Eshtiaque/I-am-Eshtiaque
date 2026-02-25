import { motion } from "framer-motion";

const BentoCard = ({ children, className, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay, ease: "easeOut" }}
      whileHover={{ scale: 1.02 }}
      className={`rounded-3xl p-6 border border-gray-800/50 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default BentoCard;