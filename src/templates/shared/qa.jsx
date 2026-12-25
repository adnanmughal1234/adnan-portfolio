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

/** Columns that keep the rows as even as possible, e.g. 10 items with room for 6 become 5 + 5. */
const evenColumns = (count, max) => Math.ceil(count / Math.ceil(count / max)) || 1;

/** Column counts for `.skill-grid` (index.css) on phones, tablets and computers. */
export const skillGridStyle = (count) => ({
  // Two columns on phones when three would leave one card alone in the last row.
  "--cols": count % 3 === 1 && count % 2 === 0 ? 2 : evenColumns(count, 3),
  "--cols-sm": evenColumns(count, 5),
  "--cols-lg": evenColumns(count, 6),
});

const GROUP_COLUMNS = { 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3" };
export const groupColumns = (count) => GROUP_COLUMNS[evenColumns(count, 3)];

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

/** Skill groups as one slim row under the skill cards: icon, name and a short line of items. `wide={false}` stacks them for narrow columns. */
export const SkillGroups = ({ className = "", wide = true }) => {
  const { title, groups } = useSkillGroups();
  if (!groups.length) return null;
  return (
    <div className={className}>
      {title && <h3 className="mb-3 text-lg font-bold">{title}</h3>}
      <ul className={`t-tool-panel grid gap-x-6 gap-y-4 ${wide ? groupColumns(groups.length) : ""}`}>
        {groups.map((group, i) => (
          <Reveal as="li" key={group.id || i} index={i} className="flex items-start gap-3">
            {group.icon && (
              <span className="t-tool-icon">
                <Icon name={group.icon} size={18} />
              </span>
            )}
            <div className="min-w-0">
              <h4 className="text-sm font-bold leading-tight">{group.label}</h4>
              <p className="t-muted mt-1 text-sm leading-snug">{group.items.join(", ")}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  );
};
