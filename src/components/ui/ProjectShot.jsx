import React from "react";
import { usePortfolio } from "../../data/PortfolioContext";

/** Project screenshot, or a clean tile with the project's name when there is no image. */
const ProjectShot = ({ project, className = "", style }) => {
  const { asset } = usePortfolio();
  if (project.image) {
    return (
      <img
        src={asset(project.image)}
        alt={`${project.name} screenshot`}
        loading="lazy"
        decoding="async"
        className={className}
        style={style}
      />
    );
  }
  return (
    <div className="project-shot-empty" aria-hidden="true">
      <span>{project.name}</span>
    </div>
  );
};

export default ProjectShot;
