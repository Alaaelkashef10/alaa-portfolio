import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { principles, profile, projects, skillGroups } from './data';

const FILTERS = ['All', '.NET', 'Node.js', 'React', 'Python'];
const MARQUEE = [
  'ASP.NET Core', 'C#', 'PostgreSQL', 'Node.js', 'React', 'TypeScript',
  'EF Core', 'Docker', 'Azure', 'SQL Server', 'MongoDB', 'REST APIs',
];
const CHART = [38, 52, 44, 66, 58, 78, 70, 92, 84, 100];

function Heading({
  index,
  eyebrow,
  children,
}: {
  index: string;
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <div className="heading reveal">
      <p className="eyebrow">
        <span className="eyebrow-index">{index}</span>
        <span className="eyebrow-line" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2>{children}</h2>
    </div>
  );
}

export default function App() {
  const [filter, setFilter] = useState('All');
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [filter]);

  const visible =
    filter === 'All' ? projects : projects.filter((p) => p.filters.includes(filter));

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const sendMessage = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || 'Hello from your portfolio');
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="page">
      <div className="bg" aria-hidden="true">
        <div className="bg-grid" />
        <div className="bg-glow bg-glow-a" />
        <div className="bg-glow bg-glow-b" />
      </div>

      <header className="nav-wrap">
        <div className="nav">
          <a className="brand" href="#home" aria-label="Alaa Elkashef — home">
            <span className="brand-mark">AE</span>
            <span className="brand-text">
              <strong>{profile.name}</strong>
              <small>{profile.title}</small>
            </span>
          </a>
          <nav className="nav-links" aria-label="Primary">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="nav-actions">
            <span className="status">
              <span className="dot" aria-hidden="true" />
              Open to work
            </span>
            <a className="btn btn-ghost btn-sm" href="./Alaa_Elkashef_CV.pdf" target="_blank" rel="noreferrer">
              CV
            </a>
            <a className="btn btn-solid btn-sm" href="#contact">
              Let&apos;s talk
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* ---------------- HERO ---------------- */}
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="hero-eyebrow reveal in">
              <span className="dot" aria-hidden="true" />
              {profile.title} · {profile.location} · Open to work
            </p>
            <h1 className="hero-name">
              <span className="hero-line">ALAA</span>
              <span className="hero-line hero-line-outline">ELKASHEF</span>
            </h1>
            <p className="hero-tagline">
              Computer Science student building <strong>secure RESTful APIs</strong> and
              full-stack systems with <span className="accent">ASP.NET Core</span>,{' '}
              <span className="accent">Node.js</span>, and{' '}
              <span className="accent">PostgreSQL</span> — from database schema to a
              deployed product.
            </p>
            <div className="hero-buttons">
              <a className="btn btn-solid btn-lg" href="#projects">
                Explore Projects <span aria-hidden="true">↓</span>
              </a>
              <a className="btn btn-ghost btn-lg" href="./Alaa_Elkashef_CV.pdf" target="_blank" rel="noreferrer">
                Download CV
              </a>
            </div>
            <dl className="hero-stats">
              <div>
                <dt>Featured projects</dt>
                <dd>04</dd>
              </div>
              <div>
                <dt>Live deployments</dt>
                <dd>02</dd>
              </div>
              <div>
                <dt>Technologies</dt>
                <dd>21</dd>
              </div>
              <div>
                <dt>Graduating</dt>
                <dd>2027</dd>
              </div>
            </dl>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="window">
              <div className="window-bar">
                <span className="win-dot win-red" />
                <span className="win-dot win-yellow" />
                <span className="win-dot win-green" />
                <span className="window-title">cashflow — projected balance</span>
                <span className="window-live">● LIVE</span>
              </div>
              <div className="window-body">
                <div className="window-row">
                  <div>
                    <p className="mono-label">Projected balance</p>
                    <p className="window-amount">Day-by-day</p>
                  </div>
                  <span className="window-chip">.NET 10 · Azure</span>
                </div>
                <div className="chart">
                  {CHART.map((h, i) => (
                    <span
                      key={i}
                      className={i === CHART.length - 1 ? 'bar bar-last' : 'bar'}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
                <div className="window-code">
                  <p><span className="tok-k">GET</span> <span className="tok-p">/api/v1/forecast</span> <span className="tok-s">200 OK</span></p>
                  <p><span className="tok-k">POST</span> <span className="tok-p">/api/v1/entries</span> <span className="tok-s">201 Created</span></p>
                  <p><span className="tok-c">{'// negative days flagged before they happen'}</span></p>
                </div>
              </div>
            </div>
            <div className="float-card float-a">
              <span className="mono-label">Stack</span>
              <strong>ASP.NET Core · PostgreSQL</strong>
            </div>
            <div className="float-card float-b">
              <span className="check-badge" aria-hidden="true">✓</span>
              <div>
                <strong>Deployed on Azure</strong>
                <small>CashFlow Calendar · PWA</small>
              </div>
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...MARQUEE, ...MARQUEE].map((item, i) => (
              <span key={i}>
                {item} <i>✦</i>
              </span>
            ))}
          </div>
        </div>

        {/* ---------------- ABOUT ---------------- */}
        <section className="section" id="about">
          <Heading index="01" eyebrow="About">
            Backend first, <em>built to last</em>
          </Heading>

          <div className="bento">
            <article className="card bio-card reveal">
              <p className="bio-lead">
                I&apos;m a Computer Science student at <strong>Sinai University</strong>{' '}
                specializing in backend development with ASP.NET Core, Entity Framework
                Core, and Node.js.
              </p>
              <p>
                I design secure RESTful APIs with role-based authentication and
                structured relational database workflows, and I build full-stack
                products end to end — from database schema to a deployed frontend.
              </p>
              <div className="bio-meta">
                <span>Based in {profile.location}</span>
                <span>Graduating Jun 2027</span>
                <span className="bio-open">
                  <span className="dot" aria-hidden="true" /> Open to work
                </span>
              </div>
            </article>

            <article className="card edu-card reveal">
              <p className="mono-label">Education</p>
              <p className="edu-period">Sep 2023 — Expected Jun 2027</p>
              <h3>BSc Computer Science and Information Technology</h3>
              <p className="edu-org">Sinai University, Egypt</p>
              <ul className="course-list">
                <li>Data Structures &amp; Algorithms</li>
                <li>Object-Oriented Programming</li>
                <li>Relational Databases</li>
                <li>Software Engineering</li>
                <li>Web Development</li>
              </ul>
            </article>
          </div>

          <div className="principles">
            {principles.map((p, i) => (
              <article className="card principle reveal" key={p.title}>
                <span className="principle-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ---------------- PROJECTS ---------------- */}
        <section className="section" id="projects">
          <Heading index="02" eyebrow="Featured Projects">
            Selected <em>work</em>
          </Heading>

          <div className="filters reveal" role="group" aria-label="Filter projects">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className={f === filter ? 'pill pill-active' : 'pill'}
                onClick={() => setFilter(f)}
                aria-pressed={f === filter}
              >
                {f}
              </button>
            ))}
            <span className="filter-count">
              {visible.length} project{visible.length === 1 ? '' : 's'}
            </span>
          </div>

          <div className="project-grid">
            {visible.map((project) => {
              const idx = projects.indexOf(project);
              return (
                <article className="card project reveal" key={project.name}>
                  <div className={`project-visual visual-${idx}`} aria-hidden="true">
                    <span className="project-index">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="project-initials">
                      {project.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                    </span>
                    <span className="project-visual-tag">{project.tech[0]}</span>
                    {project.live && <span className="project-live">● Live</span>}
                  </div>
                  <div className="project-body">
                    <p className="mono-label">{project.category}</p>
                    <h3>
                      {project.name}
                      <span className="project-arrow" aria-hidden="true">↗</span>
                    </h3>
                    <p className="project-desc">{project.description}</p>
                    <ul className="highlights">
                      {project.highlights.map((h) => (
                        <li key={h}>
                          <span className="check" aria-hidden="true">✓</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="tags">
                      {project.tech.map((t) => (
                        <span className="tag" key={t}>{t}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      <a href={project.github} target="_blank" rel="noreferrer">
                        GitHub <span aria-hidden="true">↗</span>
                      </a>
                      {project.live && (
                        <a className="link-live" href={project.live} target="_blank" rel="noreferrer">
                          Live Site <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ---------------- SKILLS ---------------- */}
        <section className="section" id="skills">
          <Heading index="03" eyebrow="Skills & Technologies">
            Engineering <em>toolkit</em>
          </Heading>
          <div className="skill-groups">
            {skillGroups.map((group, gi) => (
              <div className="card skill-group reveal" key={group.title}>
                <div className="skill-head">
                  <span className="skill-icon" aria-hidden="true">
                    {gi === 0 ? '</>' : gi === 1 ? '{ }' : '>_'}
                  </span>
                  <div>
                    <h3>{group.title}</h3>
                    <p className="mono-label">{group.skills.length} technologies</p>
                  </div>
                </div>
                <div className="skill-tiles">
                  {group.skills.map((skill) => (
                    <span className="skill-tile" key={skill}>
                      <span className="skill-dot" aria-hidden="true" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- CONTACT ---------------- */}
        <section className="section" id="contact">
          <Heading index="04" eyebrow="Contact">
            Let&apos;s build <em>something</em>
          </Heading>
          <div className="contact-grid">
            <div className="contact-side">
              <div className="card contact-card reveal">
                <p className="mono-label">Email me at</p>
                <button type="button" className="contact-email" onClick={copyEmail} title="Copy email">
                  {profile.email}
                  <span className="copy-hint">{copied ? 'Copied ✓' : 'Copy'}</span>
                </button>
                <div className="contact-actions">
                  <a className="btn btn-solid btn-sm" href={`mailto:${profile.email}`}>
                    Open in Mail App
                  </a>
                  <a className="btn btn-ghost btn-sm" href="./Alaa_Elkashef_CV.pdf" target="_blank" rel="noreferrer">
                    Download CV
                  </a>
                </div>
              </div>
              <div className="card contact-card reveal">
                <p className="mono-label">Location &amp; status</p>
                <p className="contact-line">
                  {profile.location} <span className="sep">·</span>{' '}
                  <span className="bio-open">
                    <span className="dot" aria-hidden="true" /> Open to work
                  </span>
                </p>
                <p className="contact-sub">Backend roles, internships, and freelance APIs.</p>
              </div>
              <div className="card contact-card reveal">
                <p className="mono-label">Elsewhere</p>
                <div className="social-links">
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    GitHub <span aria-hidden="true">↗</span>
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>

            <form className="card contact-form reveal" onSubmit={sendMessage}>
              <div className="form-row">
                <label>
                  <span>Your name</span>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    autoComplete="name"
                  />
                </label>
                <label>
                  <span>Your email</span>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </label>
              </div>
              <label>
                <span>Subject</span>
                <input
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="What is this about?"
                />
              </label>
              <label>
                <span>Message</span>
                <textarea
                  required
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your message…"
                />
              </label>
              <button type="submit" className="btn btn-solid btn-lg btn-block">
                Send Message <span aria-hidden="true">→</span>
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home">
          <span className="brand-mark">AE</span>
          <span className="brand-text">
            <strong>{profile.name}</strong>
            <small>Built with React, TypeScript &amp; Vite</small>
          </span>
        </a>
        <nav className="footer-links" aria-label="Footer">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="#home">Back to top ↑</a>
        </nav>
        <p className="copyright">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
