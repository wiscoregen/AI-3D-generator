import { useState, useCallback } from 'react'
import { Sparkles, Image, Type, Loader, AlertCircle, CheckCircle, Download, RotateCw, Settings, Key } from 'lucide-react'
import ModelViewer from '../components/ModelViewer'
import { createTextTo3D, pollTaskUntilComplete } from '../api/meshyApi'

const ART_STYLES = [
  { value: 'realistic', label: 'Realistic' },
  { value: 'cartoon', label: 'Cartoon' },
  { value: 'low-poly', label: 'Low Poly' },
  { value: 'sculpture', label: 'Sculpture' },
  { value: 'pbr', label: 'PBR' },
]

const SAMPLE_PROMPTS = [
  'A medieval knight sword with ornate handle',
  'A cute cartoon dragon sitting down',
  'A modern office chair with wheels',
  'A treasure chest overflowing with gold coins',
  'A sci-fi space helmet with visor',
  'A potted succulent plant',
  'A vintage camera from the 1960s',
  'A crystal potion bottle with cork',
]

// Demo models for when no API key is provided
const DEMO_MODELS = [
  {
    prompt: 'A medieval sword',
    modelUrl: 'https://modelviewer.dev/shared-assets/models/Astronaut.glb',
    thumbnail: null,
  },
]

export default function GeneratorPage() {
  const [mode, setMode] = useState('text') // 'text' or 'image'
  const [prompt, setPrompt] = useState('')
  const [artStyle, setArtStyle] = useState('realistic')
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('meshy_api_key') || '')
  const [showApiKey, setShowApiKey] = useState(false)
  const [status, setStatus] = useState('idle') // idle, generating, success, error
  const [progress, setProgress] = useState(0)
  const [statusText, setStatusText] = useState('')
  const [resultUrl, setResultUrl] = useState(null)
  const [error, setError] = useState(null)

  const handleApiKeyChange = (val) => {
    setApiKey(val)
    localStorage.setItem('meshy_api_key', val)
  }

  const handleImageUpload = useCallback((e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setImageFile(file)
    const reader = new FileReader()
    reader.onload = (ev) => setImagePreview(ev.target.result)
    reader.readAsDataURL(file)
  }, [])

  const handleGenerate = async () => {
    if (!apiKey) {
      // Demo mode - show a sample model
      setStatus('generating')
      setStatusText('Running in demo mode (no API key)...')
      setProgress(0)

      // Simulate progress
      for (let i = 0; i <= 100; i += 10) {
        await new Promise(r => setTimeout(r, 300))
        setProgress(i)
        if (i < 30) setStatusText('Initializing AI model...')
        else if (i < 60) setStatusText('Generating 3D geometry...')
        else if (i < 90) setStatusText('Applying textures...')
        else setStatusText('Finalizing model...')
      }

      setResultUrl('https://modelviewer.dev/shared-assets/models/Astronaut.glb')
      setStatus('success')
      setStatusText('Demo model loaded! Add your Meshy API key for real generation.')
      return
    }

    if (mode === 'text' && !prompt.trim()) {
      setError('Please enter a text prompt')
      return
    }

    setStatus('generating')
    setProgress(0)
    setError(null)
    setResultUrl(null)
    setStatusText('Submitting to Meshy AI...')

    try {
      const task = await createTextTo3D(apiKey, prompt, { art_style: artStyle })
      setStatusText('Processing... AI is generating your 3D model')

      const result = await pollTaskUntilComplete(apiKey, task.result, (update) => {
        setProgress(update.progress || 0)
        if (update.progress < 30) setStatusText('AI is analyzing your prompt...')
        else if (update.progress < 60) setStatusText('Generating 3D geometry...')
        else if (update.progress < 90) setStatusText('Applying textures and materials...')
        else setStatusText('Finalizing your 3D model...')
      })

      const glbUrl = result.model_urls?.glb
      if (glbUrl) {
        setResultUrl(glbUrl)
        setStatus('success')
        setStatusText('3D model generated successfully!')
      } else {
        throw new Error('No GLB model URL in response')
      }
    } catch (err) {
      setError(err.message)
      setStatus('error')
      setStatusText('')
    }
  }

  const handleReset = () => {
    setStatus('idle')
    setProgress(0)
    setStatusText('')
    setResultUrl(null)
    setError(null)
  }

  const useSamplePrompt = () => {
    const random = SAMPLE_PROMPTS[Math.floor(Math.random() * SAMPLE_PROMPTS.length)]
    setPrompt(random)
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Left panel - Controls */}
        <div style={styles.controlPanel}>
          <div style={styles.panelHeader}>
            <Sparkles size={20} color="var(--accent-light)" />
            <h2 style={styles.panelTitle}>AI 3D Generator</h2>
          </div>

          {/* API Key */}
          <div style={styles.fieldGroup}>
            <div style={styles.fieldLabel}>
              <Key size={14} />
              <span>Meshy API Key</span>
              <button
                style={styles.toggleBtn}
                onClick={() => setShowApiKey(!showApiKey)}
              >
                {showApiKey ? 'Hide' : 'Show'}
              </button>
            </div>
            {showApiKey && (
              <input
                type="password"
                placeholder="Enter your Meshy AI API key (optional for demo)"
                value={apiKey}
                onChange={(e) => handleApiKeyChange(e.target.value)}
                style={styles.input}
              />
            )}
            {!apiKey && (
              <p style={styles.hint}>
                No API key? No problem — demo mode will show a sample model.
                Get a free key at meshy.ai
              </p>
            )}
          </div>

          {/* Mode toggle */}
          <div style={styles.modeToggle}>
            <button
              style={{ ...styles.modeBtn, ...(mode === 'text' ? styles.modeBtnActive : {}) }}
              onClick={() => setMode('text')}
            >
              <Type size={16} />
              Text to 3D
            </button>
            <button
              style={{ ...styles.modeBtn, ...(mode === 'image' ? styles.modeBtnActive : {}) }}
              onClick={() => setMode('image')}
            >
              <Image size={16} />
              Image to 3D
            </button>
          </div>

          {/* Text mode */}
          {mode === 'text' && (
            <>
              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>
                  <Type size={14} />
                  <span>Text Prompt</span>
                </label>
                <textarea
                  placeholder="Describe the 3D model you want to generate..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  style={styles.textarea}
                  rows={4}
                />
                <button style={styles.sampleBtn} onClick={useSamplePrompt}>
                  <RotateCw size={12} />
                  Try a sample prompt
                </button>
              </div>

              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>
                  <Settings size={14} />
                  <span>Art Style</span>
                </label>
                <div style={styles.styleGrid}>
                  {ART_STYLES.map((s) => (
                    <button
                      key={s.value}
                      style={{
                        ...styles.styleBtn,
                        ...(artStyle === s.value ? styles.styleBtnActive : {}),
                      }}
                      onClick={() => setArtStyle(s.value)}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Image mode */}
          {mode === 'image' && (
            <div style={styles.fieldGroup}>
              <label style={styles.fieldLabel}>
                <Image size={14} />
                <span>Upload Image</span>
              </label>
              <div
                style={styles.dropzone}
                onClick={() => document.getElementById('image-upload').click()}
              >
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" style={styles.previewImg} />
                ) : (
                  <>
                    <Image size={32} color="var(--text-muted)" />
                    <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
                      Click to upload an image
                    </p>
                    <p style={{ color: 'var(--text-muted)', fontSize: 12 }}>
                      PNG, JPG up to 10MB
                    </p>
                  </>
                )}
              </div>
              <input
                id="image-upload"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                style={{ display: 'none' }}
              />
            </div>
          )}

          {/* Progress */}
          {status === 'generating' && (
            <div style={styles.progressSection}>
              <div style={styles.progressBar}>
                <div
                  style={{
                    ...styles.progressFill,
                    width: `${progress}%`,
                  }}
                />
              </div>
              <div style={styles.progressInfo}>
                <Loader size={14} style={{ animation: 'spin 1s linear infinite' }} />
                <span>{statusText}</span>
                <span>{progress}%</span>
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div style={styles.errorBox}>
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          {/* Success */}
          {status === 'success' && (
            <div style={styles.successBox}>
              <CheckCircle size={16} />
              <span>{statusText}</span>
            </div>
          )}

          {/* Generate button */}
          <button
            style={{
              ...styles.generateBtn,
              opacity: status === 'generating' ? 0.7 : 1,
              cursor: status === 'generating' ? 'not-allowed' : 'pointer',
            }}
            onClick={status === 'success' ? handleReset : handleGenerate}
            disabled={status === 'generating'}
          >
            {status === 'generating' ? (
              <>
                <Loader size={18} style={{ animation: 'spin 1s linear infinite' }} />
                Generating...
              </>
            ) : status === 'success' ? (
              <>
                <RotateCw size={18} />
                Generate Another
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Generate 3D Model
              </>
            )}
          </button>

          {/* Download */}
          {resultUrl && (
            <a
              href={resultUrl}
              download="model.glb"
              style={styles.downloadBtn}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download size={16} />
              Download GLB
            </a>
          )}
        </div>

        {/* Right panel - 3D Viewer */}
        <div style={styles.viewerPanel}>
          <ModelViewer
            modelUrl={resultUrl}
            height="100%"
            autoRotate={status === 'success'}
            showGrid={true}
          />
          {!resultUrl && status === 'idle' && (
            <div style={styles.viewerPlaceholder}>
              <div style={styles.placeholderIcon}>
                <Box size={48} color="var(--border-light)" />
              </div>
              <h3 style={styles.placeholderTitle}>Your 3D model will appear here</h3>
              <p style={styles.placeholderDesc}>
                Enter a prompt and click Generate to create a 3D model using AI
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Box(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={props.size || 24} height={props.size || 24} viewBox="0 0 24 24" fill="none" stroke={props.color || 'currentColor'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/>
      <path d="m3.3 7 8.7 5 8.7-5"/>
      <path d="M12 22V12"/>
    </svg>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    paddingTop: 64,
  },
  container: {
    display: 'grid',
    gridTemplateColumns: '420px 1fr',
    height: 'calc(100vh - 64px)',
  },
  controlPanel: {
    background: 'var(--bg-secondary)',
    borderRight: '1px solid var(--border)',
    padding: 24,
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
  },
  panelHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  panelTitle: {
    fontSize: 20,
    fontWeight: 700,
    letterSpacing: '-0.02em',
  },
  fieldGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  fieldLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    fontSize: 13,
    fontWeight: 600,
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  toggleBtn: {
    marginLeft: 'auto',
    background: 'none',
    border: 'none',
    color: 'var(--accent-light)',
    cursor: 'pointer',
    fontSize: 12,
    fontWeight: 500,
    padding: 0,
  },
  input: {
    width: '100%',
    padding: '12px 14px',
    borderRadius: 10,
    border: '1px solid var(--border)',
    background: 'var(--bg-tertiary)',
    color: 'var(--text-primary)',
    fontSize: 14,
    outline: 'none',
    fontFamily: 'inherit',
    transition: 'border-color 0.2s',
  },
  hint: {
    fontSize: 12,
    color: 'var(--text-muted)',
    lineHeight: 1.4,
  },
  textarea: {
    width: '100%',
    padding: '12px 14px',
    borderRadius: 10,
    border: '1px solid var(--border)',
    background: 'var(--bg-tertiary)',
    color: 'var(--text-primary)',
    fontSize: 14,
    outline: 'none',
    fontFamily: 'inherit',
    resize: 'vertical',
    lineHeight: 1.5,
  },
  sampleBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    background: 'none',
    border: 'none',
    color: 'var(--accent-light)',
    fontSize: 12,
    fontWeight: 500,
    cursor: 'pointer',
    padding: 0,
    alignSelf: 'flex-start',
  },
  modeToggle: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 4,
    padding: 4,
    borderRadius: 12,
    background: 'var(--bg-tertiary)',
    border: '1px solid var(--border)',
  },
  modeBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: '10px 16px',
    borderRadius: 9,
    border: 'none',
    background: 'transparent',
    color: 'var(--text-secondary)',
    fontSize: 14,
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all 0.2s',
    fontFamily: 'inherit',
  },
  modeBtnActive: {
    background: 'var(--accent)',
    color: '#fff',
  },
  styleGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 6,
  },
  styleBtn: {
    padding: '8px 14px',
    borderRadius: 8,
    border: '1px solid var(--border)',
    background: 'var(--bg-tertiary)',
    color: 'var(--text-secondary)',
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all 0.2s',
    fontFamily: 'inherit',
  },
  styleBtnActive: {
    borderColor: 'var(--accent)',
    background: 'rgba(108, 92, 231, 0.15)',
    color: 'var(--accent-light)',
  },
  dropzone: {
    border: '2px dashed var(--border)',
    borderRadius: 12,
    padding: 32,
    textAlign: 'center',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
    transition: 'border-color 0.2s',
  },
  previewImg: {
    maxWidth: '100%',
    maxHeight: 200,
    borderRadius: 8,
    objectFit: 'contain',
  },
  progressSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    background: 'var(--bg-tertiary)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
    background: 'var(--gradient-1)',
    transition: 'width 0.5s ease',
  },
  progressInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: 13,
    color: 'var(--text-secondary)',
  },
  errorBox: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '12px 14px',
    borderRadius: 10,
    background: 'rgba(255, 82, 82, 0.1)',
    border: '1px solid rgba(255, 82, 82, 0.3)',
    color: 'var(--error)',
    fontSize: 13,
  },
  successBox: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '12px 14px',
    borderRadius: 10,
    background: 'rgba(0, 210, 160, 0.1)',
    border: '1px solid rgba(0, 210, 160, 0.3)',
    color: 'var(--success)',
    fontSize: 13,
  },
  generateBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    padding: '14px 24px',
    borderRadius: 12,
    border: 'none',
    background: 'var(--gradient-1)',
    color: '#fff',
    fontSize: 15,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s',
    boxShadow: '0 4px 20px var(--accent-glow)',
    fontFamily: 'inherit',
  },
  downloadBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: '12px 20px',
    borderRadius: 10,
    border: '1px solid var(--success)',
    background: 'rgba(0, 210, 160, 0.1)',
    color: 'var(--success)',
    textDecoration: 'none',
    fontSize: 14,
    fontWeight: 600,
  },
  viewerPanel: {
    position: 'relative',
    background: 'var(--bg-primary)',
  },
  viewerPlaceholder: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  placeholderIcon: {
    width: 96,
    height: 96,
    borderRadius: 24,
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    animation: 'float 4s ease-in-out infinite',
  },
  placeholderTitle: {
    fontSize: 18,
    fontWeight: 600,
    color: 'var(--text-secondary)',
  },
  placeholderDesc: {
    fontSize: 14,
    color: 'var(--text-muted)',
    maxWidth: 300,
    textAlign: 'center',
    lineHeight: 1.5,
  },
}
