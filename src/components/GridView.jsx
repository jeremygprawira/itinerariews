import StopCard from './StopCard'

export default function GridView({ stops }) {
  return (
    <div style={styles.container}>
      <div style={styles.grid}>
        {stops.map((stop, index) => (
          <div key={stop.id} style={styles.item}>
            <StopCard stop={stop} index={index} />
          </div>
        ))}
      </div>
    </div>
  )
}

const styles = {
  container: {
    maxWidth: 900,
    margin: '0 auto',
    padding: '32px 24px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '20px',
  },
  item: {
    animation: 'fadeInUp 0.3s ease both',
  },
}
