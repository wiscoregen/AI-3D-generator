import { NavLink } from 'react-router-dom'
import { Box, Sparkles, Eye, Layout } from 'lucide-react'

const navItems = [
  { to: '/', icon: Layout, label: 'Home' },
  { to: '/generate', icon: Sparkles, label: 'AI Generator' },
  { to: '/viewer', icon: Eye, label: '3D Viewer' },
  { to: '/gallery', icon: Box, label: 'Gallery' },
]

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <NavLink to="/" style={styles.logo}>
          <div style={styles.logoIcon}>
            <Box size={22} />
          </div>
          <span style={styles.logoText}>AI 3D Studio</span>
        </NavLink>

        <div style={styles.links}>
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              style={({ isActive }) => ({
                ...styles.link,
                ...(isActive ? styles.activeLink : {}),
              })}
            >
              <Icon size={16} />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  )
}

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: 64,
    background: 'rgba(10, 10, 15, 0.85)',
    backdropFilter: 'blur(20px)',
    borderBottom: '1px solid var(--border)',
    zIndex: 1000,
    display: 'flex',
    alignItems: 'center',
  },
  container: {
    width: '100%',
    maxWidth: 1400,
    margin: '0 auto',
    padding: '0 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    textDecoration: 'none',
    color: 'var(--text-primary)',
  },
  logoIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    background: 'var(--gradient-1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
  },
  logoText: {
    fontSize: 18,
    fontWeight: 700,
    letterSpacing: '-0.02em',
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
  },
  link: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '8px 16px',
    borderRadius: 8,
    textDecoration: 'none',
    color: 'var(--text-secondary)',
    fontSize: 14,
    fontWeight: 500,
    transition: 'all 0.2s',
  },
  activeLink: {
    color: 'var(--accent-light)',
    background: 'rgba(108, 92, 231, 0.12)',
  },
}
