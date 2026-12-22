import TextReveal from "../../components/animations/TextReveal";
import { Github, Linkedin, Mail } from "lucide-react";
import { personal } from "../../data/personal";

const links = [
  { label: "Email", href: `mailto:${personal.email}`, Icon: Mail },
  { label: "GitHub", href: personal.github, Icon: Github },
  { label: "LinkedIn", href: personal.linkedin, Icon: Linkedin },
];

export default function Contact() {
  return (
    <section id="contact" className="min-h-screen">
      <h2 className="max-w-4xl text-4xl font-medium leading-none md:text-7xl"><TextReveal text="Let's build something intelligent." /></h2>
      <ul className="mt-14 flex flex-wrap gap-8 text-xl">
        {links.map(({ label, href, Icon }) => (
          <li key={label}>
            <a href={href} className="flex items-center gap-2 hover:underline"><Icon size={22} />{label}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
