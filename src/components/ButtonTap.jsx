import { motion, scale } from "motion/react";

export default function ButtonTap() {
  return (
    <div className="flex flex-col items-center my-5">
      <motion.button
        className="text-2xl text-white bg-black px-3 py-2 rounded my-10 "
        whileTap={{ scale: 0.5 }}
        whileHover={{ scale: 1.4 }}
      >
        Tap me
      </motion.button>

      <motion.button
        className="text-2xl text-white bg-amber-950 px-3 py-2 rounded my-10 "
        whileTap={{ scale: 0.5 }}
        whileHover={{ scale: 1.4, transition: { yoyo: Infinity } }}
      >
        Tap me
      </motion.button>
    </div>
  );
}
