import { motion } from "motion/react";

export default function TextMotion() {
  const message = "hi i am Khandaker Sajjad Hossen";
  const wordArray = message.split(" ");

  return (
    <div className="text-2xl m-4 text-center">
      {wordArray.map((word, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: index / 20 }}
        >
          {" "}
          {word}{" "}
        </motion.span>
      ))}
    </div>
  );
}
