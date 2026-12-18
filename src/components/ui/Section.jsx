import React from "react";

/** Full-height page section with the shared background and centered container. */
const Section = ({ id, className = "", containerClassName = "", children }) => (
  <section id={id} className={`section-bg relative w-full scroll-mt-20 text-slate-300 ${className}`}>
    <div className={`mx-auto w-full max-w-content px-5 sm:px-8 ${containerClassName}`}>{children}</div>
  </section>
);

export default Section;
