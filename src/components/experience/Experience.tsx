import { certificados, estudios, puestos } from "../../lib/experiencia";
import Pinguino from "../personajes/Pinguino";

function Experience() {
  return (
    <section id="experience">
      <h2>Experiencia</h2>
      <div className="escalera">
        <Pinguino feliz={false} />
        <ol reversed>
          {puestos.map(p => (
            <li key={p.inicio} className={p.color}>
              <p className="fechas">{p.inicio} – {p.fin}</p>
              <h3>{p.cargo}</h3>
              <p>{p.empresa}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="formacion">
        <div>
          <h3>{estudios.titulo}</h3>
          <p>{estudios.centro}, {estudios.fechas}</p>
        </div>
        <div>
          <h3>Certificados</h3>
          <p>{certificados.join(" y ")}</p>
        </div>
      </div>
    </section>
  )
}

export default Experience;
