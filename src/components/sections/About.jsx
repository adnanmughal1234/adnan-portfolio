import React from "react";
import { about, fillTemplate } from "../../config";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

/** Wraps the configured highlight phrase (e.g. "2 years") in an accent span. */
const Highlighted = ({ text, highlight }) => {
  const phrase = fillTemplate(highlight);
  const parts = fillTemplate(text).split(phrase);
  return parts.map((part, i) => (
    <React.Fragment key={i}>
      {part}
      {i < parts.length - 1 && <span className="font-semibold text-cyan-300">{phrase}</span>}
    </React.Fragment>
  ));
};

const About = () => (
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
      </Reveal>
    </div>
  </Section>
);

export default About;
