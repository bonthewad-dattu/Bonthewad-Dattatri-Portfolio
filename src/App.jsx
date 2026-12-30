import React, { useEffect, useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Phone,
  Download,
  ExternalLink,
  Code2
} from "lucide-react";

import { projects, skills, tools } from "./data";
import "./styles/App.css";

const navItems = [
  "Home",
  "About Me",
  "Internship",
  "Certificates",
  "Skills",
  "Projects",
  "Contact"

];

const navLinks = {
  Home: "#home",
  "About Me": "#about-me",
  Internship: "#internship",
  Certificates: "#certifications",
  Skills: "#skills",
  Projects: "#projects",
  Contact: "#contact"
  
  
};

function animateReveal(element, replay = false) {
  if (!element) return;
  if (!replay && element.classList.contains("reveal-visible")) return;
  element.classList.add("reveal");
  if (replay) element.classList.remove("reveal-visible");
  element.classList.remove("reveal-playing");
  void element.offsetWidth;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reduceMotion) {
    element.classList.add("reveal-visible");
    return;
  }

  const finishReveal = () => {
    element.classList.add("reveal-visible");
    element.classList.remove("reveal-playing");
  };
  element.addEventListener("animationend", finishReveal, { once: true });
  element.classList.add("reveal-playing");
}

function revealSection(section, replay = false) {
  if (!section) return;

  const elements = section.querySelectorAll(
    ".section-heading, .about-text, .timeline, .internship-card, " +
    ".certificate-grid, .skill-group, .project-grid, .contact-grid, .hero-copy"
  );

  requestAnimationFrame(() => {
    elements.forEach((element) => {
      animateReveal(element, replay);
    });
  });
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  function navigateToSection(event, item) {
    const href = navLinks[item];

    if (item === "Resume") {
      closeMenu();
      return;
    }

    event.preventDefault();
    closeMenu();
    window.history.pushState(null, "", href);
    const section = document.querySelector(href);
    section?.scrollIntoView({
      behavior: "instant",
      block: "start"
    });
    revealSection(section, true);
  }

  return (
    <header className="navbar">
      <a className="brand" href="#home" onClick={closeMenu}>
        BD<span>.</span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}>
        {menuOpen ? <X /> : <Menu />}
      </button>

      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {navItems.map((item) => (
          <a
            key={item}
            href={navLinks[item]}
            target={item === "Resume" ? "_blank" : undefined}
            rel={item === "Resume" ? "noreferrer" : undefined}
            onClick={(event) => navigateToSection(event, item)}
          >
            {item}
          </a>
        ))}
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-wrap theme-dark" id="home">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="status-dot" />
          OPEN TO OPPORTUNITIES
        </p>

        <h1>
          Hi, I'm <span className="heading-accent">Bonthewad<br className="desktop-break" /> Dattatri.</span>
        </h1>

        <h2>
          Computer Science Graduate <span className="muted">|</span> Python Full-Stack Developer
        </h2>

        <p className="hero-description">
          I build full-stack applications with responsive interfaces, REST APIs,
          authentication, and database workflows using Python, JavaScript,
          React, Django, SQL, and modern web technologies. I am passionate about creating practical solutions and continuously improving my skills.
        </p>

        <div className="hero-actions">
          <a
            className="button button-primary"
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            View Resume <ExternalLink size={16} />
          </a>

          <a
            className="button button-outline"
            href="/resume.pdf"
            download="Bonthewad_Dattatri_Resume_I26A1455.pdf"
          >
            Download Resume <Download size={16} />
          </a>
        </div>

        <div className="social-row">
          <a
            href="https://github.com/bonthewad-dattu"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Github />
          </a>

          <a
            href="https://www.linkedin.com/in/bonthewad-dattatri-6867b2316/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin />
          </a>

          <a
            href="https://leetcode.com/u/Bonthewad_Dattatri/"
            target="_blank"
            rel="noreferrer"
            aria-label="LeetCode"
          >
            <Code2 />
          </a>
        </div>
      </div>

      <div className="hero-photo-wrap">
        <div className="photo-glow" />

        <img
          className="profile-photo"
          src="/images/profile.jpg"
          alt="Bonthewad Dattatri"
        />

        <div className="photo-caption">
          <span />
          <strong>Building. Learning. Improving.</strong>
        </div>
      </div>

      <a className="scroll-note" href="#about-me">
        SCROLL TO EXPLORE <span>↓</span>
      </a>
    </section>
  );
}

function SectionHeading({ label, title, highlight, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{label}</p>

      <h2>
        {title} {highlight && <span className="heading-accent">{highlight}</span>}
      </h2>

      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function About() {
  const education = [
    {
      year: "2022 - 2026",
      course: "B.Tech, Computer Science & Engineering (AI)",
      institute: "Parul University, Vadodara, Gujarat",
      score: "CGPA 7.71 / 10"
    },
    {
      year: "2020 - 2022",
      course: "Senior Secondary Education (MPC)",
      institute: "SR Junior College, Nizamabad",
      score: "88.2%"
    },
    {
      year: "2019 - 2020",
      course: "Secondary Education",
      institute: "Vedham High School, Bhainsa",
      score: "10 / 10"
    }
  ];

  return (
    <section className="section section-wrap theme-light" id="about-me">
      <SectionHeading
        label="A LITTLE ABOUT ME"
        title="Building skills."
        highlight="Creating impact."
      />

      <div className="about-grid">
        <div className="about-text">
<p>
  I am a Computer Science graduate specializing in Artificial Intelligence,
  with a strong interest in Full Stack Development. I have hands-on experience
  building responsive web applications using React.js, JavaScript, Python,
  Django, and MySQL.
</p>

<p>
  I enjoy developing user-friendly interfaces, integrating REST APIs,
  implementing CRUD operations, and working with databases to build
  practical applications. I am continuously improving my development
  skills and exploring Generative AI to create smarter, real-world solutions.
</p>

          <div className="about-facts">

              <div>
              <strong>2026</strong>
              <span>Graduate</span>
            </div>
            <div>
              <strong>7.71</strong>
              <span>B.Tech CGPA</span>
            </div>
            <div>
              <strong>5+</strong>
              <span>Projects</span>
            </div>




          </div>
        </div>

        <div className="timeline">
          <h3>Education</h3>

          {education.map((item) => (
            <div className="timeline-item" key={item.course}>
              <span className="timeline-dot" />
              <p className="timeline-year">{item.year}</p>
              <h4>{item.course}</h4>
              <p>{item.institute}</p>
              <span className="score">{item.score}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillGroup({ title, items }) {
  return (
    <div className="skill-group">
      <h3>{title}</h3>

      <div className="skill-grid">
        {items.map((item) => (
          <div className="skill-item" key={item.name}>
            <img src={item.icon} alt="" loading="lazy" />
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Internship() {
  return (
    <section className="section section-wrap theme-dark" id="internship">
      <SectionHeading
        label="PROFESSIONAL EXPERIENCE"
        title="Internship"
        highlight="experience."
        description="A practical web development internship focused on real application work."
      />

      <article className="internship-card">
        <div className="internship-details">
          <div className="internship-heading">
            <div>
              <p className="internship-role">Web Development Intern</p>
              <h3>Talent Trek E-Learning Pvt. Ltd.</h3>
            </div>
            <span className="internship-date">Dec 2025 - Apr 2026</span>
          </div>

          <p className="internship-summary">
            Completed a Web Development internship working with responsive user
            interfaces, API integration, dynamic content rendering, debugging,
            and practical application development.
          </p>

          <div className="internship-highlights">
            <span>Responsive UI</span>
            <span>API Integration</span>
            <span>Debugging</span>
            <span>Dynamic Content</span>
          </div>
        </div>

        <div className="certificate-panel">
          <div>
            <p className="certificate-label">INTERNSHIP CERTIFICATE</p>
            <h3>Certificate of Internship</h3>
            <p>View the official certificate awarded by Talent Trek.</p>
          </div>

          <a
            className="button button-primary certificate-button"
            href="/internship-certificate.pdf"
            target="_blank"
            rel="noreferrer"
          >
            View Certificate <ExternalLink size={16} />
          </a>
        </div>
      </article>
    </section>
  );
}

function Certifications() {
  const certificates = [
    {
      title: "Full Stack Web Development Hybrid Training Program",
      provider: "FutureSkills Prime / Nasscom",
      date: "13 Dec 2026",
      score: "Gold · 83%",
      file: "/certificates/full-stack-web-development.pdf"
    },
    {
      title: "Course on Python",
      provider: "FutureSkills Prime / Nasscom",
      date: "13 Dec 2026",
      score: "Gold · 82%",
      file: "/certificates/course-on-python.pdf"
    },
    {
      title: "Python Programming for Artificial Intelligence",
      provider: "FutureSkills Prime / Nasscom",
      date: "13 Dec 2026",
      score: "Gold · 87%",
      file: "/certificates/python-programming-for-ai.pdf"
    },
    {
      title: "CCBP 4.0 Intensive",
      provider: "FutureSkills Prime / Nasscom",
      date: "13 Dec 2026",
      score: "Gold · 97%",
      file: "/certificates/ccbp-4-intensive.pdf"
    }
  ];

  return (
    <section className="section section-wrap theme-light" id="certifications">
      <SectionHeading
        label="PROFESSIONAL CERTIFICATIONS"
        title="Certified"
        highlight="learning."
        description="Nasscom-aligned assessments and professional training certificates."
      />

      <div className="certificate-grid">
        {certificates.map((certificate) => (
          <article className="certificate-card" key={certificate.title}>
            <div>
              <p className="certificate-provider">{certificate.provider}</p>
              <h3>{certificate.title}</h3>
              <div className="certificate-meta">
                <span>{certificate.date}</span>
                <span>{certificate.score}</span>
              </div>
            </div>

            <a
              className="button button-outline certificate-card-button"
              href={certificate.file}
              target="_blank"
              rel="noreferrer"
            >
              View Certificate <ExternalLink size={16} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section section-wrap theme-dark" id="skills">
      <SectionHeading
        label="WHAT I WORK WITH"
        title="Skills"
        highlight="& tools."
        description="Technologies and tools I use while building and learning."
      />

      <SkillGroup title="Technical Skills" items={skills} />
      <SkillGroup title="Tools I Use" items={tools} />
    </section>
  );
}

function ProjectCard({ project, index }) {
  return (
    <article className="project-card">
      <div className="project-image">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
        />

        <span className="project-number">
          PROJECT {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="project-content">
        <p className="project-subtitle">{project.subtitle}</p>

        <h3>{project.title}</h3>

        <p className="project-description">{project.description}</p>

        <div className="tag-list">
          {project.stack.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="project-actions">
          <a href={project.github} target="_blank" rel="noreferrer">
            <Github size={16} /> GitHub
          </a>

          <a href={project.demo} target="_blank" rel="noreferrer">
            {project.demoLabel} <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </article>
  );
}

function Projects() {
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <section className="section section-wrap theme-light" id="projects">
      <SectionHeading
        label="SELECTED WORK"
        title="Ideas brought"
        highlight="to life."
        description="A selection of projects where I have practiced building useful, user-focused applications."
      />

      <div className="project-grid">
        {visibleProjects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
          />
        ))}
      </div>

      {projects.length > 3 && (
        <div className="show-more-wrap">
          <button
            className="button button-outline view-more"
            onClick={() => setShowAll(!showAll)}
            aria-expanded={showAll}
          >
            {showAll ? "Show less" : "Show more projects"}
            <ArrowUpRight size={16} />
          </button>
        </div>
      )}
    </section>
  );
}


function GithubSection() {
  return (
    <section className="section section-wrap github-section theme-dark">
      <SectionHeading
        label="OPEN SOURCE & PRACTICE"
        title="Learning in"
        highlight="public."
        description="A look at my coding activity, repositories and continuous learning journey."
      />

      <div className="calendar-card">
        <div className="calendar-heading">
          <div>
            <p className="calendar-label">MY GITHUB ACTIVITY</p>
            <h3>Contribution Graph</h3>
          </div>

          <a
            href="https://github.com/bonthewad-dattu"
            target="_blank"
            rel="noreferrer"
          >
            Visit GitHub <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="calendar-image-wrap">
          <img
            src="https://ghchart.rshah.org/079b8e/bonthewad-dattu"
            alt="GitHub contribution calendar"
          />
        </div>

        <p className="calendar-note">
          Every contribution is another step in my learning journey.
        </p>
      </div>
    </section>
  );
}


function Contact() {
  function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const subject = encodeURIComponent(
      `Portfolio message from ${formData.get("name")}`
    );

    const body = encodeURIComponent(
      `From: ${formData.get("name")} (${formData.get("email")})\n\n${formData.get("message")}`
    );

    window.location.href =
      `mailto:sdbrothers333@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <section
      className="section section-wrap contact-section theme-light"
      id="contact"
    >
      <SectionHeading
        label="LET'S CONNECT"
        title="Have a project"
        highlight="in mind?"
        description="Feel free to reach out for opportunities, collaboration, or a conversation."
      />

      <div className="contact-grid">
        <div className="contact-details">
          <a href="mailto:sdbrothers333@gmail.com">
            <Mail />
            <span>
              <small>Email</small>
              sdbrothers333@gmail.com
            </span>
          </a>

          <a href="tel:+916300042820">
            <Phone />
            <span>
              <small>Phone</small>
              +91 6300042820
            </span>
          </a>

          <a
            href="https://www.linkedin.com/in/bonthewad-dattatri-6867b2316/"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin />
            <span>
              <small>LinkedIn</small>
              Connect with me
            </span>
          </a>

          <a
            href="https://github.com/bonthewad-dattu"
            target="_blank"
            rel="noreferrer"
          >
            <Github />
            <span>
              <small>GitHub</small>
              bonthewad-dattu
            </span>
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Your name
            <input
              name="name"
              type="text"
              placeholder="Enter your name"
              required
            />
          </label>

          <label>
            Your email
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              required
            />
          </label>

          <label>
            Your message
            <textarea
              name="message"
              rows="5"
              placeholder="Tell me about your idea..."
              required
            />
          </label>

          <button className="button button-primary" type="submit">
            Send message <ArrowUpRight size={16} />
          </button>

          <p className="form-note">
            This opens your email application with the message prepared.
            A hosted form service can be connected after deployment.
          </p>
        </form>
      </div>
    </section>
  );
}

export default function App() {
  useEffect(() => {
    const hash = window.location.hash;

    if (hash) {
      requestAnimationFrame(() => {
        const section = document.querySelector(hash);
        section?.scrollIntoView({
          behavior: "instant",
          block: "start"
        });
        revealSection(section);
      });
    }
  }, []);

  useEffect(() => {
    const legacySectionRoutes = {
      "/about-me": "#about-me",
      "/internship": "#internship",
      "/certificates": "#certifications",
      "/certifications": "#certifications",
      "/skills": "#skills",
      "/projects": "#projects",
      "/contact": "#contact",
      "/home": "#home"
    };
    const target = legacySectionRoutes[window.location.pathname];

    if (target) {
      window.history.replaceState(null, "", `/${target}`);
      requestAnimationFrame(() => {
        document.querySelector(target)?.scrollIntoView({
          behavior: "instant",
          block: "start"
        });
      });
    }
  }, []);

  useEffect(() => {
    const revealElements = document.querySelectorAll(
      ".section-heading, .about-text, .timeline, .internship-card, " +
      ".certificate-grid, .skill-group, .project-grid, .contact-grid, .hero-copy"
    );

    revealElements.forEach((element) => {
      element.classList.add("reveal");
      void element.offsetWidth;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateReveal(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Internship />
        <Certifications />
        <Skills />
        <Projects />
        <GithubSection />
        <Contact />
      </main>

      <footer className="footer">
        <a className="brand" href="#home">
          BD<span>.</span>
        </a>

        <p>Designed & built by Bonthewad Dattatri</p>

        <a href="#home" aria-label="Back to top">
          Back to top ↑
        </a>
      </footer>
    </>
  );
}
