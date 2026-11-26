import { useState, type ReactNode } from "react";
import {
  certificates,
  education,
  experience,
  features,
  practices,
  profile,
  projectCategories,
  projects,
  socials,
  techStack,
  type Feature,
  type Tech,
  type TimelineItem,
} from "../data/portfolio";
import {
  ArrowRightIcon,
  ArrowUpIcon,
  BriefcaseIcon,
  CodeIcon,
  DevicesIcon,
  DownloadIcon,
  ExternalIcon,
  GithubIcon,
  ShieldIcon,
  socialIcon,
} from "./Icons";
import TechLogo, { findTech } from "./TechLogo";

export function SectionHead({ label, title, intro }: { label: string; title: string; intro?: string }) {
  return (
    <div className="section-head reveal">
      <span className="section-head__label">{label}</span>
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </div>
  );
}

function FloatingBadge({ name, className }: { name: string; className: string }) {
  const tech = findTech(name);
  if (!tech) return null;
  return (
    <span className={`float-badge ${className}`} title={tech.name}>
      <TechLogo tech={tech} size={30} />
    </span>
  );
}

export function Hero() {
  return (
    <section id="home" className="hero">
      <span className="splash splash--a" aria-hidden />
      <span className="splash splash--b" aria-hidden />
      <span className="splash splash--c" aria-hidden />

      <div className="container hero__grid">
        <div className="hero__text reveal">
          <p className="hero__hello">Hello, I'm</p>
          <h1>{profile.name}</h1>
          <p className="hero__role">
            A <span className="hl hl--primary">{profile.role}</span> From <span className="hl hl--secondary">{profile.city}</span>
          </p>
          <p className="hero__tagline">{profile.tagline}</p>
          <p className="hero__current">
            <BriefcaseIcon width={16} height={16} />
            Currently <strong>{profile.current.role}</strong> at <strong>{profile.current.company}</strong>
          </p>
          <div className="hero__cta">
            <a href="#contact" className="btn btn--primary">
              Hire Me
            </a>
            <a href={profile.cv} className="btn btn--outline" download={profile.cvFileName}>
              <DownloadIcon width={17} height={17} /> Download CV
            </a>
            <div className="hero__socials">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={s.label}
                  title={s.label}
                >
                  {socialIcon(s.icon)}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="hero__visual reveal">
          <svg width="0" height="0" aria-hidden className="svg-defs">
            <defs>
              <clipPath id="blob-clip" clipPathUnits="objectBoundingBox">
                <path d="M0.5,0.02 C0.62,0,0.72,0.08,0.8,0.12 C0.9,0.17,0.99,0.27,0.98,0.42 C0.97,0.55,0.92,0.6,0.94,0.72 C0.96,0.86,0.82,0.97,0.66,0.97 C0.55,0.97,0.47,1,0.36,0.98 C0.2,0.95,0.06,0.85,0.03,0.68 C0,0.55,0.07,0.47,0.05,0.35 C0.03,0.2,0.16,0.07,0.3,0.05 C0.38,0.04,0.43,0.03,0.5,0.02 Z" />
              </clipPath>
            </defs>
          </svg>
          <div className="hero__blob-bg" aria-hidden />
          <div className="hero__photo">
            <img src={profile.photo} alt={`Portrait of ${profile.name}`} width={600} height={715} />
          </div>
          <FloatingBadge name="React" className="float-badge--1" />
          <FloatingBadge name="Java" className="float-badge--2" />
          <FloatingBadge name="TypeScript" className="float-badge--3" />
          <FloatingBadge name=".NET" className="float-badge--4" />
        </div>
      </div>
    </section>
  );
}

const featureIcons: Record<Feature["icon"], ReactNode> = {
  code: <CodeIcon width={30} height={30} />,
  devices: <DevicesIcon width={30} height={30} />,
  shield: <ShieldIcon width={30} height={30} />,
};

export function Features() {
  return (
    <section className="features">
      <div className="container features__grid">
        {features.map((f) => (
          <div key={f.title} className={`feature feature--${f.tone} reveal`}>
            <span className="feature__icon">{featureIcons[f.icon]}</span>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function CodeCard() {
  return (
    <div className="code-card">
      <div className="code-card__bar">
        <span />
        <span />
        <span />
        <em>developer.ts</em>
      </div>
      <pre>
        <code>
          <span className="t-key">const</span> <span className="t-var">developer</span> = {"{"}
          {"\n  "}name: <span className="t-str">"{profile.name}"</span>,
          {"\n  "}role: <span className="t-str">"{profile.role}"</span>,
          {"\n  "}stack: [<span className="t-str">"React"</span>, <span className="t-str">"Java"</span>, <span className="t-str">".NET"</span>],
          {"\n  "}studying: <span className="t-str">"Software Engineering"</span>,
          {"\n  "}openToWork: <span className="t-key">true</span>,
          {"\n"}{"}"};
        </code>
      </pre>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="section">
      <div className="container about">
        <div className="about__visual reveal">
          <span className="about__ring" aria-hidden />
          <CodeCard />
          {profile.stats.map((s, i) => (
            <div key={s.label} className={`stat-badge stat-badge--${i + 1}`}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
        <div className="about__text reveal">
          <span className="section-head__label">I'm a Developer</span>
          <h2>I Build Reliable Software For The Web</h2>
          {profile.about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <a href="#contact" className="btn btn--primary">
            Hire Me
          </a>
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <SectionHead
          label="Skills"
          title="My Technical Toolkit"
          intro="The languages, frameworks and tools I use to design, build, test and ship software."
        />
        <div className="stack">
          {techStack.map((group) => (
            <div key={group.title} className="stack__group reveal">
              <div className="stack__label">
                <h3>{group.title}</h3>
                <p>{group.description}</p>
              </div>
              <ul className="tiles">
                {group.items.map((tech) => (
                  <li key={tech.name} className="tile">
                    <span className="tile__logo">
                      <TechLogo tech={tech} />
                    </span>
                    <span className="tile__name">{tech.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <ul className="practices reveal">
          {practices.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<(typeof projectCategories)[number]>("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHead
          label="Portfolio"
          title="My Recent Works"
          intro="Projects from university and personal practice across frontend, backend and databases."
        />

        <div className="filters reveal" role="tablist" aria-label="Filter projects">
          {projectCategories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={filter === c}
              className={filter === c ? "active" : ""}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="projects" key={filter}>
          {shown.map((p, i) => {
            const logos = p.tech.map(findTech).filter((t): t is Tech => t !== undefined).slice(0, 3);
            return (
              <article key={p.title} className={`project project--tone${i % 3}`} style={{ animationDelay: `${i * 70}ms` }}>
                <div className="project__cover">
                  <span className="project__category">{p.category}</span>
                  <div className="project__logos">
                    {logos.map((t) => (
                      <span key={t.name} className="project__logo" title={t.name}>
                        <TechLogo tech={t} size={34} />
                      </span>
                    ))}
                  </div>
                </div>
                <div className="project__body">
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <ul className="pills">
                    {p.tech.map((t) => (
                      <li key={t} className="pill">{t}</li>
                    ))}
                  </ul>
                  <div className="project__links">
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noreferrer">
                        <GithubIcon width={16} height={16} /> Source code
                      </a>
                    )}
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer">
                        <ExternalIcon width={16} height={16} /> Live demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="center reveal">
          <a className="btn btn--outline" href="https://github.com/RanjiRai" target="_blank" rel="noreferrer">
            View all on GitHub <ArrowRightIcon width={16} height={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Timeline({ title, items }: { title: string; items: TimelineItem[] }) {
  return (
    <div className="timeline-col">
      <h3 className="timeline-col__title reveal">{title}</h3>
      <ol className="timeline">
        {items.map((it) => (
          <li key={it.title + it.org} className="timeline__item reveal">
            <span className="timeline__dot" aria-hidden />
            <div className="timeline__card">
              <span className="timeline__period">{it.period}</span>
              <h4>{it.title}</h4>
              <p className="timeline__org">{it.org}</p>
              {it.points.length > 0 && (
                <ul className="timeline__points">
                  {it.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
              {it.link && (
                <div className="timeline__links">
                  <a href={it.link.href} target="_blank" rel="noreferrer">
                    <ExternalIcon width={16} height={16} /> {it.link.label}
                  </a>
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="section section--alt">
      <div className="container">
        <SectionHead label="Resume" title="Experience & Education" />
        <div className="journey">
          <Timeline title="Work Experience" items={experience} />
          <Timeline title="Education" items={education} />
          <Timeline title="Certificates" items={certificates} />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="#home" className="nav__logo">
          <span className="nav__mark">R</span>
          <span>
            Ranjit<span className="accent">.</span>
          </span>
        </a>
        <p className="footer__meta">
          © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript & Express.
        </p>
        <div className="footer__links">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              aria-label={s.label}
              className="icon-btn"
            >
              {socialIcon(s.icon)}
            </a>
          ))}
          <a href="#home" className="icon-btn" aria-label="Back to top">
            <ArrowUpIcon width={18} height={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
