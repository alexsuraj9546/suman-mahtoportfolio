import React, { useState } from 'react';
import portrait from './assets/suman-portrait.png';
// Automatically import all MP4 videos from assets
const videoFiles = Object.entries(
  import.meta.glob('./assets/*.mp4', {
    eager: true,
    query: '?url',
    import: 'default',
  })
)
.sort(([a], [b]) =>
  a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })
)
.map(([, url]) => url);
const PHONE = '9693506650';
const whatsapp = `https://wa.me/91${PHONE}`;
const projectDetails = [
  {
    tag: 'MOTION GRAPHICS',
    title: 'Motion Graphic 01',
    desc: 'Creative motion graphics with dynamic animation and visual storytelling.',
    theme: 'sunset',
  },
  {
    tag: 'MOTION DESIGN',
    title: 'Motion Graphic 02',
    desc: 'Smooth motion design and animated visuals for engaging content.',
    theme: 'purple',
  },
  {
    tag: 'MOTION GRAPHICS',
    title: 'Motion Graphic 03',
    desc: 'Creative animation with typography and visual effects.',
    theme: 'leaves',
  },
  {
    tag: 'MOTION DESIGN',
    title: 'Motion Graphic 04',
    desc: 'Modern visual motion with clean transitions and animation.',
    theme: 'tunnel',
  },
  {
    tag: 'VIDEO EDITING',
    title: 'Motion Graphic 05',
    desc: 'Dynamic editing and motion elements designed to maintain attention.',
    theme: 'cinema',
  },
  {
    tag: 'SHORT FORM',
    title: 'Motion Graphic 06',
    desc: 'Short-form creative content with editing and motion effects.',
    theme: 'flower',
  },
  {
    tag: 'VIDEO EDITING',
    title: 'Motion Graphic 07',
    desc: 'Cinematic editing with creative transitions.',
    theme: 'cinema',
  },
  {
    tag: 'MOTION DESIGN',
    title: 'Motion Graphic 08',
    desc: 'Creative motion design with modern visual effects.',
    theme: 'purple',
  },
];

const projects = projectDetails.map((project, index) => ({
  ...project,
  video: videoFiles[index] || '',
}));
function App() {
  const [form, setForm] = useState({ name: '', email: '', service: 'Video Editing', message: '' });
  const [menuOpen, setMenuOpen] = useState(false);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const sendMessage = (e) => {
    e.preventDefault();
    const text = `Hello Suman!\n\nName: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\nProject details: ${form.message}`;
    window.open(`${whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };
  return <>
    <header className="navbar"><a className="brand" href="#home">Suman<span>.</span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">☰</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        <a href="#work" onClick={() => setMenuOpen(false)}>Work</a><a href="#about" onClick={() => setMenuOpen(false)}>About</a><a href="#services" onClick={() => setMenuOpen(false)}>Services</a><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
      </nav><a className="nav-cta" href={whatsapp} target="_blank" rel="noreferrer">Let's Talk <span>↗</span></a>
    </header>

    <main>
      <section className="hero" id="home"><div className="hero-copy">
        <p className="eyebrow">VIDEO EDITOR · MOTION DESIGNER · MOTION GRAPHICS</p>
        <h1>I create<br/><em>visual</em> stories.</h1>
        <p className="intro">Hi, I'm <strong>Suman Mahto.</strong> I create engaging videos, motion graphics and animated visual experiences that help creators and brands stand out.</p>
        <div className="hero-actions"><a className="btn primary" href="#work">Explore My Work <span>→</span></a><a className="btn secondary" href="#about">About Me</a></div>
      </div><div className="hero-art"><div className="orb"></div><div className="orbit"></div><span className="spark spark-one">✦</span><span className="spark spark-two">✦</span><img src={portrait} alt="Suman Mahto portrait" /></div></section>

      <section className="work section" id="work"><div className="section-head"><div><p className="eyebrow green">MY PROJECTS</p><h2>Things I've <em>created.</em></h2></div><p className="section-note">A collection of my motion design,<br/> editing and creative works.</p></div>
        <div className="project-grid">{projects.map((p, i) => <article className="project-card" key={p.title}>
  <div className={`project-visual ${p.theme}`}>
  {p.video ? (
    <video
      className="project-video"
      src={p.video}
      autoPlay
      muted
      loop
      playsInline
      controls
      preload="metadata"
    />
  ) : (
    <div className="visual-art">
      <span>VIDEO COMING SOON</span>
      <small>ADD PROJECT VIDEO</small>
    </div>
  )}
</div>
          <div className="project-info"><span className="tag">{p.tag}</span><h3>{p.title}</h3><p>{p.desc}</p></div>
        </article>)}</div>
        <p className="project-hint">To show your own work, add video files or video URLs in the <code>projects</code> list inside <code>src/App.jsx</code>.</p>
      </section>

      <section className="about-services section" id="about"><div className="about-block"><div><p className="eyebrow green">ABOUT ME</p><h2>Turning ideas<br/>into <em>motion.</em></h2><p>I'm Suman Mahto, a passionate video editor and motion designer. I love creating visual stories that inspire, entertain and connect.</p><a className="btn primary small" href="#contact">Know More <span>→</span></a></div><div className="about-photo"><img src={portrait} alt="Suman Mahto"/></div></div>
        <div className="services-block" id="services"><p className="eyebrow green">SERVICES</p><h2>What I <em>Offer.</em></h2><div className="service-grid"><article><span>▣</span><h3>Video Editing</h3><p>Reels, Shorts, YouTube videos, promotional videos and social media content.</p></article><article><span>◈</span><h3>Motion Design</h3><p>Kinetic typography, transitions and modern motion design.</p></article><article><span>✧</span><h3>Motion Graphics</h3><p>Animated graphics, visual effects and creative compositions.</p></article></div></div></section>

      <section className="skills section"><div><p className="eyebrow green">MY SKILLS</p><h2>Simple <em>Skills.</em></h2></div><div className="skill-pills"><span>▣ Adobe After Effects</span><span>▣ Adobe Premiere Pro</span><span>▣ Adobe Photoshop</span><span>◈ Video Editing</span><span>✥ Kinetic Typography</span></div></section>

      <section className="contact-banner"><div className="send-icon">➤</div><div><h2>Let's Work Together</h2><p>Have a project in mind? Let's create something amazing together.</p></div><a className="btn light" href={whatsapp} target="_blank" rel="noreferrer">Get in Touch →</a></section>

      <section className="contact-section section" id="contact"><div className="contact-copy"><p className="eyebrow green">CONTACT</p><h2>Have a project?<br/><em>Let's talk.</em></h2><p>Tell me a little about your idea. Submit the form and it will open WhatsApp with your details ready to send.</p><a className="contact-number" href={whatsapp} target="_blank" rel="noreferrer">+91 {PHONE} ↗</a></div>
        <form className="contact-form" onSubmit={sendMessage}><div className="form-row"><label>Your name<input name="name" value={form.name} onChange={update} placeholder="Enter your name" required/></label><label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" required/></label></div><label>Service you're interested in<select name="service" value={form.service} onChange={update}><option>Video Editing</option><option>Motion Design</option><option>Motion Graphics</option><option>Social Media Reels</option><option>Other</option></select></label><label>Project details<textarea name="message" value={form.message} onChange={update} placeholder="Tell me about your project..." rows="4" required/></label><button className="btn primary submit-btn" type="submit">Send on WhatsApp <span>↗</span></button><p className="form-note">Your message is sent through WhatsApp. No data is stored on this website.</p></form>
      </section>
    </main>
    <footer className="footer"><div className="footer-top"><a className="brand" href="#home">SUMAN<span>.</span></a><nav><a href="#work">Work</a><a href="#about">About</a><a href="#services">Services</a><a href="#contact">Contact</a></nav><a className="social-link" href={whatsapp} target="_blank" rel="noreferrer">WhatsApp ↗</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Suman Mahto. All rights reserved.</span><span>Create · Edit · Inspire</span></div></footer>
  </>;
}
export default App;
