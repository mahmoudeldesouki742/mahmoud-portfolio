import TextReveal from "../../components/animations/TextReveal";
import { personal } from "../../data/personal";

export default function About() {
  return (
    <section id="about" className="grid gap-10 md:grid-cols-2">
      <h2 className="text-4xl font-medium md:text-5xl"><TextReveal text="The mind behind the systems" /></h2>
      <div className="max-w-xl space-y-5 text-lg">
        <p>{personal.summary}</p>
        <p>{personal.interest}</p>
      </div>
    </section>
  );
}
