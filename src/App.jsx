import { useEffect, useState } from "react";
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronUp,
  Cloud,
  Code2,
  Database,
  ExternalLink,
  FileDown,
  FolderKanban,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Network,
  Server,
  Sparkles,
  Terminal,
  Sun,
  X,
} from "lucide-react";
import { achievements, certifications, projects, skills } from "./data";

const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Education", "education"],
  ["Certifications", "certifications"],
  ["Achievements", "achievements"],
  ["Contact", "contact"],
];

const skillIcons = {
  code: Code2,
  server: Server,
  database: Database,
  terminal: Terminal,
  cloud: Cloud,
  network: Network,
};

function Brand({ compact = false }) {
  return (
    <a className="brand" href="#home" aria-label="Aishwarya Singadi — home">
      <span className="brand-mark">AS</span>
      {!compact && <span className="brand-name">Aishwarya</span>}
    </a>
  );
}

function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === "dark";

  return (
    <button
      className="icon-button theme-toggle"
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      {isDark ? <Sun size={19} /> : <Moon size={19} />}
    </button>
  );
}

function ProfileNavLinks() {
  return (
    <div className="profile-nav-links">
      <a
        href={`${import.meta.env.BASE_URL}assets/AISHWARYA-SINGADI-RESUME.docx`}
        download
        aria-label="Download Aishwarya Singadi's resume"
        title="Download Resume"
      >
        <FileDown size={17} />
        <span>Resume</span>
      </a>
      <a
        href="https://www.linkedin.com/in/aishwarya-singadi"
        target="_blank"
        rel="noreferrer"
        aria-label="Aishwarya Singadi on LinkedIn"
        title="LinkedIn"
      >
        <Linkedin size={17} />
        <span>LinkedIn</span>
      </a>
      <a
        href="https://github.com/singadiaishwarya257-droid"
        target="_blank"
        rel="noreferrer"
        aria-label="Aishwarya Singadi on GitHub"
        title="GitHub"
      >
        <Github size={17} />
        <span>GitHub</span>
      </a>
    </div>
  );
}

function SectionHeading({ label, title, copy, id }) {
  return (
    <div className="section-heading">
      <span className="section-label">{label}</span>
      <h2 id={id}>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function SkillCard({ skill }) {
  const Icon = skillIcons[skill.icon];

  return (
    <article className="skill-card">
      <div className="skill-card-title">
        <span><Icon size={21} /></span>
        <h3>{skill.title}</h3>
      </div>
      <div className="skill-list">
        {skill.items.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </article>
  );
}

function ProjectCard({ project, index }) {
  const primaryTechnology = project.technologies[0];

  return (
    <article className={`project-card project-card-${(index % 3) + 1}`}>
      <div className={`project-preview preview-${(index % 3) + 1}`}>
        <span className="preview-label">PROJECT / 0{index + 1}</span>
        <span className="preview-primary">{primaryTechnology}</span>
        <div className="preview-window">
          <span />
          <span />
          <span />
          <div className="preview-content">
            <div className="preview-line wide" />
            <div className="preview-line" />
            <div className="preview-grid">
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      </div>
      <div className="project-body">
        <div className="project-title-row">
          <h3>{project.name}</h3>
          <span className="project-index">0{index + 1}</span>
        </div>
        <p>{project.description}</p>
        <div className="project-tech">
          {project.technologies.slice(0, 8).map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
        <div className="project-actions">
          <a href={project.github} target="_blank" rel="noreferrer">
            <Github size={17} />
            GitHub Repository
            <ExternalLink size={14} />
          </a>
          <span className="demo-unavailable">Demo unavailable</span>
        </div>
      </div>
    </article>
  );
}

function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);

  const validate = (name, value) => {
    if (!value.trim()) return "This field is required.";
    if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return "Enter a valid email address.";
    }
    if (name === "message" && value.trim().length < 10) {
      return "Please enter at least 10 characters.";
    }
    return "";
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setFeedback(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    Object.entries(values).forEach(([name, value]) => {
      const error = validate(name, value);
      if (error) nextErrors[name] = error;
    });

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      setFeedback({ type: "error", message: "Please correct the highlighted fields." });
      return;
    }

    setErrors({});
    const mailto = `mailto:singadiaishwarya257@gmail.com?subject=${encodeURIComponent(
      values.subject,
    )}&body=${encodeURIComponent(
      `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`,
    )}`;

    setFeedback({
      type: "success",
      message: "Your details are valid. Opening your email app...",
    });
    window.location.href = mailto;
  };

  const fields = [
    ["name", "Name", "text", "Your name"],
    ["email", "Email", "email", "you@example.com"],
    ["subject", "Subject", "text", "Project or opportunity"],
  ];

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        {fields.map(([name, label, type, placeholder]) => (
          <div className="form-field" key={name}>
            <label htmlFor={name}>{label}</label>
            <input
              id={name}
              name={name}
              type={type}
              value={values[name]}
              placeholder={placeholder}
              onChange={handleChange}
              onBlur={(event) => {
                const error = validate(name, event.target.value);
                setErrors((current) => ({ ...current, [name]: error }));
              }}
              aria-invalid={Boolean(errors[name])}
            />
            {errors[name] && <span className="field-error">{errors[name]}</span>}
          </div>
        ))}
      </div>
      <div className="form-field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          value={values.message}
          placeholder="Tell me about the opportunity..."
          onChange={handleChange}
          onBlur={(event) => {
            const error = validate("message", event.target.value);
            setErrors((current) => ({ ...current, message: error }));
          }}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && <span className="field-error">{errors.message}</span>}
      </div>
      {feedback && (
        <div className={`form-feedback ${feedback.type}`} role="status">
          {feedback.type === "success" ? <CheckCircle2 size={18} /> : <Sparkles size={18} />}
          {feedback.message}
        </div>
      )}
      <button className="button button-primary" type="submit">
        Validate Message <ArrowRight size={17} />
      </button>
    </form>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [theme, setTheme] = useState("dark");
  const [cgpa, setCgpa] = useState("0.00");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    navigation.forEach(([, id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const score = document.querySelector(".education-score");
    if (!score) return undefined;

    let frame;
    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        score.classList.add("is-visible");
        const start = performance.now();
        const duration = 1100;

        const update = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCgpa((8.73 * eased).toFixed(2));
          if (progress < 1) frame = requestAnimationFrame(update);
        };

        frame = requestAnimationFrame(update);
        observer.unobserve(score);
      },
      { threshold: 0.45 },
    );

    observer.observe(score);
    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const cards = document.querySelectorAll(".achievement-card");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 },
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <main className="portfolio-shell" id="home">
      <header className="site-header">
        <nav className="nav-container" aria-label="Primary navigation">
          <Brand />
          <div className="desktop-nav">
            {navigation.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className={activeSection === id ? "active" : ""}
              >
                {label}
              </a>
            ))}
          </div>
          <div className="nav-actions">
            <a className="nav-contact" href="#contact">Let’s talk</a>
            <ProfileNavLinks />
            <ThemeToggle
              theme={theme}
              onToggle={() =>
                setTheme((current) => (current === "dark" ? "light" : "dark"))
              }
            />
            <button
              className="icon-button menu-button"
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
        <div className={`mobile-nav ${menuOpen ? "is-open" : ""}`}>
          {navigation.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {label}<ArrowRight size={18} />
            </a>
          ))}
        </div>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title">
            <span className="hero-im">I’m</span>
            <span className="hero-name">Aishwarya</span>
            <span className="hero-surname">Singadi</span>
          </h1>
          <p className="animated-role">
            <span className="typing-text" aria-hidden="true">
              I am Full Stack Developer
            </span>
            <span className="sr-only">I am Full Stack Developer</span>
          </p>
          <p className="hero-tagline">Turning Ideas Into Digital Reality.</p>
          <p className="hero-description">
            I build thoughtful, reliable web experiences by bringing frontend
            creativity and backend logic together.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore My Work <ArrowRight size={18} />
            </a>
            <a className="button button-secondary" href="#contact">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Aishwarya Singadi profile">
          <div className="portrait-backdrop" />
          <div className="portrait-frame">
            <img
              src={`${import.meta.env.BASE_URL}assets/aishwarya-profile.jpeg`}
              alt="Aishwarya Singadi"
              width="768"
              height="768"
            />
          </div>
          <span className="hero-star star-one"><Sparkles size={18} /></span>
          <span className="hero-star star-two"><Sparkles size={14} /></span>
        </div>
      </section>

      <section className="content-section about-section" id="about" aria-labelledby="about-title">
        <div className="section-shell">
          <SectionHeading
            label="01 / About"
            title="Developer mindset, product-focused thinking."
            copy="A practical foundation across the full application lifecycle."
            id="about-title"
          />
          <div className="about-layout">
            <div className="about-main">
              <span className="about-index">AS / 01</span>
              <h3>Building useful products with clarity and care.</h3>
              <p>
                I am a BCA student with practical software development experience
                gained through internship training and projects. My interest in
                technology comes from enjoying the process of turning a problem
                into a responsive, dependable application.
              </p>
              <p>
                I enjoy working across frontend and backend development, approaching
                each challenge with curiosity, structured problem-solving and a
                willingness to learn. I aim to create user-friendly applications that
                are clear to use and reliable underneath.
              </p>
            </div>
            <div className="about-points">
              <article><Code2 size={21} /><div><h3>Full Stack Thinking</h3><p>Connecting interface design with APIs, databases and application logic.</p></div></article>
              <article><Sparkles size={21} /><div><h3>Problem Solver</h3><p>Breaking down challenges, testing assumptions and debugging methodically.</p></div></article>
              <article><Network size={21} /><div><h3>Always Learning</h3><p>Exploring new tools and technologies to build better applications.</p></div></article>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section" id="skills" aria-labelledby="skills-title">
        <div className="section-shell">
          <SectionHeading
            label="02 / Skills"
            title="A full-stack toolkit built for real products."
            copy="Organized around the technologies and fundamentals I use to design, build and maintain applications."
            id="skills-title"
          />
          <div className="skills-grid">
            {skills.map((skill) => <SkillCard key={skill.title} skill={skill} />)}
          </div>
        </div>
      </section>

      <section className="content-section projects-section" id="projects" aria-labelledby="projects-title">
        <div className="section-shell">
          <SectionHeading
            label="03 / Projects"
            title="Selected work, built with intent."
            copy="A collection of practical projects spanning secure backends, automation, recruitment workflows and API-driven applications."
            id="projects-title"
          />
          <div className="projects-grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.name} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="content-section" id="education" aria-labelledby="education-title">
        <div className="section-shell">
          <SectionHeading
            label="04 / Education"
            title="Building a strong academic foundation."
            id="education-title"
          />
          <article className="education-card">
            <span className="timeline-icon"><GraduationCap size={26} /></span>
            <div>
              <span className="timeline-meta">EXPECTED GRADUATION · 2027</span>
              <h3>Bachelor of Computer Applications (BCA)</h3>
              <p>KLE Society's SSMS BCA College, Athani.</p>
              <p>Rani Channamma University (RCU).</p>
            </div>
            <strong className="education-score">
              <span className="cgpa-value">{cgpa}</span>
              <small>Current CGPA</small>
            </strong>
          </article>
        </div>
      </section>

      <section className="content-section" id="certifications" aria-labelledby="certifications-title">
        <div className="section-shell">
          <SectionHeading label="05 / Certifications" title="Continuous learning across the stack." id="certifications-title" />
          <div className="certification-grid">
            {certifications.map((certificate, index) => (
              <article className="certification-card" key={certificate}>
                <span>0{index + 1}</span>
                <Award size={21} />
                <h3>{certificate}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section" id="achievements" aria-labelledby="achievements-title">
        <div className="section-shell">
          <SectionHeading label="06 / Achievements" title="Learning in motion." id="achievements-title" />
          <div className="achievement-grid">
            {achievements.map((achievement, index) => (
              <article className="achievement-card" key={achievement.title}>
                <Sparkles size={25} />
                <div><span>0{index + 1}</span><h3>{achievement.title}</h3><p>{achievement.detail}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section contact-section" id="contact" aria-labelledby="contact-title">
        <div className="section-shell">
          <SectionHeading
            label="07 / Contact"
            title="Let's build something reliable together."
            copy="I’m open to entry-level Full Stack Developer roles and thoughtful collaboration."
            id="contact-title"
          />
          <div className="contact-layout">
            <aside className="contact-aside">
              <p>
                Let’s connect about a role, project or idea. The best way to reach me
                is by email or through my professional profiles.
              </p>
              <a className="contact-link" href="mailto:singadiaishwarya257@gmail.com">
                <span><Mail size={20} /></span>
                <div><small>Email</small><strong>singadiaishwarya257@gmail.com</strong></div>
              </a>
              <a className="contact-link" href="https://github.com/singadiaishwarya257-droid" target="_blank" rel="noreferrer">
                <span><Github size={20} /></span>
                <div><small>GitHub</small><strong>View repositories</strong></div>
              </a>
              <a className="contact-link" href="https://www.linkedin.com/in/aishwarya-singadi" target="_blank" rel="noreferrer">
                <span><Linkedin size={20} /></span>
                <div><small>LinkedIn</small><strong>View professional profile</strong></div>
              </a>
              <a className="button button-primary" href="mailto:singadiaishwarya257@gmail.com">
                Email Me <ArrowRight size={18} />
              </a>
            </aside>
            <ContactForm />
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div>
          <Brand />
          <p>Full Stack Developer · Turning Ideas Into Digital Reality.</p>
        </div>
        <div className="footer-links">
          {navigation.slice(1).map(([label, id]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
        </div>
        <a className="back-to-top" href="#home" aria-label="Back to top">
          <ChevronUp size={18} />
        </a>
        <span className="copyright">© 2026 Aishwarya Singadi</span>
      </footer>
    </main>
  );
}

export default App;
