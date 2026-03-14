import { Link } from 'react-router-dom'
import { Sparkles, Eye, Box, ArrowRight, Zap, Globe, Download } from 'lucide-react'

const features = [
  {
    icon: Sparkles,
    title: 'Text to 3D',
    desc: 'Describe any object and watch AI generate a 3D model in minutes.',
    color: '#6c5ce7',
  },
  {
    icon: Eye,
    title: 'Image to 3D',
    desc: 'Upload a photo and transform it into an interactive 3D asset.',
    color: '#00d2a0',
  },
  {
    icon: Globe,
    title: 'Browser-Based Viewer',
    desc: 'View, rotate, and inspect 3D models directly in your browser.',
    color: '#ffa726',
  },
  {
    icon: Download,
    title: 'Export Ready',
    desc: 'Download models in GLB/OBJ format for use in any 3D pipeline.',
    color: '#a29bfe',
  },
]

const techStack = [
  { name: 'React', desc: 'Modern UI Framework' },
  { name: 'Three.js', desc: '3D Rendering Engine' },
  { name: 'Meshy AI', desc: 'AI 3D Generation API' },
  { name: 'Tripo AI', desc: 'Advanced 3D Models' },
  { name: 'WebGL', desc: 'Hardware Acceleration' },
  { name: 'GLB/GLTF', desc: 'Standard 3D Formats' },
]

export default function HomePage() {
  return (
    <div style={styles.page}>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroBadge}>
          <Zap size={14} />
          <span>Powered by AI</span>
        </div>
        <h1 style={styles.heroTitle}>
          Generate <span style={styles.gradient}>3D Models</span>
          <br />with Artificial Intelligence
        </h1>
        <p style={styles.heroSub}>
          Transform text descriptions and images into production-ready 3D assets.
          View, interact, and download — all in your browser.
        </p>
        <div style={styles.heroCtas}>
          <Link to="/generate" style={styles.primaryBtn}>
            <Sparkles size={18} />
            Start Generating
            <ArrowRight size={16} />
          </Link>
          <Link to="/gallery" style={styles.secondaryBtn}>
            <Box size={18} />
            View Gallery
          </Link>
        </div>

        {/* Floating 3D preview visual */}
        <div style={styles.heroVisual}>
          <div style={styles.orb} />
          <div style={styles.orbRing} />
          <div style={styles.orbRing2} />
        </div>
      </section>

      {/* Features */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>What This Demo Shows</h2>
        <p style={styles.sectionSub}>
          A complete AI-to-3D pipeline — from text prompt to interactive 3D experience.
        </p>
        <div style={styles.featuresGrid}>
          {features.map((f) => (
            <div key={f.title} style={styles.featureCard} className="fade-in">
              <div style={{ ...styles.featureIcon, background: `${f.color}20`, color: f.color }}>
                <f.icon size={24} />
              </div>
              <h3 style={styles.featureTitle}>{f.title}</h3>
              <p style={styles.featureDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Technology Stack</h2>
        <p style={styles.sectionSub}>
          Built with modern, production-grade technologies.
        </p>
        <div style={styles.techGrid}>
          {techStack.map((t) => (
            <div key={t.name} style={styles.techCard}>
              <span style={styles.techName}>{t.name}</span>
              <span style={styles.techDesc}>{t.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Pipeline */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>How It Works</h2>
        <div style={styles.pipeline}>
          {[
            { step: '01', title: 'Input', desc: 'Enter a text prompt or upload an image' },
            { step: '02', title: 'AI Processing', desc: 'AI generates a textured 3D model' },
            { step: '03', title: 'Preview', desc: 'View and interact in the 3D viewer' },
            { step: '04', title: 'Export', desc: 'Download GLB/OBJ for production use' },
          ].map((item, i) => (
            <div key={item.step} style={styles.pipelineItem}>
              <div style={styles.pipelineStep}>{item.step}</div>
              <h3 style={styles.pipelineTitle}>{item.title}</h3>
              <p style={styles.pipelineDesc}>{item.desc}</p>
              {i < 3 && <div style={styles.pipelineArrow}>
                <ArrowRight size={20} color="var(--border-light)" />
              </div>}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ ...styles.section, textAlign: 'center', paddingBottom: 80 }}>
        <h2 style={styles.sectionTitle}>Ready to See It in Action?</h2>
        <p style={styles.sectionSub}>
          Try the AI 3D generator, explore the model viewer, or browse the showcase gallery.
        </p>
        <div style={{ ...styles.heroCtas, justifyContent: 'center', marginTop: 32 }}>
          <Link to="/generate" style={styles.primaryBtn}>
            <Sparkles size={18} />
            Try the Generator
          </Link>
          <Link to="/viewer" style={styles.secondaryBtn}>
            <Eye size={18} />
            Open Viewer
          </Link>
        </div>
      </section>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
  },
  hero: {
    position: 'relative',
    padding: '120px 24px 80px',
    textAlign: 'center',
    maxWidth: 900,
    margin: '0 auto',
    overflow: 'hidden',
  },
  heroBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '6px 14px',
    borderRadius: 20,
    background: 'rgba(108, 92, 231, 0.15)',
    color: 'var(--accent-light)',
    fontSize: 13,
    fontWeight: 600,
    marginBottom: 24,
    border: '1px solid rgba(108, 92, 231, 0.3)',
  },
  heroTitle: {
    fontSize: 'clamp(36px, 6vw, 64px)',
    fontWeight: 800,
    lineHeight: 1.1,
    letterSpacing: '-0.03em',
    marginBottom: 20,
    color: 'var(--text-primary)',
  },
  gradient: {
    background: 'linear-gradient(135deg, #6c5ce7, #a29bfe, #00d2a0)',
    backgroundSize: '200% 200%',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    animation: 'gradientShift 4s ease infinite',
  },
  heroSub: {
    fontSize: 18,
    color: 'var(--text-secondary)',
    lineHeight: 1.6,
    maxWidth: 600,
    margin: '0 auto 36px',
  },
  heroCtas: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  primaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    padding: '14px 28px',
    borderRadius: 12,
    background: 'var(--gradient-1)',
    color: '#fff',
    textDecoration: 'none',
    fontWeight: 600,
    fontSize: 15,
    transition: 'all 0.2s',
    boxShadow: '0 4px 20px var(--accent-glow)',
  },
  secondaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    padding: '14px 28px',
    borderRadius: 12,
    background: 'var(--bg-tertiary)',
    color: 'var(--text-primary)',
    textDecoration: 'none',
    fontWeight: 600,
    fontSize: 15,
    border: '1px solid var(--border)',
    transition: 'all 0.2s',
  },
  heroVisual: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    zIndex: -1,
    pointerEvents: 'none',
  },
  orb: {
    width: 300,
    height: 300,
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(108,92,231,0.15) 0%, transparent 70%)',
    animation: 'float 6s ease-in-out infinite',
  },
  orbRing: {
    position: 'absolute',
    top: -50,
    left: -50,
    width: 400,
    height: 400,
    borderRadius: '50%',
    border: '1px solid rgba(108,92,231,0.1)',
    animation: 'spin 20s linear infinite',
  },
  orbRing2: {
    position: 'absolute',
    top: -100,
    left: -100,
    width: 500,
    height: 500,
    borderRadius: '50%',
    border: '1px solid rgba(0,210,160,0.06)',
    animation: 'spin 30s linear infinite reverse',
  },
  section: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '60px 24px',
  },
  sectionTitle: {
    fontSize: 32,
    fontWeight: 700,
    textAlign: 'center',
    marginBottom: 12,
    letterSpacing: '-0.02em',
  },
  sectionSub: {
    fontSize: 16,
    color: 'var(--text-secondary)',
    textAlign: 'center',
    maxWidth: 500,
    margin: '0 auto 48px',
    lineHeight: 1.6,
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: 20,
  },
  featureCard: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 16,
    padding: 28,
    transition: 'all 0.3s',
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  featureTitle: {
    fontSize: 17,
    fontWeight: 600,
    marginBottom: 8,
  },
  featureDesc: {
    fontSize: 14,
    color: 'var(--text-secondary)',
    lineHeight: 1.5,
  },
  techGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
    gap: 12,
  },
  techCard: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 12,
    padding: '18px 20px',
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  techName: {
    fontSize: 15,
    fontWeight: 600,
    color: 'var(--accent-light)',
  },
  techDesc: {
    fontSize: 13,
    color: 'var(--text-muted)',
  },
  pipeline: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: 24,
    position: 'relative',
  },
  pipelineItem: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 16,
    padding: 28,
    position: 'relative',
    textAlign: 'center',
  },
  pipelineStep: {
    fontSize: 28,
    fontWeight: 800,
    color: 'var(--accent)',
    marginBottom: 8,
  },
  pipelineTitle: {
    fontSize: 17,
    fontWeight: 600,
    marginBottom: 8,
  },
  pipelineDesc: {
    fontSize: 14,
    color: 'var(--text-secondary)',
    lineHeight: 1.5,
  },
  pipelineArrow: {
    position: 'absolute',
    right: -14,
    top: '50%',
    transform: 'translateY(-50%)',
    zIndex: 1,
  },
}
