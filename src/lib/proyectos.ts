import type { TechKey } from "../utils/techIcons"

export interface Proyecto {
  titulo: string,
  descripcion: string,
  tipo: "app" | "lab",
  color: string,
  img: string,
  link: string,
  info: Array<TechKey>,
  github: string
}

export const proyectos: Array<Proyecto> = [
  {
    titulo: "Libro-Click",
    descripcion: "Plataforma de libros full-stack, con Next.js en el frontend y una API en Node.js.",
    tipo: "app",
    color: "cielo",
    img: "./images-projects/libro-click.webp",
    link: "https://libro-click-frontend.vercel.app/",
    info: [
      "nextjs",
      "ts",
      "tailwindcss",
      "nodeJS",
      "sqlite"
    ],
    github: "https://github.com/JuanPaMarquez/libro-click-frontend/"
  },
  {
    titulo: "Modelo de Predicción Académica",
    descripcion: "Crea predicciones académicas por materia y corte, y guarda el historial de cada usuario.",
    tipo: "app",
    color: "lila",
    img: "./images-projects/mpa.webp",
    link: "https://juanpamarquez.github.io/mpa-proyect/",
    info: [
      "react",
      "ts",
      "springBoot",
      "fastAPI",
      "mySQL"
    ],
    github: "https://github.com/JuanPaMarquez/mpa-proyect/"
  },
  {
    titulo: "Links de Ayuda",
    descripcion: "Recursos para desarrolladores, con búsqueda por título y filtro por categoría.",
    tipo: "app",
    color: "blanco",
    img: "./images-projects/links.webp",
    link: "https://juanpamarquez.github.io/links/",
    info: [
      "react",
      "ts",
      "tailwindcss"
    ],
    github: "https://github.com/JuanPaMarquez/links/"
  },
  {
    titulo: "App-Security",
    descripcion: "Herramientas de seguridad de escritorio: firma digital, contraseñas seguras e informes.",
    tipo: "app",
    color: "menta",
    img: "./images-projects/security.webp",
    link: "https://juanpamarquez.github.io/app-segurity/",
    info: [
      "electron",
      "nodeJS",
      "secure"
    ],
    github: "https://github.com/JuanPaMarquez/app-segurity/"
  },
  {
    titulo: "Buscador de Películas",
    descripcion: "Busca una película por su título y muestra los carteles que devuelve la API.",
    tipo: "app",
    color: "naranja",
    img: "./images-projects/movies.webp",
    link: "https://juanpamarquez.github.io/buscador-peliculas/",
    info: [
      "react",
      "ts",
      "apiQueries",
      "css",
    ],
    github: "https://github.com/JuanPaMarquez/buscador-peliculas/"
  },
  {
    titulo: "Genlist Desktop App",
    descripcion: "Registra estudiantes con la cámara y genera el listado en PDF.",
    tipo: "app",
    color: "cielo",
    img: "./images-projects/genlist.webp",
    link: "https://juanpamarquez.github.io/genlist-website/",
    info: [
      "python",
      "pyqt",
      "sqlite"
    ],
    github: "https://github.com/JuanPaMarquez/genlist-website/"
  },
  {
    titulo: "Tier Maker",
    descripcion: "Clasifica imágenes en niveles, de la S a la E.",
    tipo: "lab",
    color: "naranja",
    img: "./images-projects/tierMaker.webp",
    link: "https://juanpamarquez.github.io/-07--tier-maker/",
    info: [
      "html",
      "css",
      "js",
    ],
    github: "https://github.com/JuanPaMarquez/-07--tier-maker/"
  },
  {
    titulo: "Documentación",
    descripcion: "Página de documentación sobre position en CSS.",
    tipo: "lab",
    color: "blanco",
    img: "./images-projects/docu.webp",
    link: "https://juanpamarquez.github.io/-13--Cuestionario-3/",
    info: [
      "html",
      "css",
      "js",
    ],
    github: "https://github.com/JuanPaMarquez/-13--Cuestionario-3/"
  },
  {
    titulo: "Learn CSS",
    descripcion: "Landing para aprender CSS Grid.",
    tipo: "lab",
    color: "menta",
    img: "./images-projects/learn.webp",
    link: "https://juanpamarquez.github.io/-16--Cuestionario-4/",
    info: [
      "html",
      "css",
      "js",
    ],
    github: "https://github.com/JuanPaMarquez/-16--Cuestionario-4/"
  },
  {
    titulo: "En Memoria",
    descripcion: "Página homenaje a Martin Luther King.",
    tipo: "lab",
    color: "cielo",
    img: "./images-projects/martin.webp",
    link: "https://juanpamarquez.github.io/-9--Cuestionario-2/",
    info: [
      "html",
      "css",
    ],
    github: "https://github.com/JuanPaMarquez/-9--Cuestionario-2/"
  },
  {
    titulo: "Gato creado con solo CSS",
    descripcion: "Una ilustración sin una sola imagen.",
    tipo: "lab",
    color: "lila",
    img: "./images-projects/gato.webp",
    link: "https://juanpamarquez.github.io/-11--Gato/",
    info: [
      "html",
      "css",
    ],
    github: "https://github.com/JuanPaMarquez/-11--Gato/"
  },
  {
    titulo: "Pingüino creado con solo CSS",
    descripcion: "Saluda y presume de su amor por CSS.",
    tipo: "lab",
    color: "cielo",
    img: "./images-projects/pingu.webp",
    link: "https://juanpamarquez.github.io/-18--Pinguino/",
    info: [
      "html",
      "css",
    ],
    github: "https://github.com/JuanPaMarquez/-18--Pinguino/"
  }
]
