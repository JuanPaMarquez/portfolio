import type { Proyecto } from "../../lib/proyectos";
import { nombresTech, tech } from "../../utils/techIcons";

export default function Tarjeta({ proyecto }: { proyecto: Proyecto }) {
  const { titulo, descripcion, img, link, github, info, color } = proyecto;

  return (
    <article className={`proyecto ${color}`}>
      <div className="ficha">
        <h3>{titulo}</h3>
        <p>{descripcion}</p>
        <ul className="tecnologias" aria-label="Tecnologías">
          {info.map(id => (
            <li key={id} className="icono" title={nombresTech[id]}>
              <span aria-hidden="true">{tech[id]}</span>
              <span className="oculto">{nombresTech[id]}</span>
            </li>
          ))}
        </ul>
        <div className="acciones">
          <a className="boton" href={link} target="_blank" rel="noreferrer" aria-label={`Ver proyecto: ${titulo}`}>Ver proyecto</a>
          <a className="boton hueco" href={github} target="_blank" rel="noreferrer" aria-label={`Código en GitHub: ${titulo}`}>Código</a>
        </div>
      </div>
      <div className="captura">
        <img src={img} alt={`Captura de ${titulo}`} loading="lazy" />
      </div>
    </article>
  )
}
