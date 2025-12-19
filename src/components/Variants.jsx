import { motion } from "motion/react";

export default function Variants() {
  const shapeVariants = {
    initial: {
      opacity: 0,
      y: "-200vh",
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        type: "spring",
      },
    },
  };

  return (
    <motion.div
      variants={shapeVariants}
      initial="initial"
      animate="animate"
      className="bg-green-700 w-32 h-32 rounded border m-4"
    />
  );
}
