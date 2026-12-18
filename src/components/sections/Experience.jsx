import React from "react";
import { usePortfolio } from "../../data/PortfolioContext";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

/** Vertical timeline of jobs + education (Cosmic template). */
const Experience = () => {
  const { experience, experienceSection, education } = usePortfolio().data;
  const items = [
    ...experience.map((e) => ({ ...e, kind: "job" })),
    ...(education || []).map((e) => ({
      id: e.id,
      role: e.degree,
      company: e.school,
      period: e.period,
      kind: "edu",
    })),
  ];
  return (
    <Section id="experience" containerClassName="flex min-h-[70vh] flex-col justify-center py-24">
      <SectionHeading title={experienceSection.title} subtitle={experienceSection.subtitle} />
      <ol className="relative mt-10 border-l border-white/10 pl-6 sm:pl-10">
        {items.map((item, i) => (
          <Reveal as="li" key={item.id || i} index={i} className="relative pb-10 last:pb-0">
            <span
              className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-brand-400 shadow-[0_0_12px_rgb(var(--brand-400))] sm:-left-[47px]"
              aria-hidden="true"
            />
            <p className="text-sm font-medium text-brand-300">{item.period}</p>
            <h3 className="mt-1 text-xl font-semibold text-white sm:text-2xl">{item.role}</h3>
            <p className="text-slate-400">
              {item.company}
              {item.location ? ` · ${item.location}` : ""}
            </p>
            {item.description && <p className="mt-3 max-w-3xl text-slate-300">{item.description}</p>}
            {item.highlights?.length > 0 && (
              <ul className="mt-3 max-w-3xl list-disc space-y-1 pl-5 text-slate-300 marker:text-brand-400">
                {item.highlights.map((h, j) => (
                  <li key={j}>{h}</li>
                ))}
              </ul>
            )}
          </Reveal>
        ))}
      </ol>
    </Section>
  );
};

export default Experience;
