import { useEffect, useRef } from "react";

/** El gato del proyecto "Gato creado con solo CSS": sigue el cursor con la mirada. */
export default function Gato() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const mirar = (e: PointerEvent) => {
      const gato = ref.current;
      if (!gato) return;
      const caja = gato.getBoundingClientRect();
      const dx = e.clientX - (caja.left + caja.width / 2);
      const dy = e.clientY - (caja.top + caja.height / 2);
      const distancia = Math.hypot(dx, dy) || 1;
      const fuerza = Math.min(distancia / 25, 7);
      gato.style.setProperty("--mx", `${(dx / distancia) * fuerza}px`);
      gato.style.setProperty("--my", `${(dy / distancia) * fuerza}px`);
    };
    window.addEventListener("pointermove", mirar, { passive: true });
    return () => window.removeEventListener("pointermove", mirar);
  }, []);

  return (
    <svg ref={ref} className="gato" viewBox="0 0 220 190" aria-hidden="true">
      <path fill="#5d6068" d="M14 8 84 40 32 92ZM206 8 136 40 188 92Z" />
      <path fill="#4a4780" d="M28 24 68 44 38 74ZM192 24 152 44 182 74Z" />
      <rect x="20" y="28" width="180" height="162" rx="78" fill="#6d7079" />
      <path fill="#5d6068" d="M122 28c43 0 78 35 78 78v6c0 43-35 78-78 78h-12c52-6 72-40 72-84s-24-72-60-78Z" />
      <g className="ojos">
        <ellipse cx="70" cy="98" rx="17" ry="20" fill="#fff" />
        <ellipse cx="150" cy="98" rx="17" ry="20" fill="#fff" />
        <g className="pupilas">
          <ellipse cx="70" cy="98" rx="10" ry="13" fill="#10131a" />
          <ellipse cx="150" cy="98" rx="10" ry="13" fill="#10131a" />
          <circle cx="74" cy="92" r="3.5" fill="#fff" />
          <circle cx="154" cy="92" r="3.5" fill="#fff" />
        </g>
      </g>
      <path fill="#e79a94" d="M100 124h20l-10 12Z" />
      <path fill="none" stroke="#10131a" strokeWidth="3" strokeLinecap="round" d="M110 136c0 12-16 12-18 3M110 136c0 12 16 12 18 3M76 130 36 122M76 138l-40 4M144 130l40-8M144 138l40 4" />
    </svg>
  )
}
