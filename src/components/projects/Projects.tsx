import Tarjeta from "./Tarjeta";
import Tecnologia from "./Tecnologia";
import useProjects from "./useProjects";

/** Los hijos se muestran entre los proyectos y el laboratorio, que comparten filtros. */
function Projects({ children }: { children?: React.ReactNode }) {
  const { apps, laboratorio, total, tecnologias, filtrado, alternar, limpiar } = useProjects();

  return (
    <>
      <section id="projects">
        <h2>Proyectos</h2>
        <div className="filtros" role="group" aria-label="Filtrar por tecnología">
          {tecnologias.map(t => (
            <Tecnologia key={t.id} {...t} onToggle={alternar} />
          ))}
        </div>
        <p className="resultado">
          <span role="status">{total === 1 ? "1 proyecto" : `${total} proyectos`}</span>
          {filtrado && <button type="button" onClick={limpiar}>Quitar filtros</button>}
        </p>
        {apps.length > 0
          ? (
            <div className={filtrado ? "apps filtrado" : "apps"}>
              {apps.map(p => <Tarjeta key={p.link} proyecto={p} />)}
            </div>
          )
          : <p className="vacio">Con estos filtros solo hay experimentos. <a href="#lab">Míralos en el laboratorio</a></p>}
      </section>

      {children}

      <section id="lab">
        <h2>Laboratorio</h2>
        <p className="entrada">Ejercicios y experimentos con HTML, CSS y JavaScript, sin frameworks.</p>
        {laboratorio.length > 0
          ? (
            <div className="experimentos">
              {laboratorio.map(p => <Tarjeta key={p.link} proyecto={p} />)}
            </div>
          )
          : <p className="vacio">Ningún experimento usa esa combinación. <button type="button" onClick={limpiar}>Quitar filtros</button></p>}
      </section>
    </>
  )
}

export default Projects;
