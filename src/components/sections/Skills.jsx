import React from "react";
import { usePortfolio } from "../../data/PortfolioContext";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import SkillCard from "../cards/SkillCard";
import Reveal from "../ui/Reveal";
import { ChipList } from "./Automation";
import { useSkillGroups } from "../../templates/shared/qa";

const Skills = () => {
  const { skills, skillsSection } = usePortfolio().data;
  const { title: groupsTitle, groups } = useSkillGroups();
  return (
    <Section id="skills" containerClassName="flex min-h-screen flex-col justify-center py-24">
      <SectionHeading title={skillsSection.title} subtitle={skillsSection.subtitle} />
      <ul className="grid grid-cols-2 gap-4 pt-10 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
        {skills.map((skill, i) => (
          <SkillCard key={skill.id || skill.label} skill={skill} index={i} />
        ))}
      </ul>
      {groups.length > 0 && (
        <>
          <h3 className="mt-16 text-2xl font-semibold text-white">{groupsTitle}</h3>
          <dl className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {groups.map((group, i) => (
              <Reveal key={group.id || i} index={i}>
                <dt className="font-semibold text-white">{group.label}</dt>
                <dd className="mt-2">
                  <ChipList items={group.items} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </>
      )}
    </Section>
  );
};

export default Skills;
