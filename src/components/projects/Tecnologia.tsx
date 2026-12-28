import { nombresTech, tech, type TechKey } from "../../utils/techIcons";

interface Props {
  id: TechKey;
  activa: boolean;
  disponible: boolean;
  onToggle: (tech: TechKey) => void;
}

export default function Tecnologia({ id, activa, disponible, onToggle }: Props) {
  return (
    <button
      type="button"
      className="filtro"
      aria-pressed={activa}
      disabled={!disponible}
      onClick={() => onToggle(id)}
    >
      <span className="icono" aria-hidden="true">{tech[id]}</span>
      {nombresTech[id]}
    </button>
  )
}
