import React from "react";
import { projects, workSection } from "../../config";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import ProjectCard from "../cards/ProjectCard";

const Work = () => (
  <Section id="work" containerClassName="flex min-h-screen flex-col justify-center py-24">
    <SectionHeading title={workSection.title} subtitle={workSection.subtitle} />
    <ul className="grid gap-6 pt-10 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, i) => (
        <ProjectCard key={project.id} project={project} index={i} />
      ))}
    </ul>
  </Section>
);

export default Work;
