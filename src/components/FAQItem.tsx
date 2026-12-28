'use client'

import { useState } from 'react'

interface FAQItemProps {
  frage: string
  antwort: string
  defaultOpen?: boolean
}

export default function FAQItem({ frage, antwort, defaultOpen = false }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div style={{
      border: '1px solid #E7E2D6',
      borderRadius: '16px',
      overflow: 'hidden',
    }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%',
          padding: '20px',
          background: 'white',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '15px',
          fontWeight: '600',
          color: '#13233F',
          transition: 'all 0.2s ease',
        }}
        onMouseEnter={(e) => e.currentTarget.style.background = '#FBFAF7'}
        onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
      >
        {frage}
        <span style={{
          display: 'inline-block',
          transition: 'transform 0.2s ease',
          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
        }}>
          ▼
        </span>
      </button>

      {isOpen && (
        <div style={{
          padding: '20px',
          background: '#FBFAF7',
          borderTop: '1px solid #E7E2D6',
          fontSize: '14px',
          color: '#3D4A60',
          lineHeight: '1.6',
        }}>
          {antwort}
        </div>
      )}
    </div>
  )
}
