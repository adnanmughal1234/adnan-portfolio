import React from "react";
import { usePortfolio } from "../../data/PortfolioContext";
import Reveal from "../../components/ui/Reveal";
import Icon from "../../components/ui/Icon";
import ProjectShot from "../../components/ui/ProjectShot";
import { AutomationCards, ProcessSteps, SkillGroups, skillGridStyle, useAutomation } from "../shared/qa";
import TopNav from "../shared/TopNav";
import {
  Avatar,
  ContactForm,
  ProjectLinks,
  Rich,
  SocialIcons,
  Tags,
  Year,
  ext,
  scrollToHash,
  useTimeline,
  EduGraph,
} from "../shared/blocks";

/**
 * Classic one-page layout: nav, hero, then stacked sections.
 * Options (template.options): nav, hero, skills, work, experience.
 */

const SectionTitle = ({ eyebrow, title, subtitle, center }) => (
  <Reveal className={`mb-12 ${center ? "text-center" : ""}`}>
    {eyebrow && <p className="t-eyebrow mb-3">{eyebrow}</p>}
    <h2 className="text-3xl font-bold leading-tight sm:text-4xl">{title}</h2>
    {subtitle && <p className={`t-muted mt-4 max-w-2xl text-lg ${center ? "mx-auto" : ""}`}>{subtitle}</p>}
  </Reveal>
);

const Hero = ({ variant }) => {
  const { data, fill } = usePortfolio();
  const { hero, profile, stats } = data;
  const center = variant === "center";
  const split = variant === "split";

  const text = (
    <div className={`t-rise ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      {profile.availability && (
        <p className={`t-chip mb-6 ${center ? "mx-auto" : ""}`} style={{ "--i": 0, width: "fit-content" }}>
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
          </span>
          {profile.availability}
        </p>
      )}
      <p className="t-muted text-lg" style={{ "--i": 1 }}>
        {hero.greeting}
      </p>
      <h1 className="mt-2 text-5xl font-extrabold leading-[1.02] sm:text-7xl" style={{ "--i": 2 }}>
        {profile.name}
      </h1>
      <p
        className="t-grad-text mt-3 text-3xl font-bold sm:text-5xl"
        style={{ "--i": 3, fontFamily: "var(--f-head)" }}
      >
        {hero.headline}
      </p>
      <p
        className={`t-muted mt-6 text-lg leading-relaxed ${center ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
        style={{ "--i": 4 }}
      >
        {fill(hero.intro)}
      </p>
      <div className={`mt-9 flex flex-wrap gap-3 ${center ? "justify-center" : ""}`} style={{ "--i": 5 }}>
        <a href={hero.primaryCta.href} onClick={scrollToHash} className="t-btn">
          {hero.primaryCta.label} <Icon name="arrowRight" size={18} />
        </a>
        <a href={hero.secondaryCta.href} onClick={scrollToHash} className="t-btn-ghost">
          {hero.secondaryCta.label}
        </a>
      </div>
      <SocialIcons className={`mt-10 ${center ? "justify-center" : ""}`} />
    </div>
  );

  return (
    <section id="home" className="relative flex min-h-[92vh] items-center py-24">
      <div className="t-container">
        {split ? (
          <div className="grid items-center gap-14 lg:grid-cols-[1.4fr_1fr]">
            {text}
            <div className="t-rise relative mx-auto w-full max-w-sm">
              <div className="t-card overflow-hidden p-3" style={{ "--i": 3 }}>
                <Avatar className="aspect-square w-full" fallbackClassName="t-grad-text text-8xl" />
              </div>
              {stats?.length > 0 && (
                <div
                  className="t-card absolute -bottom-6 -left-6 hidden px-5 py-4 sm:block"
                  style={{ "--i": 5 }}
                >
                  <p className="t-h text-3xl font-bold">{fill(stats[0].value)}</p>
                  <p className="t-muted text-sm">{stats[0].label}</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          text
        )}
      </div>
    </section>
  );
};

const About = () => {
  const { data, fill } = usePortfolio();
  const { about, stats, profile } = data;
  return (
    <section id="about" className="t-section">
      <div className="t-container grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionTitle eyebrow={about.title} title={about.lead} />
          {profile.location && (
            <p className="t-muted -mt-6 flex items-center gap-2">
              <Icon name="location" size={18} /> {profile.location}
            </p>
          )}
        </div>
        <Reveal index={1}>
          <p className="t-muted text-lg leading-relaxed">
            <Rich text={about.body} highlight={about.highlight} />
          </p>
          {stats?.length > 0 && (
            <dl className="mt-10 grid grid-cols-3 gap-4">
              {stats.map((s) => (
                <div key={s.id} className="t-card p-5">
                  <dt className="t-muted text-sm">{s.label}</dt>
                  <dd className="t-h mt-1 text-3xl font-bold">{fill(s.value)}</dd>
                </div>
              ))}
            </dl>
          )}
        </Reveal>
      </div>
    </section>
  );
};

const Experience = ({ variant }) => {
  const { experienceSection } = usePortfolio().data;
  const items = useTimeline();
  return (
    <section id="experience" className="t-section">
      <div className="t-container">
        <SectionTitle eyebrow={experienceSection.title} title={experienceSection.subtitle} />
        {variant === "cards" ? (
          <div className="grid gap-5 md:grid-cols-2">
            {items.map((item, i) => (
              <Reveal key={item.id || i} index={i} className="t-card t-card-hover flex flex-col p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="t-chip">
                    <Icon name={item.kind === "edu" ? "education" : "work"} size={14} /> {item.period}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold">{item.role}</h3>
                <p className="t-primary font-medium">{item.company}</p>
                {item.description && <p className="t-muted mt-3">{item.description}</p>}
                {item.highlights?.length > 0 && (
                  <ul className="t-muted mt-3 list-disc space-y-1 pl-5">
                    {item.highlights.map((h, j) => (
                      <li key={j}>{h}</li>
                    ))}
                  </ul>
                )}
                {item.kind === "edu" && <EduGraph item={item} />}
              </Reveal>
            ))}
          </div>
        ) : (
          <ol className="relative ml-2 border-l-2" style={{ borderColor: "var(--c-border)" }}>
            {items.map((item, i) => (
              <Reveal as="li" key={item.id || i} index={i} className="relative pb-12 pl-8 last:pb-0 sm:pl-12">
                <span
                  className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-4"
                  style={{ background: "var(--c-primary)", borderColor: "var(--c-bg)" }}
                  aria-hidden="true"
                />
                <div className="grid gap-2 sm:grid-cols-[180px_1fr] sm:gap-8">
                  <p className="t-muted pt-0.5 text-sm font-medium">{item.period}</p>
                  <div>
                    <h3 className="text-xl font-bold">{item.role}</h3>
                    <p className="t-primary font-medium">
                      {item.company}
                      {item.location ? <span className="t-muted font-normal"> · {item.location}</span> : null}
                    </p>
                    {item.description && <p className="t-muted mt-3 max-w-2xl">{item.description}</p>}
                    {item.highlights?.length > 0 && (
                      <ul className="t-muted mt-3 max-w-2xl list-disc space-y-1 pl-5">
                        {item.highlights.map((h, j) => (
                          <li key={j}>{h}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
};

const Skills = ({ variant }) => {
  const { data, asset } = usePortfolio();
  const { skills, skillsSection } = data;
  return (
    <section id="skills" className="t-section">
      <div className="t-container">
        <SectionTitle eyebrow={skillsSection.title} title={skillsSection.subtitle} />
        {variant === "chips" ? (
          <Reveal as="ul" className="flex flex-wrap gap-3">
            {skills.map((s) => (
              <li
                key={s.id || s.label}
                className="t-card flex items-center gap-3 !rounded-full py-2 pl-2 pr-5"
              >
                {s.icon && (
                  <img
                    src={asset(s.icon)}
                    alt=""
                    className="h-9 w-9 rounded-full object-contain"
                    loading="lazy"
                  />
                )}
                <span className="font-medium">{s.label}</span>
              </li>
            ))}
          </Reveal>
        ) : (
          <ul className="skill-grid" style={skillGridStyle(skills.length)}>
            {skills.map((s, i) => (
              <Reveal
                as="li"
                key={s.id || s.label}
                index={i}
                className="t-card t-card-hover flex flex-col items-center px-2 py-3 text-center sm:py-4"
              >
                {s.icon && (
                  <img
                    src={asset(s.icon)}
                    alt=""
                    className="h-8 w-8 object-contain sm:h-12 sm:w-12"
                    loading="lazy"
                  />
                )}
                <span className="mt-2 text-xs font-semibold leading-snug sm:mt-3 sm:text-sm">{s.label}</span>
              </Reveal>
            ))}
          </ul>
        )}
        <SkillGroups className="mt-8" />
      </div>
    </section>
  );
};

const Automation = () => {
  const { title, subtitle } = useAutomation();
  return (
    <section id="automation" className="t-section">
      <div className="t-container">
        <SectionTitle eyebrow={title} title={subtitle} />
        <AutomationCards />
        <ProcessSteps className="mt-14" />
      </div>
    </section>
  );
};

const Work = ({ variant }) => {
  const { projects, workSection } = usePortfolio().data;
  return (
    <section id="work" className="t-section">
      <div className="t-container">
        <SectionTitle eyebrow={workSection.title} title={workSection.subtitle} />
        {variant === "list" ? (
          <ul className="flex flex-col gap-16">
            {projects.map((p, i) => (
              <Reveal as="li" key={p.id} className="grid items-center gap-8 md:grid-cols-2">
                <a
                  href={p.live || p.github || undefined}
                  {...ext}
                  className={`t-card t-shot block ${i % 2 ? "md:order-2" : ""}`}
                >
                  <ProjectShot project={p} />
                </a>
                <div>
                  <p className="t-eyebrow">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 text-3xl font-bold">{p.name}</h3>
                  {p.description && <p className="t-muted mt-4 text-lg">{p.description}</p>}
                  <Tags tags={p.tags} className="mt-5" />
                  <ProjectLinks project={p} className="mt-6" />
                </div>
              </Reveal>
            ))}
          </ul>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <Reveal
                as="li"
                key={p.id}
                index={i}
                className="t-card t-card-hover flex flex-col overflow-hidden"
              >
                <div className="t-shot">
                  <ProjectShot project={p} />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold">{p.name}</h3>
                  {p.description && (
                    <p className="t-muted mt-2 flex-1 text-sm leading-relaxed">{p.description}</p>
                  )}
                  <Tags tags={p.tags} className="mt-4" />
                  <ProjectLinks project={p} className="mt-5" />
                </div>
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

const Contact = () => {
  const { contactSection, profile } = usePortfolio().data;
  return (
    <section id="contact" className="t-section">
      <div className="t-container">
        <Reveal className="t-card grid gap-10 overflow-hidden p-8 sm:p-12 lg:grid-cols-2">
          <div>
            <p className="t-eyebrow mb-3">{contactSection.eyebrow}</p>
            <h2 className="text-4xl font-bold sm:text-5xl">{contactSection.title}</h2>
            {contactSection.subtitle && <p className="t-muted mt-4 text-lg">{contactSection.subtitle}</p>}
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="t-link mt-8 inline-flex items-center gap-2 text-lg"
              >
                <Icon name="email" size={20} /> {profile.email}
              </a>
            )}
            <SocialIcons className="mt-8" />
          </div>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
};

export const SimpleFooter = () => {
  const { footer } = usePortfolio().data;
  return (
    <footer className="t-divider py-10">
      <div className="t-container flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="t-muted text-sm">
          © <Year /> · {footer.text}
        </p>
        <SocialIcons size={18} />
      </div>
    </footer>
  );
};

const Stacked = ({ template }) => {
  const { show } = usePortfolio();
  const o = template.options || {};
  return (
    <>
      <div className="t-bg" aria-hidden="true" />
      <TopNav variant={o.nav || "bar"} />
      <main>
        <Hero variant={o.hero || "left"} />
        {show("about") && <About />}
        {show("experience") && <Experience variant={o.experience || "timeline"} />}
        {show("skills") && <Skills variant={o.skills || "grid"} />}
        {show("automation") && <Automation />}
        {show("work") && <Work variant={o.work || "grid"} />}
        {show("contact") && <Contact />}
      </main>
      <SimpleFooter />
    </>
  );
};

export default Stacked;
