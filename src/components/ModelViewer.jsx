import { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows, useGLTF, Center, Grid, Html } from '@react-three/drei'

function Model({ url, autoRotate }) {
  const { scene } = useGLTF(url)
  const ref = useRef()

  useFrame((_, delta) => {
    if (autoRotate && ref.current) {
      ref.current.rotation.y += delta * 0.3
    }
  })

  return (
    <Center>
      <primitive ref={ref} object={scene} />
    </Center>
  )
}

function LoadingSpinner() {
  return (
    <Html center>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 12,
      }}>
        <div style={{
          width: 40,
          height: 40,
          border: '3px solid var(--border)',
          borderTopColor: 'var(--accent)',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
        }} />
        <span style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Loading model...</span>
      </div>
    </Html>
  )
}

function ErrorFallback({ error }) {
  return (
    <Html center>
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--error)',
        borderRadius: 12,
        padding: '20px 24px',
        color: 'var(--error)',
        fontSize: 14,
        maxWidth: 300,
        textAlign: 'center',
      }}>
        Failed to load model: {error?.message || 'Unknown error'}
      </div>
    </Html>
  )
}

export default function ModelViewer({
  modelUrl,
  height = '100%',
  autoRotate = false,
  showGrid = true,
  background = '#0a0a0f',
}) {
  const [error, setError] = useState(null)

  if (!modelUrl) {
    return (
      <div style={{
        height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background,
        borderRadius: 16,
        border: '1px solid var(--border)',
        color: 'var(--text-muted)',
        fontSize: 14,
      }}>
        No model loaded
      </div>
    )
  }

  return (
    <div style={{ height, borderRadius: 16, overflow: 'hidden', position: 'relative' }}>
      <Canvas
        camera={{ position: [3, 2, 5], fov: 45 }}
        style={{ background }}
        gl={{ antialias: true, alpha: true }}
        onError={(e) => setError(e)}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
        <directionalLight position={[-5, 5, -5]} intensity={0.3} />

        <Suspense fallback={<LoadingSpinner />}>
          {error ? (
            <ErrorFallback error={error} />
          ) : (
            <Model url={modelUrl} autoRotate={autoRotate} />
          )}
        </Suspense>

        {showGrid && (
          <Grid
            position={[0, -0.01, 0]}
            args={[20, 20]}
            cellSize={0.5}
            cellThickness={0.5}
            cellColor="#2a2a40"
            sectionSize={2}
            sectionThickness={1}
            sectionColor="#3a3a55"
            fadeDistance={15}
            fadeStrength={1}
            infiniteGrid
          />
        )}

        <ContactShadows
          position={[0, -0.01, 0]}
          opacity={0.4}
          scale={10}
          blur={2}
          far={4}
        />

        <Environment preset="city" />
        <OrbitControls
          makeDefault
          enablePan
          enableZoom
          enableRotate
          minDistance={1}
          maxDistance={20}
          autoRotate={false}
        />
      </Canvas>
    </div>
  )
}
