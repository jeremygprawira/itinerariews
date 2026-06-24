import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'

const linkIcons = {
  tiktok: '♪',
  instagram: '◈',
  youtube: '▶',
  'google maps': '⊕',
  maps: '⊕',
  website: '◉',
}

function getLinkIcon(label) {
  const key = label.toLowerCase()
  for (const [k, v] of Object.entries(linkIcons)) {
    if (key.includes(k)) return v
  }
  return '↗'
}

const customIcon = new L.DivIcon({
  html: `<div style="
    width:18px;height:18px;
    background:#F4A7B9;
    border:3px solid #fff;
    border-radius:50%;
    box-shadow:0 2px 6px rgba(0,0,0,0.2);
  "></div>`,
  className: '',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
})

export default function StopCard({ stop, index, compact = false }) {
  const hasMap = stop.coordinates && stop.coordinates.length === 2
  const hasLinks = stop.links && stop.links.length > 0
  const hasPhoto = stop.photo && stop.photo.trim() !== ''
  const hasNote = stop.note && stop.note.trim() !== ''

  return (
    <div style={{ ...styles.card, ...(compact ? styles.cardCompact : {}) }}>
      <div style={styles.topRow}>
        <span style={styles.timeBadge}>{stop.time}</span>
        <span style={styles.stopNumber}>#{String(index + 1).padStart(2, '0')}</span>
      </div>

      <h3 style={styles.place}>{stop.place}</h3>

      {hasPhoto && (
        <img
          src={stop.photo}
          alt={stop.place}
          style={styles.photo}
          onError={e => { e.target.style.display = 'none' }}
        />
      )}

      {hasNote && <p style={styles.note}>{stop.note}</p>}

      {hasMap && !compact && (
        <div style={styles.mapWrapper}>
          <MapContainer
            center={stop.coordinates}
            zoom={15}
            style={styles.map}
            scrollWheelZoom={false}
            dragging={false}
            zoomControl={false}
            attributionControl={false}
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <Marker position={stop.coordinates} icon={customIcon}>
              <Popup>{stop.place}</Popup>
            </Marker>
          </MapContainer>
        </div>
      )}

      {hasLinks && (
        <div style={styles.links}>
          {stop.links.map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              style={styles.linkChip}
            >
              <span>{getLinkIcon(link.label)}</span>
              <span>{link.label}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

const styles = {
  card: {
    background: '#fff',
    borderRadius: 16,
    padding: '20px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    transition: 'box-shadow 0.2s ease',
  },
  cardCompact: {
    padding: '14px',
    gap: '8px',
  },
  topRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timeBadge: {
    background: '#FDE8EE',
    color: '#e07a96',
    fontWeight: 800,
    fontSize: '0.75rem',
    padding: '4px 12px',
    borderRadius: '50px',
    letterSpacing: '0.03em',
  },
  stopNumber: {
    fontSize: '0.7rem',
    color: '#ccc',
    fontWeight: 700,
    letterSpacing: '0.05em',
  },
  place: {
    fontSize: '1.05rem',
    fontWeight: 800,
    color: '#3D3D3D',
    lineHeight: 1.3,
  },
  photo: {
    width: '100%',
    borderRadius: 10,
    objectFit: 'cover',
    maxHeight: 200,
  },
  note: {
    fontSize: '0.875rem',
    color: '#666',
    fontStyle: 'italic',
    lineHeight: 1.6,
  },
  mapWrapper: {
    borderRadius: 10,
    overflow: 'hidden',
    border: '1px solid #f0e8e0',
  },
  map: {
    height: 140,
    width: '100%',
  },
  links: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
    marginTop: '4px',
  },
  linkChip: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    padding: '5px 12px',
    borderRadius: '50px',
    background: '#E8F3E6',
    color: '#5a8f52',
    fontSize: '0.78rem',
    fontWeight: 700,
    textDecoration: 'none',
    transition: 'background 0.15s ease',
  },
}
