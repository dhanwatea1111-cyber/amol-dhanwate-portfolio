import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, Download,
  Code2, Cpu, Factory, Boxes, ShieldCheck, Languages, FileText,
  Workflow, BrainCircuit, Menu, X, ExternalLink, Phone
} from "lucide-react";
import "./styles.css";

const profile = {
  name: "Amol Dhanwate",
  title: "Full-Stack Software Developer",
  location: "Nashik, Maharashtra, India",
  email: "dhanwatea1111@gmail.com.com",
  phone: "+917769802077",
};

const projects = [
  {
    number: "01",
    category: "INDUSTRIAL SOFTWARE · FLAGSHIP",
    title: "Aircraft Manufacturing Factory Simulation",
    description: "A full-stack simulation and workforce analytics platform designed around a synthetic 10-year aircraft delivery programme. It connects production workload, work-centre capacity and workforce availability to support planning and what-if decisions.",
    stack: ["React.js", "Python", "Flask", "AI/ML"],
    icon: Factory,
    featured: true,
    points: [
      "Executive dashboard and shop-wise / workcenter-wise planning calendars",
      "Three-layer capacity view: ideal load, released workload and manpower availability",
      "Factory-flow simulation, bottleneck analysis and delivery forecasting",
      "What-if scenarios for shifts, outsourcing and workforce planning",
      "HR analytics and predictive analysis for attrition and capability gaps"
    ],
    note: "Demonstration model uses synthetic inputs, not actual company production or HR data."
  },
  {
    number: "02",
    category: "OFFLINE AI · DOCUMENT ASSISTANCE",
    title: "HAL Manuals Chatbot",
    description: "An offline AI assistant for querying and understanding technical manuals, using locally hosted language models through Ollama.",
    stack: ["React.js", "Python", "FastAPI", "Ollama"],
    icon: BrainCircuit,
    points: ["React-based chat interface", "Python/FastAPI backend", "Local LLM inference through Ollama", "Designed for offline operation"]
  },
  {
    number: "03",
    category: "OFFLINE AI · WORKFLOW SUPPORT",
    title: "Snag and Query Management Chatbot",
    description: "An offline conversational application built to assist with snag and query management workflows.",
    stack: ["React.js", "Python", "FastAPI", "Ollama"],
    icon: Workflow,
    points: ["Conversational user interface", "Local AI model integration", "Python/FastAPI services", "Offline-first application approach"]
  },
  {
    number: "04",
    category: "OFFLINE AI · REPORT AUTOMATION",
    title: "TEC Vendor Compliance Report Generator",
    description: "A chat-based report generation application that uses locally hosted AI models to support TEC vendor compliance reporting.",
    stack: ["React.js", "Python", "FastAPI", "Ollama"],
    icon: FileText,
    points: ["Chat-based report generation workflow", "React frontend and FastAPI backend", "Ollama integration for local LLM processing"]
  },
  {
    number: "05",
    category: "LANGUAGE TECHNOLOGY",
    title: "Offline Russian–English Text Translation",
    description: "A bilingual text translation application supporting Russian-to-English and English-to-Russian translation without an internet connection.",
    stack: ["Offline application", "Russian", "English"],
    icon: Languages,
    points: ["Two-way text translation", "Designed to work without internet connectivity"]
  },
  {
    number: "06",
    category: "LANGUAGE TECHNOLOGY",
    title: "Offline Russian–English Voice Translation",
    description: "A voice-based translation application supporting Russian and English in both directions, designed for offline use.",
    stack: ["Offline application", "Voice translation", "Russian", "English"],
    icon: Languages,
    points: ["Two-way voice translation", "Offline operating approach"]
  },
  {
    number: "07",
    category: "NETWORK WORKFLOW · FILE EXCHANGE",
    title: "Controlled LAN / Internet File Transfer",
    description: "A controlled shared-folder workflow to support file movement between LAN-connected and internet-connected systems while maintaining the organisation's network separation process.",
    stack: ["Network workflow", "Shared folders", "LAN"],
    icon: ShieldCheck,
    points: ["Separate LANtoINT and INTtoLAN transfer paths", "Designed to reduce USB-based file movement", "Directional folder workflow"]
  },
  {
    number: "08",
    category: "INDUSTRIAL SOFTWARE",
    title: "Digital Loom Manufacturing System",
    description: "Software development for a digital loom manufacturing solution. The work contributed to a technology the developer reports is patented.",
    stack: ["Manufacturing software", "Application development"],
    icon: Boxes,
    points: ["Independent software development contribution", "Industrial manufacturing application"]
  }
];

function Header() {
  const [open, setOpen] = React.useState(false);
  const links = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Contact", "#contact"]];
  return <header className="header">
    <a className="brand" href="#home"><span className="brand-mark">A</span><span>AMOL<span className="brand-dot">.</span></span></a>
    <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
    <nav className={open ? "nav nav-open" : "nav"}>
      {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="nav-cta" href="#contact">Let's connect <ArrowUpRight size={15}/></a>
    </nav>
  </header>;
}

function ProjectCard({ project }) {
  const Icon = project.icon;
  return <article className={project.featured ? "project-card featured-card" : "project-card"}>
    <div className="project-top">
      <span className="project-number">{project.number}</span>
      <span className="project-icon"><Icon size={21}/></span>
    </div>
    <p className="eyebrow">{project.category}</p>
    <h3>{project.title}</h3>
    <p className="project-description">{project.description}</p>
    <ul className="project-points">{project.points.map(p => <li key={p}>{p}</li>)}</ul>
    <div className="tags">{project.stack.map(t => <span className="tag" key={t}>{t}</span>)}</div>
    {project.note && <p className="project-note">{project.note}</p>}
  </article>;
}

function App() {
  return <div>
    <Header/>
    <main>
      <section className="hero section" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="status-dot"/> OPEN TO SOFTWARE DEVELOPMENT OPPORTUNITIES</div>
          <p className="hero-kicker">HELLO, I'M</p>
          <h1>Amol<br/><span>Dhanwate.</span></h1>
          <h2>Full-Stack Software Developer</h2>
          <p className="hero-description">I build practical software for complex industrial and business problems — from full-stack web applications to offline AI-powered tools and manufacturing simulations.</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button secondary" href="#contact">Contact me <Mail size={16}/></a>
          </div>
          <div className="hero-meta"><span><MapPin size={15}/> {profile.location}</span><span><Code2 size={15}/> React · Python · AI</span></div>
        </div>
        <div className="hero-art" aria-label="Decorative software engineering illustration">
          <div className="art-grid"/>
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="code-window">
            <div className="window-bar"><i/><i/><i/><span>developer.profile</span></div>
            <div className="code-lines">
              <p><b>const</b> developer = {"{"}</p>
              <p className="indent"><em>focus</em>: <strong>"Full-Stack"</strong>,</p>
              <p className="indent"><em>frontend</em>: <strong>"React.js"</strong>,</p>
              <p className="indent"><em>backend</em>: <strong>"Python"</strong>,</p>
              <p className="indent"><em>ai</em>: <strong>"Ollama / LLMs"</strong>,</p>
              <p className="indent"><em>mindset</em>: <strong>"Build & solve"</strong></p>
              <p>{"}"};</p>
              <div className="code-cursor"/>
            </div>
          </div>
          <div className="floating-chip chip-react"><span>⚛</span> React.js</div>
          <div className="floating-chip chip-python"><span>🐍</span> Python</div>
          <div className="floating-chip chip-ai"><BrainCircuit size={16}/> Offline AI</div>
          <div className="art-caption">DESIGN · DEVELOP · DELIVER</div>
        </div>
        <a className="scroll-cue" href="#about"><ArrowDown size={16}/> SCROLL TO EXPLORE</a>
      </section>

      <section className="section about-section" id="about">
        <div className="section-heading"><p className="eyebrow">01 / ABOUT</p><h2>Engineering ideas<br/><span>into useful software.</span></h2></div>
        <div className="about-content">
          <p className="lead">I am a Computer Engineer and full-stack developer with hands-on experience building software solutions for industrial and operational environments.</p>
          <p>My work spans React.js interfaces, Python backend services, offline AI applications using Ollama, manufacturing simulation, workforce analytics, translation tools and controlled network workflows. I enjoy taking ownership of a problem and developing the complete solution — from understanding requirements and designing the logic to implementing and demonstrating the application.</p>
          <div className="stat-row">
            <div><strong>8</strong><span>Featured projects</span></div>
            <div><strong>3</strong><span>Offline AI applications</span></div>
            <div><strong>10 yr</strong><span>Simulation horizon</span></div>
          </div>
          <p className="small-note">Project descriptions are intentionally high-level. Please request permission before publishing any organisation-sensitive screenshots, data, source code or internal details.</p>
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="section-heading"><p className="eyebrow">02 / TOOLKIT</p><h2>Technologies I<br/><span>work with.</span></h2></div>
        <div className="skills-grid">
          <div className="skill-group"><div className="skill-icon"><Code2/></div><h3>Frontend</h3><p>React.js · JavaScript · HTML5 · CSS3</p></div>
          <div className="skill-group"><div className="skill-icon"><Workflow/></div><h3>Backend</h3><p>Python · FastAPI · Flask · C#/.NET · Node.js · Java</p></div>
          <div className="skill-group"><div className="skill-icon"><BrainCircuit/></div><h3>AI & LLM</h3><p>Ollama · Local LLM integration · Offline AI chatbots · AI-assisted insights</p></div>
          <div className="skill-group"><div className="skill-icon"><Boxes/></div><h3>Data & Tools</h3><p>MySQL · SQLite · Git · GitHub · VS Code · Visual Studio · Cursor · Kiro</p></div>
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="projects-heading">
          <div className="section-heading"><p className="eyebrow">03 / SELECTED WORK</p><h2>Projects built to<br/><span>solve real problems.</span></h2></div>
          <p className="projects-intro">A selection of industrial software, full-stack applications and offline AI solutions. The project summaries describe my development contributions without exposing confidential implementation details.</p>
        </div>
        <div className="projects-grid">{projects.map(p => <ProjectCard key={p.number} project={p}/>)}</div>
      </section>

      <section className="section approach-section">
        <div className="section-heading"><p className="eyebrow">04 / HOW I WORK</p><h2>From problem<br/><span>to working solution.</span></h2></div>
        <div className="approach-list">
          {[
            ["01","Understand","Clarify the operational problem, users and expected outcome."],
            ["02","Design","Plan application structure, data flow, business rules and interfaces."],
            ["03","Develop","Build frontend, backend, database integration and application logic."],
            ["04","Validate","Test workflows, refine behaviour and prepare a clear demonstration."]
          ].map(([n,t,d]) => <div className="approach-item" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section contact-inner">
          <p className="eyebrow">05 / CONTACT</p>
          <h2>Have a problem<br/>worth <span>solving?</span></h2>
          <p className="contact-copy">I'm interested in full-stack software development, Python engineering, AI application development and industrial digitalization opportunities.</p>
          <div className="contact-actions">
            <a className="button light-button" href={`mailto:${profile.email}`}><Mail size={17}/> Email me</a>
            <a className="button light-button" href={`tel:${profile.phone}`}><Phone size={17}/> Call me</a>
          </div>
        </div>
      </section>
    </main>
    <footer className="footer"><span>© {new Date().getFullYear()} Amol Dhanwate</span><span>Built with React.js</span><a href="#home">Back to top ↑</a></footer>
  </div>;
}

createRoot(document.getElementById("root")).render(<App/>);
