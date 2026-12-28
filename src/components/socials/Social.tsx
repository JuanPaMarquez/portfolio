import { useEffect, useState } from "react";
import { redes } from "../../lib/redes";
import Pinguino from "../personajes/Pinguino";

const EMAIL = "juan013sanchez@gmail.com";

function Social() {
  const [estado, setEstado] = useState<"" | "copiado" | "error">("");

  useEffect(() => {
    if (!estado) return;
    const espera = setTimeout(() => setEstado(""), 2500);
    return () => clearTimeout(espera);
  }, [estado]);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setEstado("copiado");
    } catch {
      setEstado("error");
    }
  }

  return (
    <section id="contacts">
      <div className="contenido">
        <h2>¿Hablamos?</h2>
        <p>Desarrollador apasionado con un fuerte compromiso con la adquisición de conocimientos.</p>
        <a id="email" href={`mailto:${EMAIL}`}>juan013sanchez<wbr />@gmail.com</a>
        <div className="acciones">
          <button type="button" className="boton" onClick={copiar}>
            <span role="status">
              {estado === "copiado" ? "¡Copiado!" : estado === "error" ? "No se pudo copiar" : "Copiar correo"}
            </span>
          </button>
          {redes.map(red => (
            <a key={red.id} className="boton claro" href={red.link} target="_blank" rel="noreferrer">
              <span className={`red ${red.nombre.toLowerCase()}`} aria-hidden="true">{red.icon}</span>
              {red.nombre}
            </a>
          ))}
        </div>
      </div>
      <Pinguino feliz={estado === "copiado"} />
    </section>
  )
}

export default Social;
