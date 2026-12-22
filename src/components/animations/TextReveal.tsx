import { motion } from "motion/react";

export default function TextReveal({ text }: { text: string }) {
  return (
    <motion.span className="block" initial="hidden" whileInView="show" viewport={{ once: true }}
      transition={{ staggerChildren: 0.08 }} aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span key={i} aria-hidden="true" className="mr-[0.22em] inline-block overflow-hidden pb-[0.12em] align-top">
          <motion.span className="inline-block" variants={{ hidden: { y: "115%" }, show: { y: 0 } }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>{word}</motion.span>
        </span>
      ))}
    </motion.span>
  );
}
