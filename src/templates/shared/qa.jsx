import React from "react";
import { usePortfolio } from "../../data/PortfolioContext";
import Reveal from "../../components/ui/Reveal";
import Icon from "../../components/ui/Icon";
import { Tags } from "./blocks";

/** Automation cards, release process and grouped skills, styled with the theme's `t-` classes. */

/** Automation section data with safe defaults (older drafts / backups don't have it). */
export const useAutomation = () => {
  const {
    title = "",
    subtitle = "",
    items = [],
    processTitle = "",
    process = [],
  } = usePortfolio().data.automation || {};
  return { title, subtitle, items, processTitle, process };
};

/** Skills grouped by category, e.g. "Testing types: Functional, Regression…". */
export const useSkillGroups = () => {
  const { skillGroups = [], skillsSection } = usePortfolio().data;
  // `showGroups: false` hides the groups but keeps their data for later.
  const groups = skillsSection.showGroups === false ? [] : skillGroups.filter((g) => g.items?.length);
  return { title: skillsSection.groupsTitle || "", groups };
};

export const AutomationCards = ({ cardClassName = "p-6", className = "" }) => {
  const { items } = useAutomation();
  if (!items.length) return null;
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {items.map((item, i) => (
        <Reveal
          as="li"
          key={item.id || i}
          index={i}
          className={`t-card t-card-hover flex flex-col ${cardClassName}`}
        >
          {item.icon && (
            <span className="t-chip self-start !p-2.5">
              <Icon name={item.icon} size={24} />
            </span>
          )}
          <h3 className="mt-3 text-xl font-bold">{item.title}</h3>
          <p className="t-muted mt-2 flex-1 leading-relaxed">{item.description}</p>
          <Tags tags={item.tags} className="mt-4" />
        </Reveal>
      ))}
    </ul>
  );
};

export const ProcessSteps = ({ className = "", columns = "sm:grid-cols-2 lg:grid-cols-3" }) => {
  const { process, processTitle } = useAutomation();
  if (!process.length) return null;
  return (
    <div className={className}>
      {processTitle && <h3 className="mb-6 text-xl font-bold sm:text-2xl">{processTitle}</h3>}
      <ol className={`grid gap-x-8 gap-y-6 ${columns}`}>
        {process.map((step, i) => (
          <Reveal
            as="li"
            key={step.id || i}
            index={i}
            className="border-t-2 pt-4"
            style={{ borderColor: "rgb(var(--c-primary-rgb) / 0.45)" }}
          >
            <p className="font-semibold">
              <span className="mr-2">{i + 1}.</span>
              {step.title}
            </p>
            <p className="t-muted mt-1 text-sm leading-relaxed">{step.text}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  );
};

/**
 * Grid spans for the skill group cards: the first card fills a whole row and the last one
 * stretches over any columns left empty, so the grid has no gaps for any number of groups.
 */
export const groupSpan = (index, count, wide = true) => {
  if (index === 0) return wide ? "sm:col-span-2 lg:col-span-6" : "sm:col-span-2";
  const last = index === count - 1;
  const two = last && (count - 1) % 2 === 1 ? "sm:col-span-2" : "";
  if (!wide) return two;
  const left = (count - 1) % 3;
  // Two cards left in the last row share it equally; a single one takes all of it.
  if (left === 2 && index >= count - 2) return `${two} lg:col-span-3`;
  if (left === 1 && last) return `${two} lg:col-span-6`;
  return `${two} lg:col-span-2`;
};

/** Skill groups as cards. `wide={false}` is for templates with a narrow content column. */
export const SkillGroups = ({ className = "", wide = true }) => {
  const { title, groups } = useSkillGroups();
  if (!groups.length) return null;
  return (
    <div className={className}>
      {title && <h3 className="mb-6 text-xl font-bold sm:text-2xl">{title}</h3>}
      <ul className={`grid gap-4 sm:grid-cols-2 ${wide ? "lg:grid-cols-6" : ""}`}>
        {groups.map((group, i) => (
          <Reveal
            as="li"
            key={group.id || i}
            index={i}
            className={`t-tool-card ${i === 0 ? "is-main" : ""} ${groupSpan(i, groups.length, wide)}`}
          >
            <div className="flex items-center gap-3">
              {group.icon && (
                <span className="t-tool-icon">
                  <Icon name={group.icon} size={20} />
                </span>
              )}
              <h4 className="font-bold leading-tight">{group.label}</h4>
            </div>
            <Tags tags={group.items} className="mt-4" />
          </Reveal>
        ))}
      </ul>
    </div>
  );
};
