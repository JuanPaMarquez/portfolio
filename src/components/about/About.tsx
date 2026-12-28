import Gato from "../personajes/Gato";

function About() {
  return (
    <section id="welcome-section">
      <svg className="nubes" viewBox="0 0 1440 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path fill="#b9e8ff" d="M-40 330c0-44 50-60 84-40 12-56 104-64 126-10 44-22 96 6 92 50ZM610 130c2-30 38-40 60-24 12-40 76-42 92-4 32-12 62 6 60 28Z" />
        <path fill="#d9f3ff" d="M1130 210c4-46 58-58 90-34 18-58 112-60 134-4 46-16 88 8 86 38Z" />
      </svg>

      <div className="presentacion">
        <h1>
          <span className="saludo">Hola, soy</span>{" "}
          <span className="nombre">Juan Pablo</span>{" "}
          <span className="nombre">Marquez</span>{" "}
          <span className="nombre">Sanchez</span>
        </h1>
        <p>Desarrollador de software. Hago aplicaciones web y de escritorio, y de vez en cuando algún animal en CSS.</p>
        <div className="acciones">
          <a className="boton" href="#projects">Ver proyectos</a>
          <a className="boton claro" href="#contacts">Escríbeme</a>
        </div>
      </div>

      <div className="retrato">
        <img
          id="perfil"
          src="https://avatars.githubusercontent.com/u/143953366?v=4"
          alt="Juan Pablo Marquez Sanchez"
          width="460"
          height="460"
        />
      </div>

      <svg className="colina lejana" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#35a6fd" d="M0 120C240 20 470 40 720 110s480 60 720-50v140H0Z" />
      </svg>
      <Gato />
      <svg className="colina" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#0d2a3f" d="M0 50c260 70 480 60 760 20s460-50 680 10v62H0Z" />
      </svg>
    </section>
  )
}

export default About
