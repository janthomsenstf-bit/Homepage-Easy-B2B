interface UseCaseCardProps {
  icon: string
  title: string
  erklärung: string
}

export default function UseCaseCard({ icon, title, erklärung }: UseCaseCardProps) {
  return (
    <div style={{
      background: 'white',
      border: '1px solid #E7E2D6',
      borderRadius: '16px',
      padding: '24px',
      textAlign: 'center',
    }}>
      <div style={{ fontSize: '40px', marginBottom: '12px' }}>{icon}</div>
      <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#13233F', margin: '0 0 8px 0' }}>
        {title}
      </h3>
      <p style={{ fontSize: '14px', color: '#3D4A60', margin: 0, lineHeight: '1.6' }}>
        {erklärung}
      </p>
    </div>
  )
}
