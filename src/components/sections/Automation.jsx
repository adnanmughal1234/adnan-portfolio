import React from "react";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import Icon from "../ui/Icon";
import { useAutomation } from "../../templates/shared/qa";

/** Automation tools and the release testing process (Cosmic template). */
const Automation = () => {
  const { title, subtitle, items, process, processTitle } = useAutomation();
  return (
    <Section id="automation" containerClassName="flex min-h-[70vh] flex-col justify-center py-24">
      <SectionHeading title={title} subtitle={subtitle} />
      <ul className="grid gap-6 pt-10 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <Reveal as="li" key={item.id || i} index={i} className="card flex flex-col p-6">
            <Icon name={item.icon} size={30} className="text-brand-400" />
            <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
            <p className="mt-2 flex-1 leading-relaxed text-slate-300">{item.description}</p>
            <ChipList items={item.tags} className="mt-5" />
          </Reveal>
        ))}
      </ul>
      {process.length > 0 && (
        <>
          <h3 className="mt-16 text-2xl font-semibold text-white">{processTitle}</h3>
          <ol className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {process.map((step, i) => (
              <Reveal as="li" key={step.id || i} index={i} className="border-t-2 border-brand-500/50 pt-4">
                <p className="font-semibold text-white">
                  <span className="mr-2 text-brand-400">{i + 1}.</span>
                  {step.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </>
      )}
    </Section>
  );
};

/** Small outlined chips used by the Cosmic sections. */
export const ChipList = ({ items, className = "" }) =>
  items?.length ? (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-brand-400/25 bg-brand-400/10 px-3 py-1 text-xs font-medium text-slate-200"
        >
          {item}
        </li>
      ))}
    </ul>
  ) : null;

export default Automation;
