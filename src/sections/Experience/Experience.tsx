import { useRef, type PointerEvent } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Award, CodeXml, GraduationCap, Languages } from "lucide-react";
import TextReveal from "../../components/animations/TextReveal";
import { timeline } from "../../data/education";

const icons = [GraduationCap, CodeXml, Award, Languages];

function spotlight(e: PointerEvent<HTMLDivElement>) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
}

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const flow = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="education">
      <h2 className="mb-16 text-4xl font-medium md:text-center md:text-5xl"><TextReveal text="Education and practice" /></h2>
      <ol ref={ref} className="relative mx-auto max-w-5xl space-y-12">
        <span className="absolute bottom-0 left-6 top-0 w-px bg-ink/10 md:left-1/2" />
        <motion.span style={{ scaleY: flow }}
          className="absolute bottom-0 left-[23px] top-0 w-[3px] origin-top rounded bg-accent shadow-[0_0_18px_var(--color-accent)] md:left-[calc(50%-1px)]" />
        {timeline.map((t, i) => {
          const Icon = icons[i % icons.length];
          const left = i % 2 === 0;
          return (
            <li key={t.title} className={`relative pl-20 md:w-1/2 ${left ? "md:pl-0 md:pr-16" : "md:ml-auto md:pl-16"}`}>
              <motion.span initial={{ scale: 0, rotate: -90 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }}
                className={`absolute left-0 top-6 grid h-12 w-12 place-items-center rounded-full border-2 border-accent bg-paper text-accent shadow-[0_0_24px_-4px_var(--color-accent)] ${left ? "md:left-auto md:-right-6" : "md:-left-6"}`}>
                <Icon size={20} aria-hidden="true" />
              </motion.span>
              <motion.div initial={{ opacity: 0, x: left ? -60 : 60 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "0px 0px -15% 0px" }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
                <div onPointerMove={spotlight}
                  className="group relative overflow-hidden rounded-2xl border border-ink/10 bg-paper/75 p-7 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-accent/60">
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
                    style={{ background: "radial-gradient(260px at var(--x) var(--y), color-mix(in srgb, var(--color-accent) 18%, transparent), transparent)" }} />
                  <p className="relative inline-block rounded-full border border-accent/40 px-3 py-1 text-sm text-accent">{t.when}</p>
                  <h3 className="relative mt-4 text-2xl font-medium">{t.title}</h3>
                  <p className="relative mt-3 text-ink/70">{t.detail}</p>
                </div>
              </motion.div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
