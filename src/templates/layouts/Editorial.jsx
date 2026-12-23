import React from "react";
import { usePortfolio } from "../../data/PortfolioContext";
import Reveal from "../../components/ui/Reveal";
import Icon from "../../components/ui/Icon";
import ProjectShot from "../../components/ui/ProjectShot";
import { AutomationCards, ProcessSteps, SkillGroups, useAutomation } from "../shared/qa";
import { Avatar, ContactForm, Rich, Year, ext, scrollToHash, useTimeline } from "../shared/blocks";

/** Magazine layout: big serif type, rules, numbered stories and a drop cap. */

const Rule = ({ thick }) => <hr style={{ borderColor: "var(--c-text)", borderTopWidth: thick ? 3 : 1 }} />;

const Kicker = ({ n, children }) => (
  <div className="mb-10">
    <Rule thick />
    <div className="flex items-baseline justify-between py-3 text-xs font-semibold uppercase tracking-[0.25em]">
      <span>
        {n} — {children}
      </span>
    </div>
    <Rule />
  </div>
);

const Editorial = () => {
  const { data, fill, show, navLinks } = usePortfolio();
  const {
    profile,
    hero,
    about,
    skills,
    projects,
    contactSection,
    footer,
    workSection,
    skillsSection,
    experienceSection,
  } = data;
  const timeline = useTimeline();
  const automation = useAutomation();
  const today = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  let n = 0;
  const next = () => String(++n).padStart(2, "0");

  return (
    <>
      <div className="t-bg" aria-hidden="true" />
      <div className="t-container !max-w-6xl">
        {/* Masthead */}
        <header className="pt-6">
          <div className="t-muted flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-[0.2em]">
            <span>{today}</span>
            <span>{profile.location}</span>
            <span>The Portfolio Edition</span>
          </div>
          <div className="mt-3">
            <Rule thick />
          </div>
          <nav
            aria-label="Main"
            className="flex flex-wrap justify-center gap-x-8 gap-y-2 py-3 text-sm font-semibold uppercase tracking-[0.18em]"
          >
            {navLinks
              .filter((l) => l.id !== "home")
              .map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={scrollToHash}
                  className="hover:text-[color:var(--c-primary)]"
                >
                  {label}
                </a>
              ))}
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} {...ext} className="t-primary">
                {data.nav.resume || "Resume"} ↗
              </a>
            )}
          </nav>
          <Rule />
        </header>

        <section id="home" className="t-rise py-14 text-center sm:py-20">
          <p className="t-eyebrow" style={{ "--i": 0 }}>
            {hero.greeting}
          </p>
          <h1
            className="mt-4 text-[clamp(3rem,11vw,9.5rem)] font-bold leading-[0.9]"
            style={{ "--i": 1, letterSpacing: "-0.04em" }}
          >
            {profile.name}
          </h1>
          <p
            className="mx-auto mt-8 max-w-3xl text-2xl italic leading-snug sm:text-3xl"
            style={{ "--i": 2, fontFamily: "var(--f-head)" }}
          >
            {hero.headline}
          </p>
          <p className="t-muted mx-auto mt-6 max-w-2xl text-lg leading-relaxed" style={{ "--i": 3 }}>
            {fill(hero.intro)}
          </p>
        </section>

        {show("about") && (
          <section id="about" className="scroll-mt-8 py-12">
            <Kicker n={next()}>{about.title}</Kicker>
            <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
              <Reveal>
                <Avatar className="aspect-[4/5] w-full grayscale" fallbackClassName="t-primary text-7xl" />
                <p className="t-muted mt-3 text-xs uppercase tracking-widest">
                  {profile.name}, {profile.role}
                </p>
              </Reveal>
              <Reveal index={1}>
                <p
                  className="text-3xl font-semibold leading-tight sm:text-4xl"
                  style={{ fontFamily: "var(--f-head)" }}
                >
                  “{about.lead}”
                </p>
                <p className="t-dropcap mt-8 text-lg leading-relaxed md:columns-2 md:gap-10">
                  <Rich text={about.body} highlight={about.highlight} />
                </p>
              </Reveal>
            </div>
          </section>
        )}

        {show("work") && (
          <section id="work" className="scroll-mt-8 py-12">
            <Kicker n={next()}>{workSection.title}</Kicker>
            <ul>
              {projects.map((p, i) => (
                <Reveal
                  as="li"
                  key={p.id}
                  className="group grid gap-6 border-b py-8 md:grid-cols-[80px_1.2fr_1fr] md:items-center"
                  style={{ borderColor: "var(--c-border)" }}
                >
                  <span className="t-primary text-4xl font-bold" style={{ fontFamily: "var(--f-head)" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-3xl font-bold leading-tight sm:text-4xl">
                      <a href={p.live || p.github || undefined} {...ext} className="hover:italic">
                        {p.name}
                      </a>
                    </h3>
                    {p.description && <p className="t-muted mt-3 text-lg">{p.description}</p>}
                    <p className="mt-4 flex flex-wrap gap-4 text-xs font-semibold uppercase tracking-[0.18em]">
                      {(p.tags || []).map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                      {p.live && (
                        <a href={p.live} {...ext} className="t-primary">
                          {workSection.liveLabel} ↗
                        </a>
                      )}
                      {p.github && (
                        <a href={p.github} {...ext} className="t-primary">
                          {workSection.codeLabel} ↗
                        </a>
                      )}
                    </p>
                  </div>
                  <div className="t-shot" style={{ borderRadius: "var(--radius)" }}>
                    <ProjectShot project={p} />
                  </div>
                </Reveal>
              ))}
            </ul>
          </section>
        )}

        <div className="grid gap-12 py-12 md:grid-cols-2">
          {show("experience") && (
            <section id="experience" className="scroll-mt-8">
              <Kicker n={next()}>{experienceSection.title}</Kicker>
              <dl className="flex flex-col gap-8">
                {timeline.map((item, i) => (
                  <Reveal key={item.id || i} index={i}>
                    <dt className="t-muted text-xs font-semibold uppercase tracking-[0.2em]">
                      {item.period}
                    </dt>
                    <dd>
                      <p className="mt-1 text-2xl font-bold" style={{ fontFamily: "var(--f-head)" }}>
                        {item.role}
                      </p>
                      <p className="italic">{item.company}</p>
                      {item.description && <p className="t-muted mt-2">{item.description}</p>}
                    </dd>
                  </Reveal>
                ))}
              </dl>
            </section>
          )}
          {show("skills") && (
            <section id="skills" className="scroll-mt-8">
              <Kicker n={next()}>{skillsSection.title}</Kicker>
              <Reveal
                as="ul"
                className="text-2xl leading-relaxed sm:text-3xl"
                style={{ fontFamily: "var(--f-head)" }}
              >
                {skills.map((s, i) => (
                  <li key={s.id || s.label} className="inline">
                    {s.label}
                    {i < skills.length - 1 && <span className="t-primary"> · </span>}
                  </li>
                ))}
              </Reveal>
              <SkillGroups className="mt-10" wide={false} />
            </section>
          )}
        </div>

        {show("automation") && (
          <section id="automation" className="scroll-mt-8 py-12">
            <Kicker n={next()}>{automation.title}</Kicker>
            <p
              className="mb-10 max-w-3xl text-3xl font-semibold leading-tight"
              style={{ fontFamily: "var(--f-head)" }}
            >
              {automation.subtitle}
            </p>
            <AutomationCards />
            <ProcessSteps className="mt-12" />
          </section>
        )}

        {show("contact") && (
          <section id="contact" className="scroll-mt-8 py-12">
            <Kicker n={next()}>{contactSection.eyebrow}</Kicker>
            <div className="grid gap-10 md:grid-cols-2">
              <Reveal>
                <h2 className="text-5xl font-bold leading-none sm:text-7xl">{contactSection.title}</h2>
                {contactSection.subtitle && <p className="t-muted mt-6 text-lg">{contactSection.subtitle}</p>}
                {profile.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    className="t-link mt-6 inline-flex items-center gap-2 text-lg"
                  >
                    <Icon name="email" size={18} /> {profile.email}
                  </a>
                )}
              </Reveal>
              <ContactForm />
            </div>
          </section>
        )}

        <footer className="pb-10 pt-6">
          <Rule thick />
          <div className="t-muted flex flex-wrap justify-between gap-2 pt-3 text-xs uppercase tracking-[0.2em]">
            <span>
              © <Year /> {footer.text}
            </span>
            <span className="flex gap-4">
              {data.socialLinks.map((s) => (
                <a
                  key={s.id || s.label}
                  href={s.href}
                  {...ext}
                  className="hover:text-[color:var(--c-primary)]"
                >
                  {s.label}
                </a>
              ))}
            </span>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Editorial;
