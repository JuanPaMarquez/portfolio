/** El pingüino del proyecto "Pingüino creado con solo CSS": saluda, y salta de alegría si está feliz. */
export default function Pinguino({ feliz }: { feliz: boolean }) {
  return (
    <svg className={feliz ? "pinguino feliz" : "pinguino"} viewBox="0 0 320 380" aria-hidden="true">
      <ellipse className="sombra" cx="160" cy="362" rx="104" ry="13" fill="#d96a08" />
      <g className="cuerpo">
        <path className="ala" fill="#7f8b98" d="M74 190C38 184 8 142 18 108c5-16 23-16 32-3 14 22 32 42 48 54Z" />
        <path fill="#7f8b98" d="M244 180c36 14 56 52 46 82-6 15-24 12-30-1-8-20-20-36-34-48Z" />
        <path fill="#ffc02e" d="M84 348c0-20 60-20 60 0 0 16-60 16-60 0ZM176 348c0-20 60-20 60 0 0 16-60 16-60 0Z" />
        <rect x="66" y="140" width="188" height="208" rx="94" fill="#fff" />
        <path fill="#dbe6ee" d="M160 140c52 0 94 42 94 94v20c0 52-42 94-94 94 40-10 62-50 62-104s-22-94-62-104Z" />
        <path fill="#7f8b98" d="M92 164h136c-6 40-34 62-68 62s-62-22-68-62Z" />
        <rect x="60" y="18" width="200" height="178" rx="86" fill="#98a4b0" />
        <path fill="#fff" d="M160 74c18-34 82-26 82 34 0 48-36 74-82 74s-82-26-82-74c0-60 64-68 82-34Z" />
        <path fill="none" stroke="#0d2a3f" strokeWidth="7" strokeLinecap="round" d="M104 112c5-13 23-13 28 0M188 112c5-13 23-13 28 0" />
        <ellipse cx="104" cy="138" rx="14" ry="9" fill="#ffb3c4" />
        <ellipse cx="216" cy="138" rx="14" ry="9" fill="#ffb3c4" />
        <path fill="#ff8a1f" d="M138 130c8-14 36-14 44 0-6 20-38 20-44 0Z" />
        <text x="110" y="276" fill="#0d2a3f" fontSize="34" fontWeight="800" fontFamily="Figtree Variable, sans-serif">I</text>
        <path className="corazon" fill="#7a5cf0" d="M150 284c-34-22-24-44-10-42 6 1 9 5 10 9 1-4 4-8 10-9 14-2 24 20-10 42Z" />
        <text x="160" y="318" textAnchor="middle" fill="#0d2a3f" fontSize="34" fontWeight="800" fontFamily="Figtree Variable, sans-serif">CSS</text>
      </g>
    </svg>
  )
}
