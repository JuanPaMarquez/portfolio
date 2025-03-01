import { useState } from "react";

interface Props {
  children: React.ReactNode;
  filterProjects: (tech: React.JSX.Element) => void;
  element: React.JSX.Element;
}

export default function Tecnologia({ children, filterProjects, element }: Props ) {
  const [isSelect, setIsSelect] = useState(false);

  const handleClick = () => {
    setIsSelect(!isSelect);
    filterProjects(element);
  }
  
  return (
    <div onClick={handleClick} className={isSelect ? "select" : ""}>
      {children}
    </div>
  )
}
