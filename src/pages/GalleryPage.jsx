import { useState } from 'react'
import { Box, Sparkles, Eye, X, Download } from 'lucide-react'
import ModelViewer from '../components/ModelViewer'

const GALLERY_ITEMS = [
  {
    id: 1,
    name: 'Astronaut',
    prompt: 'A NASA astronaut in full space suit',
    modelUrl: 'https://modelviewer.dev/shared-assets/models/Astronaut.glb',
    category: 'Character',
    style: 'Realistic',
    color: '#6c5ce7',
  },
  {
    id: 2,
    name: 'Expressive Robot',
    prompt: 'A cute expressive robot with animated joints',
    modelUrl: 'https://modelviewer.dev/shared-assets/models/RobotExpressive.glb',
    category: 'Character',
    style: 'Cartoon',
    color: '#00d2a0',
  },
  {
    id: 3,
    name: 'Damaged Helmet',
    prompt: 'A battle-worn sci-fi helmet with scratches and dents',
    modelUrl: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/DamagedHelmet/glTF-Binary/DamagedHelmet.glb',
    category: 'Equipment',
    style: 'PBR',
    color: '#ffa726',
  },
  {
    id: 4,
    name: 'Flight Helmet',
    prompt: 'A vintage military flight helmet with goggles',
    modelUrl: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/FlightHelmet/glTF-Binary/FlightHelmet.glb',
    category: 'Equipment',
    style: 'Realistic',
    color: '#a29bfe',
  },
  {
    id: 5,
    name: 'Horse',
    prompt: 'A galloping horse in dynamic pose',
    modelUrl: 'https://modelviewer.dev/shared-assets/models/Horse.glb',
    category: 'Animal',
    style: 'Realistic',
    color: '#ff7675',
  },
  {
    id: 6,
    name: 'Lantern',
    prompt: 'An antique brass lantern with glass panels',
    modelUrl: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Lantern/glTF-Binary/Lantern.glb',
    category: 'Object',
    style: 'PBR',
    color: '#fdcb6e',
  },
  {
    id: 7,
    name: 'Water Bottle',
    prompt: 'A clear plastic water bottle with label',
    modelUrl: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/WaterBottle/glTF-Binary/WaterBottle.glb',
    category: 'Object',
    style: 'PBR',
    color: '#74b9ff',
  },
  {
    id: 8,
    name: 'Avocado',
    prompt: 'A realistic halved avocado with pit',
    modelUrl: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Avocado/glTF-Binary/Avocado.glb',
    category: 'Food',
    style: 'Realistic',
    color: '#55efc4',
  },
  {
    id: 9,
    name: 'Barramundi Fish',
    prompt: 'A barramundi fish with detailed scales',
    modelUrl: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/BarramundiFish/glTF-Binary/BarramundiFish.glb',
    category: 'Animal',
    style: 'PBR',
    color: '#0984e3',
  },
]

const CATEGORIES = ['All', ...new Set(GALLERY_ITEMS.map(i => i.category))]

export default function GalleryPage() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered = filter === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(i => i.category === filter)

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>
            <Box size={28} />
            AI 3D Model Gallery
          </h1>
          <p style={styles.subtitle}>
            Browse AI-generated 3D models. Click any card to view in the interactive 3D viewer.
          </p>
        </div>

        {/* Filters */}
        <div style={styles.filters}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              style={{
                ...styles.filterBtn,
                ...(filter === cat ? styles.filterBtnActive : {}),
              }}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid — uses placeholder cards, 3D only in lightbox */}
        <div style={styles.grid}>
          {filtered.map((item) => (
            <div
              key={item.id}
              className="gallery-card"
              style={styles.card}
              onClick={() => setSelected(item)}
            >
              <div style={{
                ...styles.cardPreview,
                background: `linear-gradient(135deg, ${item.color}22 0%, ${item.color}08 100%)`,
              }}>
                <div style={{
                  ...styles.cardIconBg,
                  background: `${item.color}20`,
                  color: item.color,
                }}>
                  <Box size={36} />
                </div>
                <div className="card-overlay" style={styles.cardOverlay}>
                  <Eye size={18} />
                  <span>Click to view in 3D</span>
                </div>
              </div>
              <div style={styles.cardContent}>
                <h3 style={styles.cardTitle}>{item.name}</h3>
                <p style={styles.cardPrompt}>
                  <Sparkles size={12} style={{ flexShrink: 0, marginTop: 2 }} />
                  {item.prompt}
                </p>
                <div style={styles.cardTags}>
                  <span style={styles.tag}>{item.category}</span>
                  <span style={styles.tag}>{item.style}</span>
                  <span style={styles.tag}>GLB</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info box */}
        <div style={styles.infoBox}>
          <Sparkles size={20} color="var(--accent-light)" style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <h3 style={styles.infoTitle}>How This Gallery Works</h3>
            <p style={styles.infoDesc}>
              Each model demonstrates the full AI-to-3D pipeline. Text prompts are sent
              to AI generation APIs (Meshy, Tripo), which create textured 3D models. Click any card
              to open the interactive Three.js viewer with orbit controls, environment lighting, and PBR materials.
            </p>
          </div>
        </div>
      </div>

      {/* Lightbox — only renders ONE 3D viewer at a time */}
      {selected && (
        <div style={styles.lightbox} onClick={() => setSelected(null)}>
          <div style={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <button style={styles.closeBtn} onClick={() => setSelected(null)}>
              <X size={20} />
            </button>
            <div style={styles.lightboxViewer}>
              <ModelViewer
                modelUrl={selected.modelUrl}
                height="100%"
                autoRotate={true}
                showGrid={true}
              />
            </div>
            <div style={styles.lightboxInfo}>
              <h2 style={styles.lightboxTitle}>{selected.name}</h2>
              <div style={styles.lightboxMeta}>
                <span style={styles.lightboxPrompt}>
                  <Sparkles size={14} />
                  {selected.prompt}
                </span>
              </div>
              <div style={styles.lightboxTags}>
                <span style={styles.tag}>{selected.category}</span>
                <span style={styles.tag}>{selected.style}</span>
                <span style={styles.tag}>GLB Format</span>
              </div>
              <div style={styles.lightboxActions}>
                <a
                  href={selected.modelUrl}
                  download
                  style={styles.actionBtn}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download size={16} />
                  Download GLB
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    paddingTop: 64,
  },
  container: {
    maxWidth: 1400,
    margin: '0 auto',
    padding: '40px 24px',
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: 800,
    letterSpacing: '-0.02em',
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'var(--text-secondary)',
    lineHeight: 1.5,
  },
  filters: {
    display: 'flex',
    gap: 8,
    marginBottom: 32,
    flexWrap: 'wrap',
  },
  filterBtn: {
    padding: '8px 18px',
    borderRadius: 20,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: 'var(--border)',
    background: 'var(--bg-card)',
    color: 'var(--text-secondary)',
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all 0.2s',
    fontFamily: 'inherit',
  },
  filterBtnActive: {
    borderColor: 'var(--accent)',
    background: 'rgba(108, 92, 231, 0.15)',
    color: 'var(--accent-light)',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: 20,
    marginBottom: 48,
  },
  card: {
    background: 'var(--bg-card)',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: 'var(--border)',
    borderRadius: 16,
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'transform 0.3s, border-color 0.3s',
  },
  cardPreview: {
    height: 200,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  cardIconBg: {
    width: 80,
    height: 80,
    borderRadius: 20,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'rgba(10, 10, 15, 0.7)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    opacity: 0,
    transition: 'opacity 0.3s',
    color: 'var(--text-primary)',
    fontSize: 14,
    fontWeight: 500,
  },
  cardContent: {
    padding: 20,
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 600,
  },
  cardPrompt: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 6,
    fontSize: 13,
    color: 'var(--text-muted)',
    lineHeight: 1.4,
  },
  cardTags: {
    display: 'flex',
    gap: 6,
    marginTop: 4,
  },
  tag: {
    padding: '4px 10px',
    borderRadius: 6,
    background: 'var(--bg-tertiary)',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: 'var(--border)',
    fontSize: 11,
    fontWeight: 500,
    color: 'var(--text-secondary)',
  },
  infoBox: {
    display: 'flex',
    gap: 16,
    padding: 24,
    borderRadius: 16,
    background: 'var(--bg-card)',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: 'var(--border)',
    alignItems: 'flex-start',
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: 600,
    marginBottom: 6,
  },
  infoDesc: {
    fontSize: 14,
    color: 'var(--text-secondary)',
    lineHeight: 1.6,
  },
  lightbox: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0, 0, 0, 0.85)',
    backdropFilter: 'blur(10px)',
    zIndex: 2000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  lightboxContent: {
    background: 'var(--bg-secondary)',
    borderRadius: 20,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: 'var(--border)',
    width: '100%',
    maxWidth: 900,
    maxHeight: '90vh',
    overflow: 'hidden',
    position: 'relative',
  },
  closeBtn: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 10,
    width: 40,
    height: 40,
    borderRadius: 10,
    border: 'none',
    background: 'rgba(10, 10, 15, 0.8)',
    color: 'var(--text-primary)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lightboxViewer: {
    height: 450,
  },
  lightboxInfo: {
    padding: 28,
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  lightboxTitle: {
    fontSize: 24,
    fontWeight: 700,
  },
  lightboxMeta: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  lightboxPrompt: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: 14,
    color: 'var(--text-secondary)',
  },
  lightboxTags: {
    display: 'flex',
    gap: 8,
  },
  lightboxActions: {
    display: 'flex',
    gap: 12,
    marginTop: 8,
  },
  actionBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    padding: '10px 20px',
    borderRadius: 10,
    background: 'var(--gradient-1)',
    color: '#fff',
    textDecoration: 'none',
    fontSize: 14,
    fontWeight: 600,
  },
}
