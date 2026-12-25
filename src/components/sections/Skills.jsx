import React from "react";
import { usePortfolio } from "../../data/PortfolioContext";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import SkillCard from "../cards/SkillCard";
import Reveal from "../ui/Reveal";
import Icon from "../ui/Icon";
import { groupColumns, skillGridStyle, useSkillGroups } from "../../templates/shared/qa";

const Skills = () => {
  const { skills, skillsSection } = usePortfolio().data;
  const { title: groupsTitle, groups } = useSkillGroups();
  return (
    <Section id="skills" containerClassName="py-14 sm:py-20">
      <SectionHeading title={skillsSection.title} subtitle={skillsSection.subtitle} />
      <ul className="skill-grid pt-6 sm:pt-8" style={skillGridStyle(skills.length)}>
        {skills.map((skill, i) => (
          <SkillCard key={skill.id || skill.label} skill={skill} index={i} />
        ))}
      </ul>
      {groups.length > 0 && (
        <>
          <h3 className="mt-8 text-lg font-semibold text-white">{groupsTitle}</h3>
          <ul className={`card tool-panel mt-3 grid gap-x-6 gap-y-4 p-5 ${groupColumns(groups.length)}`}>
            {groups.map((group, i) => (
              <Reveal as="li" key={group.id || i} index={i} className="flex items-start gap-3">
                {group.icon && (
                  <span className="tool-icon">
                    <Icon name={group.icon} size={18} />
                  </span>
                )}
                <div className="min-w-0">
                  <h4 className="text-sm font-semibold leading-tight text-white">{group.label}</h4>
                  <p className="mt-1 text-sm leading-snug text-slate-300">{group.items.join(", ")}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </>
      )}
    </Section>
  );
};

export default Skills;
