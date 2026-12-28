import { useState } from "react";
import { flushSync } from "react-dom";
import { proyectos } from "../../lib/proyectos";
import type { TechKey } from "../../utils/techIcons";

const usos = (id: TechKey) => proyectos.filter(p => p.info.includes(id)).length;

// Las tecnologías más usadas van primero
const tecnologias = [...new Set(proyectos.flatMap(p => p.info))].sort((a, b) => usos(b) - usos(a));

const conTecnologias = (seleccion: TechKey[]) =>
  proyectos.filter(p => seleccion.every(id => p.info.includes(id)));

/** Anima el cambio de tarjetas donde el navegador lo permite. */
function animar(cambio: () => void) {
  const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (sinMovimiento || !("startViewTransition" in document)) {
    cambio();
    return;
  }
  // Si el navegador aborta la animación (p. ej. pestaña oculta), el cambio se aplica igual
  document.startViewTransition(() => flushSync(cambio)).ready.catch(() => {});
}

export default function useProjects() {
  const [seleccion, setSeleccion] = useState<TechKey[]>([]);

  const alternar = (id: TechKey) =>
    animar(() => setSeleccion(prev => prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]));

  const limpiar = () => animar(() => setSeleccion([]));

  const visibles = conTecnologias(seleccion);

  return {
    apps: visibles.filter(p => p.tipo === "app"),
    laboratorio: visibles.filter(p => p.tipo === "lab"),
    total: visibles.length,
    tecnologias: tecnologias.map(id => ({
      id,
      activa: seleccion.includes(id),
      // Solo se puede sumar un filtro que deje algún proyecto a la vista
      disponible: seleccion.includes(id) || conTecnologias([...seleccion, id]).length > 0,
    })),
    filtrado: seleccion.length > 0,
    alternar,
    limpiar,
  };
}
