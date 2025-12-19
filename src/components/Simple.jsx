import { motion } from "motion/react";

export default function Simple() {
  return (
    <motion.div
      className="bg-red-500 rounded-full w-32 h-32 border border-white"
      initial={{ opacity: 1, scale: 0.5 }}
      transition={{ duration: 1 }}
      animate={{ opacity: 1, scale: 1 }}
    ></motion.div>
  );
}
