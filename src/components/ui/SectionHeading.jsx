import React from "react";
import Reveal from "./Reveal";

const SectionHeading = ({ title, subtitle, align = "left" }) => (
  <Reveal className={align === "right" ? "sm:text-right" : ""}>
    <h2 className="inline-block border-b-4 border-brand-500 pb-1 text-3xl font-bold text-white sm:text-4xl">
      {title}
    </h2>
    {subtitle && <p className="pt-4 text-slate-400">{subtitle}</p>}
  </Reveal>
);

export default SectionHeading;
