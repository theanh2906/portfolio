import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Check, ChevronDown,
  Copy, Mail, MapPin, Menu, Phone, X,
} from 'lucide-react';
import { experiences, profile, projects } from './data/profile';
import { CareerSections } from './components/CareerSections';
import { MicroAgentHub } from './components/MicroAgentHub';
import { ProductCrew } from './components/ProductCrew';
import { ArchitectureHero } from './components/ArchitectureHero';
import './App.css';

const navigation = [
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
];

function App() {
  const [activeSection, setActiveSection] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('main > section[id]')];
    let frame = 0;
    const updateSection = () => {
      const current = sections.filter(section => section.getBoundingClientRect().top <= 150).at(-1);
      const id = current?.dataset.navSection ?? current?.id ?? '';
      setActiveSection(id === 'education' ? 'about' : id);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateSection);
    };
    updateSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus('Email address copied.');
    } catch {
      setCopyStatus('Could not copy. You can select the email address above.');
    }
  }

  return (
    <div id="top" className="page-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Tang The Anh, back to top">
          <span className="wordmark">TA<span>.</span></span><span className="brand-name">{profile.name}</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={activeSection === id ? 'location' : undefined}>{label}</a>
          ))}
        </nav>
        <a className="header-contact" href="#contact">Let’s talk<ArrowUpRight size={17} aria-hidden="true" /></a>
        <button ref={menuButton} className="icon-button menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(open => !open)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav id="mobile-menu" aria-label="Mobile navigation" className="mobile-menu" hidden={!menuOpen}>
          {navigation.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={17} aria-hidden="true" /></a>
          ))}
          <a href="#contact" onClick={() => setMenuOpen(false)}>Let’s talk<ArrowUpRight size={17} aria-hidden="true" /></a>
          <a href={profile.resume} download onClick={() => setMenuOpen(false)}>Download CV<ArrowDown size={17} aria-hidden="true" /></a>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero-copy">
            <p className="eyebrow">Senior Full-Stack Engineer</p>
            <h1 id="hero-heading"><span>Complex systems.</span><span>Thoughtful products.</span></h1>
            <p className="hero-description">I’m Tang The Anh. I build enterprise software,<br className="desktop-break" /> developer tools and AI-powered experiences.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">View selected work<ArrowUpRight size={18} aria-hidden="true" /></a>
              <a className="button button-secondary" href={profile.resume} download>Download CV<ArrowDown size={17} aria-hidden="true" /></a>
            </div>
            <p className="hero-location"><MapPin size={17} aria-hidden="true" /><span>{profile.location}<span className="location-divider"> · </span><span className="relocation">Open to New Zealand relocation</span></span></p>
          </div>
          <ArchitectureHero />
        </section>

        <div className="company-strip" aria-label="Career experience">
          <span>Previously &amp; currently</span>
          <ul>{experiences.map(experience => <li key={experience.shortName}>{experience.shortName === 'FPT' ? 'FPT Software' : experience.shortName}</li>)}</ul>
        </div>

        <section id="projects" className="selected-work" aria-labelledby="projects-heading">
          <p className="eyebrow" id="projects-heading">Selected work</p>
          <article className="selected-project">
            <div className="selected-project-copy">
              <h2><span>01 —</span> ProductCrew</h2>
              <p className="selected-project-description">A local-first workspace for coordinating an AI product team.</p>
              <p className="tech-line">Angular · Go · Rust · Tauri</p>
              <a className="text-link" href="#productcrew">View project<ArrowRight size={17} aria-hidden="true" /></a>
            </div>
            <a className="selected-project-image" href="#productcrew" tabIndex={-1} aria-hidden="true">
              <img src="/images/systems/productcrew.webp" width="1200" height="800" alt="" loading="lazy" />
            </a>
          </article>
          <div className="supporting-projects">
            {projects.map(project => (
              <article key={project.id}>
                <h3><span>{project.number}</span>{project.name}</h3>
                <p>{project.description}</p><p className="tech-line">{project.stack}</p>
                <a className="text-link" href={`#${project.id}`}>Explore project<ArrowUpRight size={16} aria-hidden="true" /></a>
              </article>
            ))}
          </div>
        </section>

        <section id="project-notes" data-nav-section="projects" className="content-section project-notes" aria-labelledby="project-notes-heading">
          <div className="section-heading"><div><p className="eyebrow">Under the hood</p><h2 id="project-notes-heading" className="section-title">A closer look.</h2></div>
            <p className="section-description">The thinking, the stack and the details behind the work.</p></div>
          <div id="productcrew" className="project-anchor"><ProductCrew /></div>
          <div id="micro-agent-hub" className="project-anchor"><MicroAgentHub /></div>
          <div className="project-list">
            {projects.filter(project => !project.featured).map(project => (
              <article id={project.id} className="project-row" key={project.id}>
                <figure><img src={project.image} alt={project.imageAlt} width="640" height="400" loading="lazy" />
                  {project.illustration && <figcaption>Conceptual project illustration</figcaption>}
                  {!project.illustration && <figcaption>Application screenshot</figcaption>}
                </figure>
                <div className="project-copy"><p className="eyebrow">{project.number} / Project notes</p><h3>{project.name}</h3>
                  <p>{project.description}</p><p className="tech-line">{project.stack}</p>
                  <details className="project-details"><summary>Engineering details<ChevronDown size={16} aria-hidden="true" /></summary><p>{project.details}</p></details>
                  {project.url && <a className="text-link" href={project.url} target="_blank" rel="noreferrer">Visit live project<ArrowUpRight size={16} aria-hidden="true" /></a>}
                </div>
              </article>
            ))}
          </div>
          <p className="illustration-note">The 3D architecture and selected-work artwork are conceptual illustrations. Product screenshots are identified in the project notes.</p>
        </section>

        <CareerSections />

        <section id="contact" className="content-section contact-section" aria-labelledby="contact-heading">
          <div><p className="eyebrow">Start a conversation</p><h2 id="contact-heading" className="section-title">Good things start<br />with a hello.</h2>
            <p className="contact-intro">Based in Ho Chi Minh City.<br />Open to software engineering opportunities in New Zealand.</p></div>
          <div className="contact-details">
            <div className="email-row"><a href={`mailto:${profile.email}`} className="email-link">{profile.email}</a>
              <button className="icon-button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address">
                {copyStatus === 'Email address copied.' ? <Check size={19} /> : <Copy size={19} />}
              </button>
            </div>
            <p className="copy-status" role="status">{copyStatus}</p>
            <div className="contact-links"><a href={`tel:${profile.phone.replaceAll(' ', '')}`}><Phone size={16} aria-hidden="true" />{profile.phone}</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn<ArrowUpRight size={16} aria-hidden="true" /></a>
              <a href={`mailto:${profile.email}`}><Mail size={16} aria-hidden="true" />Send an email</a>
            </div>
          </div>
        </section>
      </main>
      <footer><span>© {new Date().getFullYear()} {profile.name}</span><span className="footer-note">Built with care. Always a work in progress.</span>
        <a href="#top">Back to top<ArrowUp size={16} aria-hidden="true" /></a></footer>
    </div>
  );
}

export default App;
