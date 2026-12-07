import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight, Search, Command, Sparkles, Layers3, MousePointer2,
  Github, Sun, Moon, Menu, X, Copy, Check, Zap, Box, WandSparkles,
  CircleDot, ChevronRight, ExternalLink
} from 'lucide-react';
import { SpotlightCard, GlowButton, TextReveal, FloatingOrb, GradientText } from './components/Effects.jsx';

const components = [
  { id: 'spotlight', name: 'Spotlight Card', category: 'Cards', tag: 'Popular', description: 'A soft spotlight follows the pointer across the surface.' },
  { id: 'glow', name: 'Glow Button', category: 'Buttons', tag: 'Interactive', description: 'A luminous action button with a smooth hover response.' },
  { id: 'reveal', name: 'Text Reveal', category: 'Text', tag: 'Motion', description: 'A staggered entrance for strong headline moments.' },
  { id: 'orb', name: 'Floating Orb', category: 'Backgrounds', tag: 'Ambient', description: 'An ambient animated gradient object for hero sections.' },
  { id: 'gradient', name: 'Gradient Text', category: 'Text', tag: 'Popular', description: 'A crisp animated gradient for standout typography.' },
  { id: 'magnetic', name: 'Magnetic Tile', category: 'Cards', tag: 'Interactive', description: 'A tile that gently responds to pointer movement.' }
];

const codeSnippets = {
  spotlight: `import { SpotlightCard } from './components/Effects';\n\n<SpotlightCard className="demo-card">\n  <h3>Move your cursor</h3>\n  <p>Light follows your pointer.</p>\n</SpotlightCard>`,
  glow: `import { GlowButton } from './components/Effects';\n\n<GlowButton onClick={() => alert('Hello!')}>\n  Explore components\n</GlowButton>`,
  reveal: `import { TextReveal } from './components/Effects';\n\n<TextReveal text="Make interfaces move." />`,
  orb: `import { FloatingOrb } from './components/Effects';\n\n<div className="hero-art">\n  <FloatingOrb />\n</div>`,
  gradient: `import { GradientText } from './components/Effects';\n\n<GradientText>Design in motion.</GradientText>`,
  magnetic: `import { SpotlightCard } from './components/Effects';\n\n<SpotlightCard className="magnetic-demo">\n  <span>Hover to explore ↗</span>\n</SpotlightCard>`
};

function Preview({ item }) {
  if (item.id === 'spotlight') return <SpotlightCard className="preview-surface"><div className="preview-icon"><Sparkles size={19}/></div><h3>Light meets interaction.</h3><p>Move your cursor around this card.</p><span className="mini-link">Explore effect <ArrowUpRight size={14}/></span></SpotlightCard>;
  if (item.id === 'glow') return <div className="preview-surface centered"><GlowButton onClick={() => window.alert('MotionLab says hello!')}>Try the interaction <ArrowUpRight size={16}/></GlowButton><small>Click to test the button</small></div>;
  if (item.id === 'reveal') return <div className="preview-surface centered reveal-preview"><TextReveal text="Ideas into motion." /><small>Animated entrance</small></div>;
  if (item.id === 'orb') return <div className="preview-surface orb-preview"><FloatingOrb/><div className="orb-caption">Ambient gradient / 01</div></div>;
  if (item.id === 'gradient') return <div className="preview-surface centered"><GradientText className="gradient-demo">Design in motion.</GradientText><small>Animated gradient typography</small></div>;
  return <SpotlightCard className="preview-surface magnetic-preview"><div className="magnetic-inner"><MousePointer2 size={22}/><h3>Follow the feeling.</h3><p>Hover to explore ↗</p></div></SpotlightCard>;
}

function Sidebar({ active, setActive, mobileOpen, setMobileOpen }) {
  const groups = [
    { title: 'GET STARTED', links: [{ name: 'Overview', icon: Layers3 }, { name: 'All components', icon: Box }] },
    { title: 'LIBRARY', links: [{ name: 'Buttons', icon: CircleDot }, { name: 'Cards', icon: Layers3 }, { name: 'Text', icon: WandSparkles }, { name: 'Backgrounds', icon: Sparkles }] }
  ];
  return <><AnimatePresence>{mobileOpen && <motion.div className="mobile-scrim" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setMobileOpen(false)}/>}</AnimatePresence><aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}><div className="brand"><div className="brand-mark"><Sparkles size={17}/></div><span>motion<span className="brand-light">lab</span></span><button className="mobile-close icon-button" onClick={() => setMobileOpen(false)}><X size={18}/></button></div><div className="sidebar-label">WORKSPACE</div>{groups.map(group => <div className="nav-group" key={group.title}><div className="nav-heading">{group.title}</div>{group.links.map(link => <button key={link.name} className={`nav-link ${active === link.name ? 'active' : ''}`} onClick={() => {setActive(link.name);setMobileOpen(false);}}><link.icon size={16}/><span>{link.name}</span>{link.name === 'All components' && <span className="nav-count">06</span>}</button>)}</div>)}<div className="sidebar-bottom"><div className="pro-card"><div className="pro-icon"><Zap size={16}/></div><strong>Build something bold.</strong><p>Small details make a big difference.</p><a href="#components">Explore library <ArrowUpRight size={13}/></a></div><div className="sidebar-foot"><span className="status-dot"/> All systems operational</div></div></aside></>;
}

export default function App() {
  const [active, setActive] = useState('Overview');
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('spotlight');
  const [copied, setCopied] = useState(false);
  const [dark, setDark] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const filtered = useMemo(() => components.filter(c =>
    (category === 'All' || c.category === category) &&
    (c.name.toLowerCase().includes(query.toLowerCase()) || c.description.toLowerCase().includes(query.toLowerCase()))
  ), [category, query]);

  const current = components.find(c => c.id === selected) || components[0];
  const categories = ['All', 'Buttons', 'Cards', 'Text', 'Backgrounds'];

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(codeSnippets[current.id]);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
      window.alert('Clipboard access is unavailable. Please select and copy the code manually.');
    }
  }

  return <div className={`app-shell ${dark ? 'theme-dark' : 'theme-light'}`}>
    <Sidebar active={active} setActive={setActive} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}/>
    <main className="main-area">
      <header className="topbar">
        <button className="icon-button mobile-menu" onClick={() => setMobileOpen(true)}><Menu size={19}/></button>
        <div className="breadcrumbs"><span>Workspace</span><ChevronRight size={14}/><strong>{active}</strong></div>
        <div className="top-actions"><div className="version-pill"><span className="status-dot"/> v1.0.0</div><button className="icon-button" aria-label="Toggle theme" onClick={() => setDark(!dark)}>{dark ? <Sun size={17}/> : <Moon size={17}/>}</button><a className="github-link" href="https://github.com/" target="_blank" rel="noreferrer"><Github size={16}/><span>GitHub</span><ExternalLink size={12}/></a></div>
      </header>

      <section className="hero-section">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> THE REACT UI PLAYGROUND <span className="eyebrow-pill">OPEN LIBRARY</span></div>
          <h1>Interfaces that<br/><GradientText>move you.</GradientText></h1>
          <p className="hero-description">A curated collection of expressive React components. Thoughtful interactions, smooth motion, and details that make your next project feel different.</p>
          <div className="hero-actions"><a href="#components" className="primary-cta">Explore components <ArrowUpRight size={17}/></a><a href="#about" className="secondary-cta">How it works <ChevronRight size={16}/></a></div>
          <div className="hero-meta"><span><span className="status-dot"/> 6 components</span><i/> <span>Built for React</span><i/> <span>Motion powered</span></div>
        </div>
        <div className="hero-visual"><div className="visual-grid"/><FloatingOrb/><div className="floating-chip chip-one"><Sparkles size={14}/> Smooth motion</div><div className="floating-chip chip-two"><Command size={14}/> Made for React</div><div className="visual-center"><div className="visual-ring ring-one"/><div className="visual-ring ring-two"/><div className="visual-core"><span>m.</span></div></div><div className="visual-caption">FIG. 001 — CREATIVE INTERACTION</div></div>
      </section>

      <section className="stats-row"><div><strong>06</strong><span>Components</span></div><div><strong>04</strong><span>Categories</span></div><div><strong>100%</strong><span>Customizable</span></div><div className="stats-note"><Zap size={16}/> Designed to feel alive</div></section>

      <section className="library-section" id="components">
        <div className="section-heading"><div><div className="section-kicker">THE LIBRARY</div><h2>Explore the collection<span>.</span></h2><p>Pick a component, play with it, and make it yours.</p></div><div className="search-box"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search components..."/><kbd>/</kbd></div></div>
        <div className="filter-row">{categories.map(cat => <button key={cat} className={`filter-chip ${category === cat ? 'selected' : ''}`} onClick={() => setCategory(cat)}>{cat}</button>)}<span className="result-count">{filtered.length} RESULTS</span></div>
        <div className="component-grid">{filtered.map((item, index) => <motion.article layout key={item.id} className={`component-card ${selected === item.id ? 'chosen' : ''}`} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:index*0.045}}><button className="card-select" onClick={() => setSelected(item.id)} aria-label={`Preview ${item.name}`}><div className="card-top"><span className="category-label">{item.category}</span><span className="card-arrow"><ArrowUpRight size={16}/></span></div><div className="card-preview"><Preview item={item}/></div><div className="card-info"><div><h3>{item.name}</h3><p>{item.description}</p></div><span className="tag-pill">{item.tag}</span></div></button></motion.article>)}</div>
        {filtered.length === 0 && <div className="empty-state">No components found. Try another search.</div>}
      </section>

      <section className="playground-section">
        <div className="section-heading playground-heading"><div><div className="section-kicker">LIVE PLAYGROUND</div><h2>Make it yours<span>.</span></h2><p>Select a component above to see its preview and starter code.</p></div><div className="live-badge"><span className="status-dot"/> LIVE PREVIEW</div></div>
        <div className="playground-layout"><div className="playground-preview"><div className="panel-top"><span>PREVIEW / {current.name.toUpperCase()}</span><span className="panel-dots"><i/><i/><i/></span></div><div className="large-preview"><AnimatePresence mode="wait"><motion.div key={current.id} className="preview-stage" initial={{opacity:0,scale:.97}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.97}} transition={{duration:.22}}><Preview item={current}/></motion.div></AnimatePresence></div></div><div className="code-panel"><div className="panel-top"><span>STARTER CODE</span><button className="copy-button" onClick={copyCode}>{copied ? <Check size={14}/> : <Copy size={14}/>} {copied ? 'Copied' : 'Copy code'}</button></div><div className="code-content"><div className="code-language">jsx</div><pre><code>{codeSnippets[current.id]}</code></pre></div><div className="code-foot"><span><span className="status-dot"/> Ready to customize</span><span>React component</span></div></div></div>
      </section>

      <section className="bottom-banner" id="about"><div className="banner-icon"><WandSparkles size={21}/></div><div><div className="section-kicker">YOUR NEXT IDEA STARTS HERE</div><h2>Good design is felt,<br/>not just seen.</h2><p>Take these building blocks, remix the details, and create something memorable.</p></div><a href="#components" className="banner-link">Back to library <ArrowUpRight size={17}/></a><div className="banner-glow"/></section>
      <footer className="footer"><div className="footer-brand"><div className="brand-mark"><Sparkles size={14}/></div> motionlab</div><span>Designed with intention. Built with React.</span><span>© 2026 MotionLab UI</span></footer>
    </main>
  </div>;
}
