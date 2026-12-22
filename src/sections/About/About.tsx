
import TextReveal from "../../components/animations/TextReveal";
import { personal } from "../../data/personal";

export default function About() {
  return (
    <section
      id="about"
      className="grid items-center gap-12 py-20 md:grid-cols-2 md:gap-16"
    >
      {/* Profile Image */}
      <div className="relative mx-auto w-full max-w-md">
        {/* Decorative background */}
        <div className="absolute -left-4 -top-4 h-full w-full rounded-2xl border border-white/10" />

        {/* Image container */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-900">
          <img
            src="/images/me.jpg"
            alt="Mahmoud El Desouki"
            className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
          />

          {/* Bottom gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </div>

        {/* Image caption */}
        <div className="absolute -bottom-5 -right-3 rounded-xl border border-white/10 bg-neutral-950 px-5 py-3 shadow-xl">
          <p className="text-sm font-medium text-white">
            Mahmoud El Desouki
          </p>
          <p className="mt-1 text-xs text-neutral-400">
            AI & Software Engineering
          </p>
        </div>
      </div>

      {/* About Content */}
      <div className="flex flex-col justify-center gap-7">
        <div>
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-neutral-500">
            About Me
          </p>

          <h2 className="text-4xl font-medium leading-tight tracking-tight md:text-5xl">
            <TextReveal text="The mind behind the systems" />
          </h2>
        </div>

        <div className="max-w-xl space-y-5 text-base leading-8 text-neutral-400 md:text-lg">
          <p>{personal.summary}</p>
          <p>{personal.interest}</p>
        </div>

        <div className="h-px w-full bg-white/10" />

        <p className="text-sm tracking-wide text-neutral-500">
          Building intelligent systems. Solving real-world problems.
        </p>
      </div>
    </section>
  );
}
