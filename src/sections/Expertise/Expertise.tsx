import { useRef, type PointerEvent } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import TextReveal from "../../components/animations/TextReveal";
import { skills } from "../../data/skills";
import { skillIcons } from "../../data/skillIcons";

// a soft light that follows the pointer inside each layer
function spotlight(e: PointerEvent<HTMLDivElement>) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
}

export default function Expertise() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const flow = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="expertise">
      <h2 className="mb-16 text-4xl font-medium md:text-5xl"><TextReveal text="Technical expertise" /></h2>
      <div ref={ref} className="relative max-w-4xl space-y-8 pl-10 md:pl-16">
        <span className="absolute bottom-0 left-[9px] top-0 w-px bg-ink/10" />
        <motion.span style={{ scaleY: flow }}
          className="absolute bottom-0 left-2 top-0 w-[3px] origin-top rounded bg-accent shadow-[0_0_18px_var(--color-accent)]" />
        {Object.entries(skills).map(([group, items], g) => (
          <motion.div key={group} className="relative"
            initial="off" whileInView="on" viewport={{ once: true, margin: "0px 0px -20% 0px" }}
            variants={{ off: { opacity: 0.2, x: 40 }, on: { opacity: 1, x: 0, transition: { duration: 0.6, staggerChildren: 0.06 } } }}>
            {/* neuron on the spine, and its connection to the layer */}
            <motion.span variants={{ off: { scale: 0.4 }, on: { scale: 1 } }}
              className="absolute -left-10 top-8 h-5 w-5 rounded-full border-2 border-accent bg-paper md:-left-16">
              <span className="absolute inset-1 animate-pulse rounded-full bg-accent" />
            </motion.span>
            <motion.span variants={{ off: { scaleX: 0 }, on: { scaleX: 1 } }}
              className="absolute -left-5 top-[42px] h-px w-5 origin-left bg-accent md:-left-11 md:w-11" />
            <div onPointerMove={spotlight}
              className="group relative overflow-hidden rounded-2xl border border-ink/10 bg-paper/75 p-6 backdrop-blur-md transition-colors hover:border-accent/60 md:p-8">
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
                style={{ background: "radial-gradient(260px at var(--x) var(--y), color-mix(in srgb, var(--color-accent) 18%, transparent), transparent)" }} />
              <p className="relative text-sm text-accent">Layer {g + 1}</p>
              <h3 className="relative mb-5 mt-1 text-2xl font-medium">{group}</h3>
              <ul className="relative flex flex-wrap gap-3">
                {items.map((item) => {
                  const Icon = skillIcons[item];
                  return (
                  <motion.li key={item} variants={{ off: { opacity: 0, scale: 0.6 }, on: { opacity: 1, scale: 1 } }}
                    whileHover={{ y: -4, scale: 1.06 }}
                    className="flex items-center gap-2 rounded-full border border-ink/15 bg-surface px-4 py-2 hover:border-accent hover:shadow-[0_0_20px_-4px_var(--color-accent)]">
                    {Icon && <Icon size={16} className="shrink-0 text-accent" aria-hidden="true" />}
                    {item}
                  </motion.li>
                );
                })}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}