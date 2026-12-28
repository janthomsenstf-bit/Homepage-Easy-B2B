interface EventCardProps {
  icon: string
  name: string
  beschreibung: string
  status: string
  href?: string
}

export default function EventCard({ icon, name, beschreibung, status, href }: EventCardProps) {
  const statusColor = status === 'Aktiv' ? '#2E7D5B' : '#B8A57E'
  
  return (
    <div style={{
      background: 'white',
      border: '1px solid #E7E2D6',
      borderRadius: '16px',
      padding: '24px',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
        <div style={{ fontSize: '32px' }}>{icon}</div>
        <span style={{
          fontSize: '11px',
          fontWeight: '600',
          color: statusColor,
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}>
          {status}
        </span>
      </div>
      <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#13233F', margin: '0 0 8px 0' }}>
        {name}
      </h3>
      <p style={{ fontSize: '14px', color: '#3D4A60', margin: 0, lineHeight: '1.6' }}>
        {beschreibung}
      </p>
    </div>
  )
}
