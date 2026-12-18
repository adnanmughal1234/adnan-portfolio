import React from "react";
import { usePortfolio } from "../../data/PortfolioContext";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import SkillCard from "../cards/SkillCard";

const Skills = () => {
  const { skills, skillsSection } = usePortfolio().data;
  return (
    <Section id="skills" containerClassName="flex min-h-screen flex-col justify-center py-24">
      <SectionHeading title={skillsSection.title} subtitle={skillsSection.subtitle} />
      <ul className="grid grid-cols-2 gap-4 pt-10 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
        {skills.map((skill, i) => (
          <SkillCard key={skill.id || skill.label} skill={skill} index={i} />
        ))}
      </ul>
    </Section>
  );
};

export default Skills;
