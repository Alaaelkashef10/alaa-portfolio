import { useState } from 'react';
import type { FormEvent } from 'react';
import { principles, profile, projects, skillGroups } from './data';

const FILTERS = ['All', '.NET', 'Node.js', 'React', 'Python'];

function SectionHeading({
  eyebrow,
  children,
}: {
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{children}</h2>
    </div>
  );
}

export default function App() {
  const [filter, setFilter] = useState('All');
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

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
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="page">
      <header className="nav">
        <a className="brand" href="#home">
          <span className="brand-mark">AE</span>
          <span className="brand-text">
            <strong>{profile.name}</strong>
            <small>{profile.title}</small>
          </span>
        </a>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="nav-actions">
          <span className="open-to-work">
            <span className="dot" aria-hidden="true" />
            Open to work
          </span>
          <a className="btn btn-ghost" href="./Alaa_Elkashef_CV.pdf" target="_blank" rel="noreferrer">
            CV
          </a>
          <a className="btn btn-solid" href="#contact">
            Contact
          </a>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-top">
            <div>
              <p className="eyebrow">
                {profile.title} · {profile.location}
              </p>
              <p className="hero-tagline">
                Computer Science student building secure RESTful APIs and full-stack
                systems with <span className="accent">ASP.NET Core</span>,{' '}
                <span className="accent">Node.js</span>, and{' '}
                <span className="accent">PostgreSQL</span>.
              </p>
              <div className="hero-buttons">
                <a className="btn btn-solid btn-large" href="#projects">
                  Explore Projects
                </a>
                <a
                  className="btn btn-ghost btn-large"
                  href="./Alaa_Elkashef_CV.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  Download CV
                </a>
              </div>
            </div>
            <a
              className="hero-card"
              href="https://cashflowweb4821.z1.web.core.windows.net/"
              target="_blank"
              rel="noreferrer"
            >
              <span className="badge">Live Project</span>
              <strong>CashFlow Calendar</strong>
              <span>.NET 10 · PostgreSQL · React · Azure</span>
            </a>
          </div>

          <h1 className="hero-name">
            ALAA
            <br />
            ELKASHEF
          </h1>

          <div className="hero-bottom">
            <div className="glass-card">
              <span className="mono-label">Get in touch</span>
              <button type="button" className="email-button" onClick={copyEmail}>
                {copied ? 'Copied!' : profile.email}
              </button>
            </div>
            <p className="scroll-hint" aria-hidden="true">
              Scroll to explore ↓
            </p>
          </div>
        </section>

        <section className="section" id="about">
          <SectionHeading eyebrow="About">
            Backend first, <em>built to last</em>
          </SectionHeading>
          <div className="about-card">
            <p>
              I&apos;m a Computer Science student at Sinai University specializing in
              backend development with ASP.NET Core, Entity Framework Core, and
              Node.js. I design secure RESTful APIs with role-based authentication and
              structured relational database workflows, and I build full-stack
              products end to end — from database schema to a deployed frontend.
            </p>
            <p className="about-meta">
              {profile.location} · Open to work · Expected graduation Jun 2027
            </p>
          </div>

          <div className="principles">
            {principles.map((p) => (
              <article className="principle-card" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>

          <div className="timeline">
            <p className="eyebrow">Education</p>
            <div className="timeline-item">
              <span className="timeline-period">Sep 2023 – Expected Jun 2027</span>
              <h3>BSc Computer Science and Information Technology</h3>
              <p className="timeline-org">Sinai University, Egypt</p>
              <p>
                Relevant coursework: Data Structures &amp; Algorithms, Object-Oriented
                Programming, Relational Databases, Software Engineering, Web
                Development.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <SectionHeading eyebrow="Featured Projects">
            Selected <em>work</em>
          </SectionHeading>
          <div className="filters" role="group" aria-label="Filter projects">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className={f === filter ? 'pill pill-active' : 'pill'}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="project-grid">
            {visible.map((project) => (
              <article className="project-card" key={project.name}>
                <p className="mono-label">{project.category}</p>
                <h3>
                  {project.name} <span className="accent" aria-hidden="true">↗</span>
                </h3>
                <p className="project-desc">{project.description}</p>
                <ul className="highlights">
                  {project.highlights.map((h) => (
                    <li key={h}>
                      <span className="check" aria-hidden="true">✓</span> {h}
                    </li>
                  ))}
                </ul>
                <div className="tags">
                  {project.tech.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer">
                      Live Site ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="skills">
          <SectionHeading eyebrow="Skills &amp; Technologies">
            Engineering <em>toolkit</em>
          </SectionHeading>
          <div className="skill-groups">
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.title}>
                <div className="skill-group-head">
                  <h3>{group.title}</h3>
                  <span className="mono-label">{group.skills.length} technologies</span>
                </div>
                <div className="skill-tiles">
                  {group.skills.map((skill) => (
                    <span className="skill-tile" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="contact">
          <SectionHeading eyebrow="Contact">
            Let&apos;s <em>talk</em>
          </SectionHeading>
          <div className="contact-grid">
            <div className="contact-side">
              <div className="contact-card">
                <span className="mono-label">Email</span>
                <p className="contact-email">{profile.email}</p>
                <div className="contact-actions">
                  <button type="button" className="btn btn-solid" onClick={copyEmail}>
                    {copied ? 'Copied!' : 'Copy Email'}
                  </button>
                  <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
                    Open in Mail App
                  </a>
                </div>
              </div>
              <div className="contact-card">
                <span className="mono-label">Location</span>
                <p>{profile.location} · Open to work</p>
              </div>
              <div className="contact-card">
                <span className="mono-label">Elsewhere</span>
                <p className="social-links">
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                </p>
              </div>
            </div>

            <form className="contact-form" onSubmit={sendMessage}>
              <div className="form-row">
                <label>
                  Your name
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                  />
                </label>
                <label>
                  Your email
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                  />
                </label>
              </div>
              <label>
                Subject
                <input
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="What is this about?"
                />
              </label>
              <label>
                Message
                <textarea
                  required
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your message…"
                />
              </label>
              <button type="submit" className="btn btn-solid btn-large btn-block">
                Send Message
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <strong>{profile.name}</strong>
          <p className="mono-label">Built with React, TypeScript, and Vite</p>
        </div>
        <div className="footer-links">
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href="#home">Back to top ↑</a>
        </div>
        <p className="copyright">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
