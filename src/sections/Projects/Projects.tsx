import TextReveal from "../../components/animations/TextReveal";
import { projects } from "../../data/projects";

export default function Projects() {
  return (
    <section id="projects">
      <h2 className="mb-14 text-4xl font-medium md:text-5xl"><TextReveal text="Selected projects" /></h2>
      {projects.map((p) => (
        <article key={p.title} className="grid gap-6 border-t border-ink/10 py-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <h3 className="text-2xl font-medium md:text-3xl">{p.title}</h3>
          <div className="max-w-2xl">
            <p className="text-xl">{p.problem}</p>
            <p className="mt-4 text-ink/65">{p.approach}</p>
            <p className="mt-4 text-sm text-ink/65">{p.tech.join(", ")}</p>
            {p.url && (
              <a href={p.url} target="_blank" rel="noreferrer"
                className="mt-6 inline-block rounded bg-ink px-10 py-3 font-medium text-paper transition-colors hover:bg-accent">
                View on GitHub
              </a>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
