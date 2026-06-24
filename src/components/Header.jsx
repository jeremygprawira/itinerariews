import { useState } from 'react'

const views = [
  { id: 'timeline', label: 'Timeline', icon: '◎' },
  { id: 'map', label: 'Map', icon: '⊕' },
  { id: 'grid', label: 'Grid', icon: '⊞' },
]

export default function Header({ title, date, activeView, onViewChange }) {
  return (
    <header style={styles.header}>
      <div style={styles.titleBlock}>
        <h1 style={styles.title}>{title}</h1>
        <p style={styles.date}>{date}</p>
      </div>
      <div style={styles.tabs}>
        {views.map(v => (
          <button
            key={v.id}
            onClick={() => onViewChange(v.id)}
            style={{
              ...styles.tab,
              ...(activeView === v.id ? styles.tabActive : {}),
            }}
          >
            <span style={styles.tabIcon}>{v.icon}</span>
            <span>{v.label}</span>
          </button>
        ))}
      </div>
    </header>
  )
}

const styles = {
  header: {
    background: '#fff',
    borderBottom: '1px solid #f0e8e0',
    padding: '20px 24px 0',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '16px',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
  },
  titleBlock: {
    textAlign: 'center',
  },
  title: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.8rem',
    color: '#3D3D3D',
    letterSpacing: '-0.01em',
  },
  date: {
    fontSize: '0.85rem',
    color: '#888',
    marginTop: '4px',
    fontWeight: 600,
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
  },
  tabs: {
    display: 'flex',
    gap: '4px',
    background: '#F5F0EB',
    padding: '4px',
    borderRadius: '50px',
    marginBottom: '4px',
  },
  tab: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 20px',
    border: 'none',
    borderRadius: '50px',
    background: 'transparent',
    color: '#888',
    fontFamily: "'Nunito', sans-serif",
    fontWeight: 700,
    fontSize: '0.85rem',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    whiteSpace: 'nowrap',
  },
  tabActive: {
    background: '#fff',
    color: '#F4A7B9',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  },
  tabIcon: {
    fontSize: '1rem',
  },
}
