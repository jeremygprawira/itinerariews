import { useState } from 'react'
import Header from './components/Header'
import TimelineView from './components/TimelineView'
import MapView from './components/MapView'
import GridView from './components/GridView'
import itinerary from './data/itinerary.json'
import 'leaflet/dist/leaflet.css'

export default function App() {
  const [view, setView] = useState('timeline')

  return (
    <div style={styles.app}>
      <Header
        title={itinerary.title}
        date={itinerary.date}
        activeView={view}
        onViewChange={setView}
      />
      <main style={styles.main}>
        {view === 'timeline' && <TimelineView stops={itinerary.stops} />}
        {view === 'map' && <MapView stops={itinerary.stops} />}
        {view === 'grid' && <GridView stops={itinerary.stops} />}
      </main>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 640px) {
          .timeline-row { flex-direction: column !important; }
        }
      `}</style>
    </div>
  )
}

const styles = {
  app: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    background: 'var(--cream)',
  },
  main: {
    flex: 1,
  },
}
