interface Puesto {
  cargo: string,
  empresa: string,
  inicio: string,
  fin: string,
  color: string,
}

// Del más reciente al más antiguo
export const puestos: Puesto[] = [
  {
    cargo: "Ingeniero de Sistemas",
    empresa: "CENS Grupo EPM",
    inicio: "Sep 2026",
    fin: "actualidad",
    color: "naranja"
  },
  {
    cargo: "Tecnólogo de Soporte de Sistemas",
    empresa: "CENS Grupo EPM",
    inicio: "Jun 2026",
    fin: "jul 2026",
    color: "menta"
  },
  {
    cargo: "Tecnólogo de Sistemas",
    empresa: "CENS Grupo EPM",
    inicio: "Mar 2026",
    fin: "abr 2026",
    color: "lila"
  },
  {
    cargo: "Practicante de Ingeniería de Sistemas",
    empresa: "CENS Grupo EPM",
    inicio: "Sep 2025",
    fin: "feb 2026",
    color: "cielo"
  }
]

export const estudios = {
  titulo: "Ingeniería de Sistemas",
  centro: "Universidad de Pamplona",
  fechas: "2021 – 2025"
}

export const certificados = ["Responsive Web Design", "Bootcamp Programación"]
