import React from "react";
import { usePortfolio } from "../../data/PortfolioContext";
import ButtonLink from "../ui/ButtonLink";
import ProjectShot from "../ui/ProjectShot";
import Reveal from "../ui/Reveal";
import { ChipList } from "../sections/Automation";

/** Project tile: screenshot on top, then what was tested, platforms and links. */
const ProjectCard = ({ project, index }) => {
  const { workSection } = usePortfolio().data;
  return (
    <Reveal as="li" index={index} className="card group flex flex-col overflow-hidden">
      <div className="aspect-video overflow-hidden bg-navy-800">
        <ProjectShot
          project={project}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-semibold text-white">{project.name}</h3>
        {project.description && (
          <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">{project.description}</p>
        )}
        <ChipList items={project.tags} className="mt-4" />
        {(project.live || project.github) && (
          <div className="mt-5 flex gap-3">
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
        )}
      </div>
    </Reveal>
  );
};

export default ProjectCard;
