import { useEffect, useRef, useState } from "react";
import { profile, pipeline, flagship, projects, more, skills } from "./data";

const links = ["Home", "About", "Projects", "Skills", "Contact"];

function Section({ id, title, children, className = "py-16 md:py-24" }) {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (!("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(section);
      }
    }, { threshold: 0.08 });

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`section-reveal ${isVisible ? "is-visible" : ""} border-b border-line ${className}`}
    >
      <div className="mx-auto max-w-5xl px-6">
        {title && <h2 className="mb-7 text-3xl font-bold md:text-4xl">{title}</h2>}
        {children}
      </div>
    </section>
  );
}

function Tech({ items }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t} className="rounded-md border border-line bg-bg px-2.5 py-0.5 text-sm">{t}</li>
      ))}
    </ul>
  );
}

function Kind({ children }) {
  return (
    <span className="inline-block rounded-full border border-line px-2.5 py-0.5 text-sm font-semibold text-muted">
      {children}
    </span>
  );
}

function Nav({ theme, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg">
      <div className="mx-auto flex min-h-[60px] max-w-5xl flex-wrap items-center justify-between gap-4 px-6">
        <a href="#home" className="font-display text-lg font-bold">{profile.name}</a>
        <div className="flex flex-wrap items-center gap-2">
          <nav aria-label="Primary">
            <ul className="flex flex-wrap gap-1">
              {links.map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`} className="line-draw block rounded-md px-3 py-2 font-medium transition-colors duration-200 hover:bg-surface">{l}</a>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            onClick={onToggleTheme}
            className="rounded-md border border-line px-3 py-2 font-medium transition-colors duration-200 hover:bg-surface"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </button>
        </div>
      </div>
    </header>
  );
}

function Pipeline() {
  const [active, setActive] = useState(0);
  return (
    <div className="mt-16 rounded-xl border border-line bg-surface p-7">
      <h2 className="mb-1 text-lg font-bold">From push to public URL</h2>
      <p className="mb-6 text-[0.95rem] text-muted">The delivery pipeline from my end-to-end DevOps project. Select a stage.</p>
      <ol className="relative grid gap-1.5 md:grid-cols-5 md:gap-0">
        <div aria-hidden className="absolute bottom-5 left-5 top-5 w-0.5 bg-line md:hidden" />
        <div aria-hidden className="absolute left-[10%] right-[10%] top-5 hidden h-0.5 bg-line md:block" />
        {pipeline.map(([label], i) => (
          <li key={label}>
            <button
              type="button"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              className="relative z-10 flex w-full items-center gap-4 py-1.5 text-left font-semibold transition-colors duration-200 hover:text-accent md:flex-col md:gap-2.5 md:text-center"
            >
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 bg-bg transition-colors ${active === i ? "border-accent" : "border-line"}`}>
                <span className={`h-3 w-3 rounded-full transition-colors ${active === i ? "bg-accent" : "bg-line"}`} />
              </span>
              {label}
            </button>
          </li>
        ))}
      </ol>
      <p aria-live="polite" className="mt-7 min-h-[4.2em] rounded-r-lg border-l-[3px] border-accent bg-bg px-4 py-4">
        {pipeline[active][1]}
      </p>
    </div>
  );
}

function Hero() {
  const btn = "rounded-lg border-[1.5px] border-accent px-5 py-3 font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md";
  return (
    <Section id="home" className="py-16 md:py-20">
      <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1.35fr)_minmax(16rem,0.9fr)]">
        <div>
          <h1 className="max-w-[15ch] text-[clamp(2.4rem,6.4vw,4.6rem)] font-bold">{profile.headline}</h1>
          <p className="my-6 max-w-[56ch] text-xl text-muted">{profile.intro}</p>
          <div className="flex flex-wrap gap-3">
            <a href="#projects" className={`${btn} bg-accent text-on-accent`}>See projects</a>
            <a href="#contact" className={`${btn} text-accent`}>Get in touch</a>
            <a href={profile.github} rel="noopener" className={`${btn} text-accent`}>GitHub</a>
            <a href={profile.linkedin} rel="noopener" className={`${btn} text-accent`}>LinkedIn</a>
            <a href="/Binit_Maharjan_CV.pdf" download="Binit_Maharjan_CV.pdf" className={`${btn} text-accent`}>Download CV</a>
          </div>
        </div>
        <img
          src="/profile-photo.jpeg"
          alt={`Portrait of ${profile.name}`}
          className="mx-auto aspect-square w-full max-w-[22rem] rounded-full border-4 border-accent bg-surface object-cover object-[50%_25%] shadow-xl transition-transform duration-500 hover:scale-[1.03]"
        />
      </div>
      <Pipeline />
    </Section>
  );
}

function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          {profile.about.map((p) => <p key={p} className="max-w-[62ch]">{p}</p>)}
        </div>
        <ul className="border-t border-line">
          {profile.facts.map(([k, v]) => (
            <li key={k} className="border-b border-line py-3.5 text-muted">
              <strong className="block font-semibold text-ink">{k}</strong>{v}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" title="Projects">
      <article className="mb-6 rounded-xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:p-8">
        <Kind>{flagship.kind}</Kind>
        <h3 className="mb-3 mt-2 text-3xl font-bold">{flagship.title}</h3>
        {flagship.body.map((p) => <p key={p} className="mb-3 max-w-[66ch]">{p}</p>)}
        <Tech items={flagship.tech} />
        <p className="mt-3 text-[0.95rem]">
          <a href={profile.github} rel="noopener" className="line-draw text-accent">More on GitHub</a>
        </p>
      </article>
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <article key={p.title} className="border-t-2 border-ink pb-2 pt-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent">
            <Kind>{p.kind}</Kind>
            <h3 className="mb-2 mt-2 text-xl font-bold">{p.title}</h3>
            <p className="mb-3 text-muted">{p.body}</p>
            <Tech items={p.tech} />
          </article>
        ))}
      </div>
      <h3 className="mb-4 mt-14 text-2xl font-bold">More from the program</h3>
      <ul className="grid gap-x-12 md:grid-cols-2">
        {more.map(([t, d]) => (
          <li key={t} className="border-t border-line py-3 text-muted">
            <strong className="text-ink">{t}</strong> – {d}
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-x-12 md:grid-cols-2">
        {skills.map(([t, d]) => (
          <div key={t} className="border-t border-line py-4 transition-colors duration-200 hover:border-accent">
            <h3 className="mb-1.5 text-lg font-bold">{t}</h3>
            <p className="text-muted">{d}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  const rows = [
    ["Email", `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`, profile.email],
    ["GitHub", profile.github, profile.github.replace("https://", "")],
    ["LinkedIn", profile.linkedin, profile.linkedin.replace("https://www.", "").replace(/\/$/, "")],
  ];
  return (
    <Section id="contact" title="Contact">
      <p className="max-w-[56ch] text-muted">
        I'm open to DevOps roles and to conversations about my projects. Email is the quickest way to reach me.
      </p>
      <ul className="mt-6 max-w-lg border-b border-line">
        {rows.map(([label, href, text]) => (
          <li key={label} className="flex flex-wrap justify-between gap-4 border-t border-line py-3.5 transition-colors duration-200 hover:bg-surface">
            <span>{label}</span>
            <a href={href} rel="noopener" className="line-draw inline-block break-all text-accent">{text}</a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  function toggleTheme() {
    setTheme((currentTheme) => currentTheme === "dark" ? "light" : "dark");
  }

  function saveTheme(nextTheme) {
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("portfolio-theme", nextTheme);
  }

  useEffect(() => {
    saveTheme(theme);
  }, [theme]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-30 focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">
        Skip to content
      </a>
      <Nav theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        <Hero /><About /><Projects /><Skills /><Contact />
      </main>
      <footer className="mx-auto max-w-5xl px-6 py-8 text-muted">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </>
  );
}
