import { useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import StopCard from './StopCard'

function makeIcon(index, active) {
  const bg = active ? '#e07a96' : '#F4A7B9'
  return new L.DivIcon({
    html: `<div style="
      width:32px;height:32px;
      background:${bg};
      border:3px solid #fff;
      border-radius:50%;
      box-shadow:0 3px 10px rgba(0,0,0,0.2);
      display:flex;align-items:center;justify-content:center;
      font-family:'Nunito',sans-serif;
      font-size:12px;font-weight:800;color:#fff;
      transition:all 0.2s;
    ">${index + 1}</div>`,
    className: '',
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  })
}

function FitBounds({ stops }) {
  const map = useMap()
  const valid = stops.filter(s => s.coordinates?.length === 2)
  if (valid.length > 0) {
    const bounds = L.latLngBounds(valid.map(s => s.coordinates))
    map.fitBounds(bounds, { padding: [40, 40] })
  }
  return null
}

export default function MapView({ stops }) {
  const [selected, setSelected] = useState(null)
  const validStops = stops.filter(s => s.coordinates?.length === 2)

  const center = validStops.length > 0
    ? validStops[0].coordinates
    : [3.1390, 101.6869]

  return (
    <div style={styles.container}>
      <MapContainer
        center={center}
        zoom={13}
        style={styles.map}
        scrollWheelZoom={true}
        zoomControl={true}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        <FitBounds stops={validStops} />
        {validStops.map((stop, index) => (
          <Marker
            key={stop.id}
            position={stop.coordinates}
            icon={makeIcon(index, selected?.id === stop.id)}
            eventHandlers={{ click: () => setSelected(stop) }}
          >
            <Popup>
              <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 700 }}>
                {stop.place}
              </span>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {selected && (
        <div style={styles.panel}>
          <button style={styles.closeBtn} onClick={() => setSelected(null)}>✕</button>
          <StopCard
            stop={selected}
            index={stops.findIndex(s => s.id === selected.id)}
            compact={true}
          />
        </div>
      )}

      {!selected && (
        <div style={styles.legend}>
          {validStops.map((stop, i) => (
            <button
              key={stop.id}
              style={styles.legendItem}
              onClick={() => setSelected(stop)}
            >
              <span style={styles.legendDot}>{i + 1}</span>
              <div>
                <div style={styles.legendTime}>{stop.time}</div>
                <div style={styles.legendPlace}>{stop.place}</div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

const styles = {
  container: {
    position: 'relative',
    height: 'calc(100vh - 120px)',
    display: 'flex',
  },
  map: {
    flex: 1,
    height: '100%',
    zIndex: 0,
  },
  panel: {
    position: 'absolute',
    bottom: 20,
    left: '50%',
    transform: 'translateX(-50%)',
    width: 'min(380px, 90vw)',
    background: '#fff',
    borderRadius: 16,
    boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
    padding: '16px',
    zIndex: 1000,
    maxHeight: '55%',
    overflowY: 'auto',
  },
  closeBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    background: '#f5f0eb',
    border: 'none',
    borderRadius: '50%',
    width: 28,
    height: 28,
    cursor: 'pointer',
    fontSize: '0.8rem',
    color: '#888',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'Nunito, sans-serif',
    fontWeight: 700,
  },
  legend: {
    position: 'absolute',
    top: 16,
    right: 16,
    background: '#fff',
    borderRadius: 14,
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    padding: '10px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    zIndex: 1000,
    maxWidth: 220,
    maxHeight: 'calc(100% - 32px)',
    overflowY: 'auto',
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '8px 10px',
    borderRadius: 10,
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    textAlign: 'left',
    transition: 'background 0.15s',
    fontFamily: 'Nunito, sans-serif',
  },
  legendDot: {
    width: 28,
    height: 28,
    borderRadius: '50%',
    background: '#F4A7B9',
    color: '#fff',
    fontSize: '0.75rem',
    fontWeight: 800,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  legendTime: {
    fontSize: '0.7rem',
    color: '#888',
    fontWeight: 700,
  },
  legendPlace: {
    fontSize: '0.8rem',
    color: '#3D3D3D',
    fontWeight: 700,
    lineHeight: 1.3,
  },
}
