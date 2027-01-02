/** Halbrunder Tacho von kalt bis heiß. Rein schmückend, der Text darunter nennt das Ergebnis. */
export default function Tacho({ wert, className }: { wert: number; className?: string }) {
  return (
    <svg viewBox="0 0 220 134" className={className} aria-hidden="true">
      <g fill="none" strokeWidth="18">
        <path d="M20.0 108.0A90 90 0 0 1 59.7 33.4" stroke="#DCD4C2" />
        <path d="M67.7 28.5A90 90 0 0 1 152.3 28.5" stroke="#D9A04A" />
        <path d="M160.3 33.4A90 90 0 0 1 200.0 108.0" stroke="#C4572E" />
      </g>
      <g transform={`rotate(${wert * 1.8 - 90} 110 108)`} fill="#13233F">
        <path d="M105.5 108L110 34L114.5 108Z" />
      </g>
      <circle cx="110" cy="108" r="9" fill="#13233F" />
      <circle cx="110" cy="108" r="3.5" fill="#E3C88E" />
      <g fontSize="12" fill="#5B6473" textAnchor="middle">
        <text x="0" y="129" textAnchor="start">Erste Idee</text>
        <text x="220" y="129" textAnchor="end">Startklar</text>
      </g>
    </svg>
  )
}
