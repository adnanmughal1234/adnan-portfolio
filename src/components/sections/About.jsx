import React from "react";
import { usePortfolio } from "../../data/PortfolioContext";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

/** Wraps the configured highlight phrase (e.g. "2 years") in an accent span. */
export const Highlighted = ({ text, highlight, className = "font-semibold text-brand-300" }) => {
  const { fill } = usePortfolio();
  const phrase = fill(highlight);
  if (!phrase) return fill(text);
  const parts = fill(text).split(phrase);
  return parts.map((part, i) => (
    <React.Fragment key={i}>
      {part}
      {i < parts.length - 1 && <span className={className}>{phrase}</span>}
    </React.Fragment>
  ));
};

const About = () => {
  const { data, fill } = usePortfolio();
  const { about, stats } = data;
  return (
    <Section id="about" containerClassName="flex min-h-screen flex-col justify-center py-24">
      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="md:text-right">
          <SectionHeading title={about.title} />
          <Reveal index={1}>
            <p className="mt-8 text-2xl font-semibold leading-snug text-white sm:text-4xl">{about.lead}</p>
          </Reveal>
        </div>
        <Reveal index={2} className="md:pt-20">
          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
            <Highlighted text={about.body} highlight={about.highlight} />
          </p>
          {stats?.length > 0 && (
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-6">
              {stats.map((s, i) => (
                <div key={s.id || i} className="flex flex-col-reverse">
                  <dt className="mt-1 text-sm text-slate-400">{s.label}</dt>
                  <dd className="text-3xl font-bold text-brand-300">{fill(s.value)}</dd>
                </div>
              ))}
            </dl>
          )}
        </Reveal>
      </div>
    </Section>
  );
};

export default About;
