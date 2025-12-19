import { motion, spring } from "motion/react";

export default function TransitionType() {
  return (
    <div className="">
      <motion.div
        initial={{ opacity: 0, x: "-100vh" }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <h1>Learning Animation</h1>
        <p>We learn Animation. We are enjoying a lot. Motion is great.</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: "-100vh" }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", duration: 1.5 }}
      >
        <h1>Learning Animation</h1>
        <p>We learn Animation. We are enjoying a lot. Motion is great.</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: "-100vh" }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ bounce: 0.7, type: "spring", duration: 1.5 }}
      >
        <h1>Learning Animation</h1>
        <p>We learn Animation. We are enjoying a lot. Motion is great.</p>
      </motion.div>
    </div>
  );
}
