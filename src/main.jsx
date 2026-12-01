import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Compass, Cpu, Code2, Layers3, Terminal, ExternalLink, Sparkles, Anchor } from 'lucide-react';
import './style.css';

const links = {
  linkedin: 'https://www.linkedin.com/in/anisha-maity-a7136736a/',
  github: 'https://github.com/maityanisha254-bit',
  email: 'mailto:maityanisha254@gmail.com',
  nightforge: 'https://nightforge-eight.vercel.app/'
};

const projects = [
  {
    number: '01', name: 'QUANTARA', type: 'MACHINE LEARNING · IN PROGRESS',
    description: 'A stock-market prediction system exploring time-series data, technical indicators and multiple modelling approaches. Built as a learning-first engineering project, with evaluation treated as seriously as prediction.',
    tags: ['Python', 'Pandas', 'Scikit-learn', 'TimeSeriesSplit'],
    status: 'IN THE WORKSHOP', symbol: 'Q'
  },
  {
    number: '02', name: 'NIGHTFORGE', type: 'PERSONAL PRODUCTIVITY · LIVE',
    description: 'A personal productivity platform that turns everyday discipline into a game-like progression system. My original concept: make the quiet work of building yourself feel measurable, rewarding and worth returning to.',
    tags: ['React', 'Vite', 'JavaScript', 'Local-first'],
    status: 'LIVE DEPLOYMENT', symbol: 'N'
  },
];

function MagneticCard({ children, className = '' }) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 150, damping: 18 });
  const sy = useSpring(y, { stiffness: 150, damping: 18 });
  const rotateX = useTransform(sy, [-100, 100], [7, -7]);
  const rotateY = useTransform(sx, [-100, 100], [-9, 9]);
  return <motion.div className={className} style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
    onMouseMove={e => { const r=e.currentTarget.getBoundingClientRect(); x.set(e.clientX-r.left-r.width/2); y.set(e.clientY-r.top-r.height/2); }}
    onMouseLeave={() => { x.set(0); y.set(0); }}>{children}</motion.div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = [['ABOUT', '#about'], ['ARSENAL', '#skills'], ['PROJECTS', '#projects'], ['JOURNEY', '#journey'], ['CONTACT', '#contact']];
  const closeMenu = () => setMenuOpen(false);
  return <>
    <div className="grain" />
    <header className="topbar">
      <a className="brand" href="#home"><span className="brand-mark">A.</span><span>AMTY <small>ENGINEERING ARCHIVE</small></span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'}>{nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}</nav>
      <a className="top-contact" href={links.email}>LET'S TALK <ArrowUpRight size={14}/></a>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot"/> INDEPENDENT MIND. ENGINEERING IN PROGRESS.</div>
          <h1>Well, you've<br/>found your way <em>here.</em></h1>
          <p className="hero-name">ANISHA MAITY <span>— THE CAPTAIN</span></p>
          <p className="hero-intro">Aspiring AI/ML &amp; GenAI Engineer. Curious by design, stubborn about the details, and rather fond of building things that didn't exist yesterday.</p>
          <div className="hero-actions">
            <a className="button-gold" href="#projects">EXPLORE THE WORK <ArrowUpRight size={16}/></a>
            <a className="text-link" href="#about">A LITTLE ABOUT ME <ArrowDown size={14}/></a>
          </div>
          <div className="hero-index"><span>01 / 05</span><span>CALCUTTA, INDIA</span><span>SCROLL TO EXPLORE ↓</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract three-dimensional metallic compass sculpture">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
          <div className="compass-scene">
            <div className="compass-shadow"/>
            <div className="compass-ring ring-back"/>
            <div className="compass-core">
              <div className="core-face"><span className="north">N</span><span className="south">S</span><span className="east">E</span><span className="west">W</span><div className="needle"><i/><b/></div><div className="core-center"/></div>
            </div>
            <div className="compass-ring ring-front"/>
            <div className="floating-chip chip-top">A / M — 001</div>
            <div className="floating-chip chip-bottom"><span className="live-dot"/> SYSTEMS CURIOUS</div>
          </div>
          <div className="art-caption"><span>FIG. 001</span><span>THE NORTH IS A SUGGESTION.</span></div>
        </div>
        <div className="vertical-note">BUILT WITH CURIOSITY · TESTED BY REALITY</div>
      </section>

      <section className="manifesto section-wrap" id="about">
        <div className="section-kicker"><span>01 — THE CAPTAIN'S TALE</span><span>PERSONAL LOG / OPEN</span></div>
        <div className="manifesto-grid">
          <h2>Not here to<br/>follow the map.<br/><em>Here to make one.</em></h2>
          <div className="manifesto-copy">
            <p className="lead">I'm Anisha — a BCA student, an aspiring engineer, and a persistent collector of questions.</p>
            <p>I'm exploring the world of artificial intelligence, machine learning and software development by building, breaking, debugging and rebuilding. I care about understanding why something works, not just getting it to run.</p>
            <p>My long game? Build technology with enough substance to matter. The route may change. The ambition won't.</p>
            <div className="signature">ANISHA MAITY <span>— STILL CHARTING THE COURSE</span></div>
          </div>
        </div>
      </section>

      <section className="skills section-wrap" id="skills">
        <div className="section-kicker"><span>02 — THE ARSENAL</span><span>TOOLS OF THE TRADE</span></div>
        <div className="section-heading"><h2>A growing <em>arsenal.</em></h2><p>No magic tricks. Just tools, practice, and a healthy respect for documentation.</p></div>
        <div className="arsenal-grid">
          <MagneticCard className="arsenal-card"><div className="card-icon"><Cpu/></div><span className="card-number">A / 01</span><h3>AI &amp; MACHINE LEARNING</h3><p>Python · Machine Learning · Deep Learning · GenAI · LLM concepts · RAG</p><small>LEARNING THROUGH IMPLEMENTATION</small></MagneticCard>
          <MagneticCard className="arsenal-card"><div className="card-icon"><Code2/></div><span className="card-number">A / 02</span><h3>DEVELOPMENT</h3><p>React · JavaScript · HTML · CSS · FastAPI / Flask fundamentals</p><small>TURNING IDEAS INTO INTERFACES</small></MagneticCard>
          <MagneticCard className="arsenal-card"><div className="card-icon"><Layers3/></div><span className="card-number">A / 03</span><h3>DATA &amp; FRAMEWORKS</h3><p>NumPy · Pandas · Scikit-learn · TensorFlow / PyTorch exploration</p><small>FROM RAW DATA TO SIGNAL</small></MagneticCard>
          <MagneticCard className="arsenal-card"><div className="card-icon"><Terminal/></div><span className="card-number">A / 04</span><h3>TOOLS &amp; SYSTEMS</h3><p>Git · GitHub · SQL · MongoDB · Docker fundamentals</p><small>BUILD / TEST / DEBUG / REPEAT</small></MagneticCard>
        </div>
        <p className="skills-note">The list is a map of what I'm learning and using — not a claim that I've mastered every tool. Evidence lives in the projects.</p>
      </section>

      <section className="projects section-wrap" id="projects">
        <div className="section-kicker"><span>03 — TREASURES I'VE BUILT</span><span>SELECTED PROJECTS / 2026</span></div>
        <div className="section-heading"><h2>Ideas are cheap.<br/><em>Building is the voyage.</em></h2><p>A few things I've put my hands on. Some are sailing; some are still in the workshop.</p></div>
        <div className="project-list">{projects.map(p => <article className="project-row" key={p.number}>
          <div className="project-number">{p.number}</div>
          <div className="project-emblem"><span>{p.symbol}</span><i/></div>
          <div className="project-main"><div className="project-type">{p.type}</div><h3>{p.name}</h3><p>{p.description}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div>
          <div className="project-end"><span className="status">{p.status}</span>{p.name === 'NIGHTFORGE' ? <a href={links.nightforge} target="_blank" rel="noreferrer" className="project-link">VISIT PROJECT <ArrowUpRight size={15}/></a> : <span className="project-link muted">{p.name === 'QUANTARA' ? 'DEVELOPMENT LOG' : 'TEAM BUILD'}</span>}</div>
        </article>)}</div>
      </section>

      <section className="journey section-wrap" id="journey">
        <div className="section-kicker"><span>04 — THE VOYAGE SO FAR</span><span>CHAPTERS IN PROGRESS</span></div>
        <div className="journey-grid">
          <div><h2>Still early.<br/><em>Already underway.</em></h2><p className="journey-intro">Every good voyage starts somewhere. This one started with a question: what can I build if I keep learning?</p></div>
          <div className="timeline">
            <div className="timeline-item"><span className="timeline-year">PRESENT</span><div><h3>Bachelor of Computer Applications</h3><p>Bhawanipur Global Campus · Building foundations in computer science and software development.</p></div></div>
            <div className="timeline-item"><span className="timeline-year">ONGOING</span><div><h3>Independent engineering projects</h3><p>Learning by shipping: personal productivity software, machine-learning experiments and the occasional stubborn bug.</p></div></div>
          </div>
        </div>
      </section>

      <section className="contact section-wrap" id="contact">
        <div className="section-kicker"><span>05 — SEND A TRANSMISSION</span><span>CHANNELS OPEN</span></div>
        <div className="contact-panel">
          <div className="contact-copy"><span className="eyebrow"><span className="live-dot"/> OPEN TO MEANINGFUL CONNECTIONS</span><h2>Have a good<br/>idea? <em>Find me.</em></h2><p>For collaborations, opportunities, technical conversations or a particularly interesting problem — my inbox is open. Bring something worth building.</p></div>
          <div className="contact-links">
            <a href={links.linkedin} target="_blank" rel="noreferrer"><span className="contact-icon"><Linkedin/></span><span><small>PROFESSIONAL AFFAIRS</small>LinkedIn</span><ArrowUpRight/></a>
            <a href={links.github} target="_blank" rel="noreferrer"><span className="contact-icon"><Github/></span><span><small>THE CAPTAIN'S WORKSHOP</small>GitHub</span><ArrowUpRight/></a>
            <a href={links.email}><span className="contact-icon"><Mail/></span><span><small>DIRECT TRANSMISSION</small>maityanisha254@gmail.com</span><ArrowUpRight/></a>
          </div>
        </div>
      </section>
    </main>

    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">A.</span><span>AMTY <small>ENGINEERING ARCHIVE</small></span></a><span>DESIGNED TO EXPLORE. BUILT TO EVOLVE.</span><a href="#home" className="back-top">BACK TO THE DECK ↑</a><small className="copyright">© 2026 ANISHA MAITY. ALL RIGHTS RESERVED.</small></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);