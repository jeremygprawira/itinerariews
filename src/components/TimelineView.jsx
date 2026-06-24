import StopCard from './StopCard'

const transportIcons = {
  mrt: '🚇',
  walking: '🚶',
  walk: '🚶',
  car: '🚗',
  ojek: '🛵',
  bus: '🚌',
  taxi: '🚕',
}

function getTransportIcon(mode) {
  const lower = mode.toLowerCase()
  for (const [key, icon] of Object.entries(transportIcons)) {
    if (lower.includes(key)) return icon
  }
  return '🚌'
}

function TransportConnector({ transport }) {
  const icons = transport.mode
    .split(/[+,&]/)
    .map(m => getTransportIcon(m.trim()))
    .join(' ')

  return (
    <div style={styles.connectorRow}>
      <div style={styles.connectorLeft} />
      <div style={styles.connectorPill}>
        <span>{icons}</span>
        <span style={styles.connectorMode}>{transport.mode}</span>
        <span style={styles.connectorDuration}>{transport.duration}</span>
      </div>
      <div style={styles.connectorRight} />
    </div>
  )
}

export default function TimelineView({ stops }) {
  return (
    <div style={styles.container}>
      <div style={styles.spine} />
      {stops.map((stop, index) => {
        const isLeft = index % 2 === 0
        return (
          <div key={stop.id}>
            {/* Transport connector shown above this stop (from previous stop) */}
            {stop.transport && (
              <TransportConnector transport={stop.transport} />
            )}

            <div style={styles.row}>
              {/* Left slot */}
              <div style={styles.left}>
                {isLeft && <StopCard stop={stop} index={index} />}
              </div>

              {/* Centre dot — fixed 32px wide so both sides stay symmetric */}
              <div style={styles.dotCol}>
                <div style={styles.dot} />
              </div>

              {/* Right slot */}
              <div style={styles.right}>
                {!isLeft && <StopCard stop={stop} index={index} />}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

const styles = {
  container: {
    position: 'relative',
    maxWidth: 820,
    margin: '0 auto',
    padding: '40px 24px',
  },
  spine: {
    position: 'absolute',
    left: '50%',
    top: 0,
    bottom: 0,
    width: 2,
    background: 'linear-gradient(to bottom, #FDE8EE, #E8F3E6, #FDE8EE)',
    transform: 'translateX(-50%)',
    borderRadius: 2,
  },
  connectorRow: {
    display: 'grid',
    gridTemplateColumns: '1fr auto 1fr',
    alignItems: 'center',
    marginBottom: '16px',
    marginTop: '-16px',
  },
  connectorLeft: { flex: 1 },
  connectorRight: { flex: 1 },
  connectorPill: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    background: '#fff',
    border: '1.5px dashed #F4A7B9',
    borderRadius: '50px',
    padding: '6px 14px',
    position: 'relative',
    zIndex: 2,
    whiteSpace: 'nowrap',
  },
  connectorMode: {
    fontSize: '0.75rem',
    fontWeight: 700,
    color: '#888',
  },
  connectorDuration: {
    fontSize: '0.72rem',
    fontWeight: 600,
    color: '#F4A7B9',
    background: '#FDE8EE',
    padding: '2px 8px',
    borderRadius: '50px',
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '1fr 32px 1fr',
    alignItems: 'start',
    marginBottom: '32px',
  },
  left: {
    paddingRight: '24px',
  },
  dotCol: {
    display: 'flex',
    justifyContent: 'center',
    paddingTop: '20px',
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: '50%',
    background: '#F4A7B9',
    border: '3px solid #fff',
    boxShadow: '0 0 0 2px #F4A7B9',
    flexShrink: 0,
    position: 'relative',
    zIndex: 1,
  },
  right: {
    paddingLeft: '24px',
  },
}
