import { motion } from "motion/react";

export default function KeyFrame() {
  return (
    <motion.div
      className="bg-blue-500 rounded w-32 h-32 m-4"
      animate={{
        borderRadius: ["20%", "36", "50", "100"],
        rotate: [10, 70, 260, 0],
        scale: [1, 1, 2, 2, 1],
      }}
      transition={{ duration: 1.7 }}
    ></motion.div>
  );
}
