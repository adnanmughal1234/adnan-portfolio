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
  return { title: skillsSection.groupsTitle || "", groups: skillGroups.filter((g) => g.items?.length) };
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

export const SkillGroups = ({ className = "", columns = "sm:grid-cols-2" }) => {
  const { title, groups } = useSkillGroups();
  if (!groups.length) return null;
  return (
    <div className={className}>
      {title && <h3 className="mb-6 text-xl font-bold sm:text-2xl">{title}</h3>}
      <dl className={`grid gap-x-10 gap-y-6 ${columns}`}>
        {groups.map((group, i) => (
          <Reveal key={group.id || i} index={i}>
            <dt className="font-semibold">{group.label}</dt>
            <dd className="mt-2">
              <Tags tags={group.items} />
            </dd>
          </Reveal>
        ))}
      </dl>
    </div>
  );
};
