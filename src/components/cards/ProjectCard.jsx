import React from "react";
import { usePortfolio } from "../../data/PortfolioContext";
import ButtonLink from "../ui/ButtonLink";
import Reveal from "../ui/Reveal";

/**
 * Project tile. On hover-capable devices the details fade in on hover/focus;
 * on touch screens they're always visible (see .project-overlay in index.css).
 */
const ProjectCard = ({ project, index }) => {
  const { data, asset } = usePortfolio();
  const workSection = data.workSection;
  return (
    <Reveal as="li" index={index} className="project-card group">
      <img
        src={asset(project.image)}
        alt={`${project.name} screenshot`}
        width="800"
        height="450"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
      />
      <div className="project-overlay">
        <h3 className="text-xl font-semibold tracking-wide text-white sm:text-2xl">{project.name}</h3>
        <div className="mt-4 flex justify-center gap-3">
          {project.live && (
            <ButtonLink
              href={project.live}
              external
              variant="light"
              size="sm"
              aria-label={`${project.name} live site`}
            >
              {workSection.liveLabel}
            </ButtonLink>
          )}
          {project.github && (
            <ButtonLink href={project.github} external size="sm" aria-label={`${project.name} source code`}>
              {workSection.codeLabel}
            </ButtonLink>
          )}
        </div>
      </div>
    </Reveal>
  );
};

export default ProjectCard;
