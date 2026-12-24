import React from "react";
import { shortName, usePortfolio } from "../../data/PortfolioContext";
import useActiveSection from "../../hooks/useActiveSection";
import Reveal from "../../components/ui/Reveal";
import Icon from "../../components/ui/Icon";
import ProjectShot from "../../components/ui/ProjectShot";
import { AutomationCards, ProcessSteps, SkillGroups, useAutomation } from "../shared/qa";
import {
  ContactForm,
  ProjectLinks,
  Rich,
  Tags,
  Year,
  ext,
  scrollToHash,
  useTimeline,
} from "../shared/blocks";

/** Code-editor look: activity bar, file explorer, tabs, and every section as a file. */

const FILES = {
  home: "README.md",
  about: "about.md",
  experience: "experience.json",
  skills: "skills.ts",
  automation: "automation.java",
  work: "projects.tsx",
  contact: "contact.sh",
};

const K = ({ children }) => <span style={{ color: "var(--c-accent)" }}>{children}</span>;
const S = ({ children }) => <span style={{ color: "var(--c-primary)" }}>"{children}"</span>;
const C = ({ children }) => <span className="t-muted italic">{children}</span>;

/** Lines with line numbers. */
const Code = ({ lines }) => (
  <ol className="overflow-x-auto py-4 text-[13.5px] leading-6 sm:text-sm">
    {lines.map((line, i) => (
      <li key={i} className="flex">
        <span className="t-muted w-12 shrink-0 select-none pr-4 text-right opacity-50">{i + 1}</span>
        <span className="whitespace-pre-wrap break-words pr-4">{line}</span>
      </li>
    ))}
  </ol>
);

const Pane = ({ id, children }) => (
  <Reveal as="section" id={id} className="scroll-mt-12 border-b" style={{ borderColor: "var(--c-border)" }}>
    <div
      className="t-muted flex items-center gap-2 border-b px-4 py-2 text-xs"
      style={{ borderColor: "var(--c-border)", background: "var(--c-surface)" }}
    >
      <span className="t-primary">●</span> {FILES[id]}
    </div>
    {children}
  </Reveal>
);

const Ide = () => {
  const { data, fill, show, navLinks } = usePortfolio();
  const { profile, hero, about, skills, projects, contactSection, footer, socialLinks } = data;
  const active = useActiveSection(navLinks.map((l) => l.id));
  const timeline = useTimeline();
  const automation = useAutomation();
  const ind = "  ";

  return (
    <div className="flex min-h-screen text-sm">
      {/* Activity bar */}
      <aside
        className="sticky top-0 hidden h-screen w-14 shrink-0 flex-col items-center gap-5 border-r py-4 md:flex"
        style={{ borderColor: "var(--c-border)", background: "var(--c-surface)" }}
        aria-label="Links"
      >
        {socialLinks.map((s) => (
          <a
            key={s.id || s.label}
            href={s.href}
            {...ext}
            aria-label={s.label}
            className="t-muted transition-colors hover:text-[color:var(--c-text)]"
          >
            <Icon name={s.icon} size={22} />
          </a>
        ))}
      </aside>

      {/* Explorer */}
      <aside
        className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r lg:flex"
        style={{ borderColor: "var(--c-border)", background: "rgb(var(--c-surface-rgb) / 0.6)" }}
      >
        <p className="t-muted px-5 py-3 text-[11px] font-semibold uppercase tracking-widest">Explorer</p>
        <p className="px-3 pb-1 text-xs font-bold uppercase">▾ {shortName(profile.name) || "my"}-portfolio</p>
        <nav aria-label="Files">
          <ul>
            {navLinks.map(({ id }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={scrollToHash}
                  className="flex items-center gap-2 py-1 pl-8 pr-3 text-[13px]"
                  style={{
                    background: active === id ? "rgb(var(--c-primary-rgb) / 0.15)" : "transparent",
                    color: active === id ? "var(--c-text)" : "var(--c-muted)",
                  }}
                >
                  <Icon name={id} size={14} /> {FILES[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto p-4">
          {profile.resumeUrl && (
            <a href={profile.resumeUrl} {...ext} className="t-btn t-btn-sm w-full">
              <Icon name="download" size={15} /> {data.nav.resume || "Resume"}
            </a>
          )}
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        {/* Tabs */}
        <nav
          aria-label="Sections"
          className="sticky top-0 z-20 flex overflow-x-auto border-b"
          style={{ borderColor: "var(--c-border)", background: "var(--c-surface)" }}
        >
          {navLinks.map(({ id }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={scrollToHash}
              className="whitespace-nowrap border-r px-4 py-2.5 text-[13px]"
              style={{
                borderColor: "var(--c-border)",
                background: active === id ? "var(--c-bg)" : "transparent",
                color: active === id ? "var(--c-text)" : "var(--c-muted)",
                boxShadow: active === id ? "inset 0 2px 0 var(--c-primary)" : "none",
              }}
            >
              {FILES[id]}
            </a>
          ))}
        </nav>

        <main>
          <section
            id="home"
            className="scroll-mt-12 border-b px-6 py-14 sm:px-12 sm:py-20"
            style={{ borderColor: "var(--c-border)" }}
          >
            <p className="t-muted"># {hero.greeting}</p>
            <h1 className="mt-3 text-4xl font-bold sm:text-6xl">{profile.name}</h1>
            <p
              className="t-grad-text mt-3 text-2xl font-bold sm:text-3xl"
              style={{ fontFamily: "var(--f-head)" }}
            >
              {hero.headline}
            </p>
            <p className="t-muted mt-5 max-w-2xl text-base leading-relaxed">{fill(hero.intro)}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={hero.primaryCta.href} onClick={scrollToHash} className="t-btn">
                {hero.primaryCta.label}
              </a>
              <a href={hero.secondaryCta.href} onClick={scrollToHash} className="t-btn-ghost">
                {hero.secondaryCta.label}
              </a>
            </div>
          </section>

          {show("about") && (
            <Pane id="about">
              <div className="max-w-3xl px-6 py-8 sm:px-12">
                <h2 className="text-2xl font-bold">
                  <span className="t-muted"># </span>
                  {about.title}
                </h2>
                <p className="mt-4 text-lg font-semibold">{about.lead}</p>
                <p className="t-muted mt-3 leading-relaxed">
                  <Rich text={about.body} highlight={about.highlight} />
                </p>
              </div>
            </Pane>
          )}

          {show("experience") && (
            <Pane id="experience">
              <Code
                lines={[
                  "[",
                  ...timeline.flatMap((item, i) => [
                    `${ind}{`,
                    <>
                      {ind}
                      {ind}
                      <K>"role"</K>: <S>{item.role}</S>,
                    </>,
                    <>
                      {ind}
                      {ind}
                      <K>"at"</K>: <S>{item.company}</S>,
                    </>,
                    <>
                      {ind}
                      {ind}
                      <K>"period"</K>: <S>{item.period}</S>
                      {item.description ? "," : ""}
                    </>,
                    ...(item.description
                      ? [
                          <>
                            {ind}
                            {ind}
                            <K>"summary"</K>: <S>{item.description}</S>
                          </>,
                        ]
                      : []),
                    `${ind}}${i < timeline.length - 1 ? "," : ""}`,
                  ]),
                  "]",
                ]}
              />
            </Pane>
          )}

          {show("skills") && (
            <Pane id="skills">
              <Code
                lines={[
                  <C>{`// ${data.skillsSection.subtitle}`}</C>,
                  <>
                    <K>export const</K> skills = [
                  </>,
                  ...skills.map((s, i) => (
                    <>
                      {ind}
                      <S>{s.label}</S>
                      {i < skills.length - 1 ? "," : ""}
                    </>
                  )),
                  <>
                    ] <K>as const</K>;
                  </>,
                ]}
              />
              <SkillGroups className="px-6 pb-8 pt-2 sm:px-12" />
            </Pane>
          )}

          {show("automation") && (
            <Pane id="automation">
              <div className="px-6 py-8 sm:px-12">
                <p className="mb-6">
                  <C>{`/* ${automation.subtitle} */`}</C>
                </p>
                <AutomationCards cardClassName="p-5" />
                <ProcessSteps className="mt-10" />
              </div>
            </Pane>
          )}

          {show("work") && (
            <Pane id="work">
              <div className="px-6 py-8 sm:px-12">
                <p className="t-muted mb-6">
                  <C>{`/* ${data.workSection.subtitle} */`}</C>
                </p>
                <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {projects.map((p) => (
                    <li key={p.id} className="t-card t-card-hover overflow-hidden">
                      <div className="t-shot">
                        <ProjectShot project={p} />
                      </div>
                      <div className="p-4">
                        <p className="font-semibold">
                          <K>&lt;</K>
                          {p.name.replace(/\s+/g, "")}
                          <K> /&gt;</K>
                        </p>
                        {p.description && (
                          <p className="t-muted mt-2 text-[13px] leading-relaxed">{p.description}</p>
                        )}
                        <Tags tags={p.tags} className="mt-3" />
                        <ProjectLinks project={p} className="mt-4" />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Pane>
          )}

          {show("contact") && (
            <Pane id="contact">
              <div className="max-w-xl px-6 py-8 sm:px-12">
                <p>
                  <K>echo</K> <S>{contactSection.title}</S>
                </p>
                {contactSection.subtitle && <p className="t-muted mb-6 mt-2">{contactSection.subtitle}</p>}
                <ContactForm />
              </div>
            </Pane>
          )}
        </main>

        {/* Status bar */}
        <footer
          className="flex flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-xs"
          style={{ background: "var(--c-primary)", color: "var(--c-on-primary)" }}
        >
          <span>⎇ main · {profile.role}</span>
          <span>
            © <Year /> {footer.text}
          </span>
        </footer>
      </div>
    </div>
  );
};

export default Ide;
