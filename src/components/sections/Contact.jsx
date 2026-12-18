import React, { lazy, Suspense } from "react";
import { contactFields } from "../../config";
import { usePortfolio } from "../../data/PortfolioContext";
import useContactForm from "../../hooks/useContactForm";
import useInView from "../../hooks/useInView";
import Section from "../ui/Section";
import Reveal from "../ui/Reveal";
import FormField from "../ui/FormField";

// The 3D model (~2 MB) and its libraries only download when Contact gets close.
const EarthCanvas = lazy(() => import("../three/EarthCanvas"));

const EarthPanel = () => {
  const [nearRef, isNear] = useInView({ rootMargin: "400px 0px", once: true });
  const [visibleRef, isVisible] = useInView();

  return (
    <div ref={nearRef} className="h-[280px] w-full sm:h-[420px] lg:h-[520px] lg:flex-1">
      <div ref={visibleRef} className="h-full w-full">
        {isNear && (
          <Suspense fallback={<div className="earth-placeholder" aria-hidden="true" />}>
            <EarthCanvas active={isVisible} />
          </Suspense>
        )}
      </div>
    </div>
  );
};

const Contact = () => {
  const { contactSection, profile } = usePortfolio().data;
  const { values, errors, status, handleChange, handleSubmit } = useContactForm(profile.name);
  const sending = status === "sending";
  const feedback = {
    success: { className: "text-green-400", text: contactSection.successMessage },
    error: { className: "text-red-400", text: contactSection.errorMessage },
  }[status];

  return (
    <Section id="contact" containerClassName="flex min-h-screen flex-col justify-center py-24">
      <div className="flex flex-col items-center gap-10 lg:flex-row">
        <Reveal className="w-full rounded-2xl border border-white/10 bg-navy-800/80 p-6 shadow-xl sm:p-8 lg:max-w-[520px]">
          <p className="mb-2 text-sm uppercase tracking-wider text-slate-400">{contactSection.eyebrow}</p>
          <h2 className="mb-6 text-3xl font-bold text-white">{contactSection.title}</h2>

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            {contactFields.map((field) => (
              <FormField
                key={field.name}
                field={field}
                value={values[field.name]}
                error={errors[field.name]}
                onChange={handleChange}
              />
            ))}

            <button
              type="submit"
              disabled={sending}
              className="btn bg-brand2-500 px-8 py-3 text-white shadow-md hover:bg-brand2-600 disabled:cursor-wait disabled:opacity-70"
            >
              {sending ? contactSection.sendingLabel : contactSection.submitLabel}
            </button>

            <p aria-live="polite" className={`min-h-[1.5rem] text-sm ${feedback?.className ?? ""}`}>
              {feedback?.text}
            </p>
          </form>
        </Reveal>

        <EarthPanel />
      </div>
    </Section>
  );
};

export default Contact;
