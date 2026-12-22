import TextReveal from "../../components/animations/TextReveal";
import { personal } from "../../data/personal";

export default function Hero() {
  return (
    <section id="home" className="grid min-h-screen items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
      <div>
        <h1 className="text-5xl font-medium leading-none md:text-7xl"><TextReveal text={personal.name} /></h1>
        <p className="mt-6 text-accent">{personal.role}</p>
        <p className="mt-4 max-w-xl font-display text-3xl">{personal.tagline}</p>
        <p className="mt-4 max-w-lg text-ink/70">{personal.intro}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#projects" className="rounded bg-accent px-12 py-3 font-medium text-paper">Explore My Work</a>
          <a href="#contact" className="rounded bg-surface px-12 py-3 font-medium">Get In Touch</a>
        </div>
      </div>
      <div aria-hidden="true" />
    </section>
  );
}
