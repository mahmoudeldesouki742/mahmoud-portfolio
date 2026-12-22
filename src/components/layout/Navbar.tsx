import { useEffect, useState } from "react";
import { motion, useScroll } from "motion/react";
import { Briefcase, Cpu, GraduationCap, Home, Mail, Moon, Sun, User } from "lucide-react";

const links = [
  { id: "home", label: "Home", Icon: Home },
  { id: "about", label: "About", Icon: User },
  { id: "expertise", label: "Skills", Icon: Cpu },
  { id: "projects", label: "Projects", Icon: Briefcase },
  { id: "education", label: "Education", Icon: GraduationCap },
  { id: "contact", label: "Contact", Icon: Mail },
];

function savedTheme() {
  try { return localStorage.getItem("theme") ?? "dark"; } catch { return "dark"; }
}

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [theme, setTheme] = useState(savedTheme);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch { /* storage blocked */ }
  }, [theme]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    document.querySelectorAll("section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-accent" />
      <header className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 md:bottom-auto md:top-4">
        <nav className="flex items-center gap-1 rounded-full border border-ink/10 bg-surface/80 p-1.5 shadow-lg backdrop-blur-md">
          {links.map(({ id, label, Icon }) => (
            <a key={id} href={`#${id}`} aria-label={label} aria-current={active === id ? "true" : undefined}
              className={`relative rounded-full p-2.5 text-sm font-medium transition-colors md:px-4 md:py-2 ${active === id ? "text-paper" : "text-ink/70 hover:text-ink"}`}>
              {active === id && (
                <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-accent"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }} />
              )}
              <Icon size={18} className="relative md:hidden" />
              <span className="relative hidden md:inline">{label}</span>
            </a>
          ))}
          <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="ml-1 rounded-full border-l border-ink/10 p-2.5 hover:text-accent">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>
      </header>
    </>
  );
}
