import TextReveal from "../../components/animations/TextReveal";
import { skills } from "../../data/skills";

export default function Expertise() {
  return (
    <section id="expertise" className="bg-surface">
      <h2 className="mb-14 text-4xl font-medium md:text-5xl"><TextReveal text="Technical expertise" /></h2>
      <dl className="grid gap-px overflow-hidden rounded-lg bg-ink/10 md:grid-cols-2 xl:grid-cols-3">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group} className="bg-paper/80 p-8 backdrop-blur-sm transition-colors hover:bg-surface">
            <dt className="mb-5 text-lg font-semibold">{group}</dt>
            <dd>
              <ul className="space-y-2 text-ink/65">
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
