import { motion } from "motion/react";
import TextReveal from "../../components/animations/TextReveal";
import { timeline } from "../../data/education";

export default function Experience() {
  return (
    <section id="education" className="bg-surface text-ink">
      <h2 className="mb-14 text-4xl font-medium md:text-5xl"><TextReveal text="Education and practice" /></h2>
      <ol className="border-l-2 border-ink/20">
        {timeline.map((t) => (
          <motion.li key={t.title} className="relative pb-12 pl-8"
            initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="absolute -left-[7px] top-2 h-3 w-3 rounded-full bg-accent" />
            <p className="text-sm">{t.when}</p>
            <h3 className="mt-1 text-2xl font-medium md:text-3xl">{t.title}</h3>
            <p className="mt-2 max-w-xl">{t.detail}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
