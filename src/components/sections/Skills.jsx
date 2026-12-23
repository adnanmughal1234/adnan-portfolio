import React from "react";
import { usePortfolio } from "../../data/PortfolioContext";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import SkillCard from "../cards/SkillCard";
import Reveal from "../ui/Reveal";
import Icon from "../ui/Icon";
import { groupSpan, useSkillGroups } from "../../templates/shared/qa";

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
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-6">
            {groups.map((group, i) => (
              <Reveal
                as="li"
                key={group.id || i}
                index={i}
                className={`card tool-card p-6 ${i === 0 ? "is-main" : ""} ${groupSpan(i, groups.length)}`}
              >
                <div className="flex items-center gap-4">
                  {group.icon && (
                    <span className="tool-icon">
                      <Icon name={group.icon} size={24} />
                    </span>
                  )}
                  <h4 className="text-lg font-semibold leading-tight text-white">{group.label}</h4>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="tool-chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
        </>
      )}
    </Section>
  );
};

export default Skills;
