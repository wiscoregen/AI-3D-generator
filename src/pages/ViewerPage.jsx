import { useState, useRef } from 'react'
import { Eye, Upload, Link as LinkIcon, RotateCw, ZoomIn, Move, Sun, Grid3x3 } from 'lucide-react'
import ModelViewer from '../components/ModelViewer'

const SAMPLE_MODELS = [
  {
    name: 'Astronaut',
    url: 'https://modelviewer.dev/shared-assets/models/Astronaut.glb',
    category: 'Character',
  },
  {
    name: 'Robot',
    url: 'https://modelviewer.dev/shared-assets/models/RobotExpressive.glb',
    category: 'Character',
  },
  {
    name: 'Horse',
    url: 'https://modelviewer.dev/shared-assets/models/Horse.glb',
    category: 'Animal',
  },
  {
    name: 'Damaged Helmet',
    url: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/DamagedHelmet/glTF-Binary/DamagedHelmet.glb',
    category: 'Object',
  },
  {
    name: 'Flight Helmet',
    url: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/FlightHelmet/glTF-Binary/FlightHelmet.glb',
    category: 'Object',
  },
  {
    name: 'Lantern',
    url: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Lantern/glTF-Binary/Lantern.glb',
    category: 'Object',
  },
]

export default function ViewerPage() {
  const [modelUrl, setModelUrl] = useState(SAMPLE_MODELS[0].url)
  const [selectedModel, setSelectedModel] = useState(SAMPLE_MODELS[0].name)
  const [customUrl, setCustomUrl] = useState('')
  const [autoRotate, setAutoRotate] = useState(false)
  const [showGrid, setShowGrid] = useState(true)
  const fileInputRef = useRef(null)

  const handleModelSelect = (model) => {
    setModelUrl(model.url)
    setSelectedModel(model.name)
  }

  const handleCustomUrl = () => {
    if (customUrl.trim()) {
      setModelUrl(customUrl.trim())
      setSelectedModel('Custom Model')
    }
  }

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setModelUrl(url)
    setSelectedModel(file.name)
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Sidebar */}
        <div style={styles.sidebar}>
          <div style={styles.sidebarHeader}>
            <Eye size={20} color="var(--accent-light)" />
            <h2 style={styles.sidebarTitle}>3D Viewer</h2>
          </div>

          {/* Model list */}
          <div style={styles.section}>
            <h3 style={styles.sectionLabel}>Sample Models</h3>
            <div style={styles.modelList}>
              {SAMPLE_MODELS.map((model) => (
                <button
                  key={model.name}
                  style={{
                    ...styles.modelItem,
                    ...(selectedModel === model.name ? styles.modelItemActive : {}),
                  }}
                  onClick={() => handleModelSelect(model)}
                >
                  <div style={styles.modelIcon}>
                    <Eye size={14} />
                  </div>
                  <div>
                    <div style={styles.modelName}>{model.name}</div>
                    <div style={styles.modelCategory}>{model.category}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Custom URL */}
          <div style={styles.section}>
            <h3 style={styles.sectionLabel}>
              <LinkIcon size={13} />
              Load from URL
            </h3>
            <div style={styles.urlRow}>
              <input
                placeholder="Enter GLB/GLTF URL..."
                value={customUrl}
                onChange={(e) => setCustomUrl(e.target.value)}
                style={styles.urlInput}
                onKeyDown={(e) => e.key === 'Enter' && handleCustomUrl()}
              />
              <button style={styles.urlBtn} onClick={handleCustomUrl}>Load</button>
            </div>
          </div>

          {/* File upload */}
          <div style={styles.section}>
            <h3 style={styles.sectionLabel}>
              <Upload size={13} />
              Upload File
            </h3>
            <button
              style={styles.uploadBtn}
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={16} />
              Upload GLB / GLTF
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".glb,.gltf"
              onChange={handleFileUpload}
              style={{ display: 'none' }}
            />
          </div>

          {/* Controls */}
          <div style={styles.section}>
            <h3 style={styles.sectionLabel}>Display Options</h3>
            <div style={styles.controls}>
              <button
                style={{
                  ...styles.controlBtn,
                  ...(autoRotate ? styles.controlBtnActive : {}),
                }}
                onClick={() => setAutoRotate(!autoRotate)}
              >
                <RotateCw size={14} />
                Auto Rotate
              </button>
              <button
                style={{
                  ...styles.controlBtn,
                  ...(showGrid ? styles.controlBtnActive : {}),
                }}
                onClick={() => setShowGrid(!showGrid)}
              >
                <Grid3x3 size={14} />
                Grid
              </button>
            </div>
          </div>

          {/* Help */}
          <div style={styles.helpBox}>
            <h4 style={styles.helpTitle}>Controls</h4>
            <div style={styles.helpItem}>
              <Move size={12} />
              <span>Left drag — Rotate</span>
            </div>
            <div style={styles.helpItem}>
              <ZoomIn size={12} />
              <span>Scroll — Zoom</span>
            </div>
            <div style={styles.helpItem}>
              <Sun size={12} />
              <span>Right drag — Pan</span>
            </div>
          </div>
        </div>

        {/* Viewer */}
        <div style={styles.viewerArea}>
          <ModelViewer
            modelUrl={modelUrl}
            height="100%"
            autoRotate={autoRotate}
            showGrid={showGrid}
          />
          <div style={styles.viewerBadge}>
            <span style={styles.badgeDot} />
            {selectedModel}
          </div>
        </div>
      </div>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    paddingTop: 64,
  },
  container: {
    display: 'grid',
    gridTemplateColumns: '320px 1fr',
    height: 'calc(100vh - 64px)',
  },
  sidebar: {
    background: 'var(--bg-secondary)',
    borderRight: '1px solid var(--border)',
    padding: 20,
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
  },
  sidebarHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    paddingBottom: 16,
    borderBottom: '1px solid var(--border)',
  },
  sidebarTitle: {
    fontSize: 18,
    fontWeight: 700,
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  sectionLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    fontSize: 11,
    fontWeight: 600,
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
  },
  modelList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  modelItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '10px 12px',
    borderRadius: 10,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: 'transparent',
    background: 'transparent',
    cursor: 'pointer',
    textAlign: 'left',
    transition: 'all 0.2s',
    fontFamily: 'inherit',
    color: 'var(--text-primary)',
    width: '100%',
  },
  modelItemActive: {
    background: 'rgba(108, 92, 231, 0.12)',
    borderColor: 'var(--accent)',
  },
  modelIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    background: 'var(--bg-tertiary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--accent-light)',
    flexShrink: 0,
  },
  modelName: {
    fontSize: 14,
    fontWeight: 500,
  },
  modelCategory: {
    fontSize: 12,
    color: 'var(--text-muted)',
  },
  urlRow: {
    display: 'flex',
    gap: 8,
  },
  urlInput: {
    flex: 1,
    padding: '10px 12px',
    borderRadius: 8,
    border: '1px solid var(--border)',
    background: 'var(--bg-tertiary)',
    color: 'var(--text-primary)',
    fontSize: 13,
    outline: 'none',
    fontFamily: 'inherit',
  },
  urlBtn: {
    padding: '10px 16px',
    borderRadius: 8,
    border: 'none',
    background: 'var(--accent)',
    color: '#fff',
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: 'inherit',
  },
  uploadBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: '10px 16px',
    borderRadius: 10,
    border: '1px dashed var(--border-light)',
    background: 'var(--bg-tertiary)',
    color: 'var(--text-secondary)',
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
    fontFamily: 'inherit',
  },
  controls: {
    display: 'flex',
    gap: 8,
  },
  controlBtn: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    padding: '8px 12px',
    borderRadius: 8,
    border: '1px solid var(--border)',
    background: 'var(--bg-tertiary)',
    color: 'var(--text-secondary)',
    fontSize: 12,
    fontWeight: 500,
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'all 0.2s',
  },
  controlBtnActive: {
    borderColor: 'var(--accent)',
    background: 'rgba(108, 92, 231, 0.12)',
    color: 'var(--accent-light)',
  },
  helpBox: {
    padding: 16,
    borderRadius: 10,
    background: 'var(--bg-tertiary)',
    border: '1px solid var(--border)',
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    marginTop: 'auto',
  },
  helpTitle: {
    fontSize: 12,
    fontWeight: 600,
    color: 'var(--text-secondary)',
    marginBottom: 2,
  },
  helpItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: 12,
    color: 'var(--text-muted)',
  },
  viewerArea: {
    position: 'relative',
    background: 'var(--bg-primary)',
  },
  viewerBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '8px 14px',
    borderRadius: 8,
    background: 'rgba(10, 10, 15, 0.8)',
    backdropFilter: 'blur(10px)',
    border: '1px solid var(--border)',
    color: 'var(--text-primary)',
    fontSize: 13,
    fontWeight: 500,
  },
  badgeDot: {
    width: 8,
    height: 8,
    borderRadius: '50%',
    background: 'var(--success)',
  },
}
