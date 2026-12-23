import React from "react";
import { usePortfolio } from "../../data/PortfolioContext";
import Reveal from "../../components/ui/Reveal";
import Icon from "../../components/ui/Icon";
import ProjectShot from "../../components/ui/ProjectShot";
import { AutomationCards, ProcessSteps, SkillGroups, useAutomation } from "../shared/qa";
import TopNav from "../shared/TopNav";
import {
  Avatar,
  ContactForm,
  ProjectLinks,
  Rich,
  SocialIcons,
  Tags,
  Year,
  scrollToHash,
  useTimeline,
  EduGraph,
} from "../shared/blocks";

/** Neo-brutalism: thick outlines, hard shadows, loud colors, rotated stickers and a marquee. */

const Heading = ({ children, color = "var(--c-accent)" }) => (
  <Reveal className="mb-10">
    <h2
      className="inline-block -rotate-1 border-[3px] px-4 py-1 text-[clamp(1.4rem,6.6vw,2.25rem)] font-black uppercase sm:text-6xl"
      style={{ borderColor: "var(--c-text)", background: color, boxShadow: "6px 6px 0 var(--c-text)" }}
    >
      {children}
    </h2>
  </Reveal>
);

const Brutal = () => {
  const { data, fill, asset, show } = usePortfolio();
  const {
    profile,
    hero,
    about,
    skills,
    projects,
    contactSection,
    footer,
    stats,
    workSection,
    skillsSection,
    experienceSection,
  } = data;
  const timeline = useTimeline();
  const automation = useAutomation();

  return (
    <>
      <div className="t-bg" aria-hidden="true" />
      <TopNav variant="bar" />
      <main>
        <section
          id="home"
          className="t-container grid items-center gap-12 py-16 lg:grid-cols-[1.5fr_1fr] lg:py-24"
        >
          <div className="t-rise min-w-0">
            <p
              className="t-card inline-block -rotate-2 px-3 py-1 font-bold"
              style={{ "--i": 0, background: "var(--c-accent)" }}
            >
              {hero.greeting} 👋
            </p>
            <h1
              className="mt-6 text-[clamp(1.9rem,10vw,6rem)] font-black uppercase leading-[0.9] lg:text-[clamp(3.5rem,5.4vw,4.35rem)]"
              style={{ "--i": 1 }}
            >
              {profile.name}
            </h1>
            <p className="mt-6 text-2xl font-bold sm:text-3xl" style={{ "--i": 2 }}>
              <span
                className="px-2"
                style={{
                  background: "var(--c-primary)",
                  boxDecorationBreak: "clone",
                  WebkitBoxDecorationBreak: "clone",
                }}
              >
                {hero.headline}
              </span>
            </p>
            <p className="mt-6 max-w-2xl text-lg font-medium" style={{ "--i": 3 }}>
              {fill(hero.intro)}
            </p>
            <div className="mt-9 flex flex-wrap gap-4" style={{ "--i": 4 }}>
              <a href={hero.primaryCta.href} onClick={scrollToHash} className="t-btn">
                {hero.primaryCta.label} <Icon name="arrowRight" size={18} />
              </a>
              <a href={hero.secondaryCta.href} onClick={scrollToHash} className="t-btn-ghost">
                {hero.secondaryCta.label}
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="t-card rotate-2 overflow-hidden" style={{ background: "var(--c-primary)" }}>
              <Avatar className="aspect-square w-full" fallbackClassName="text-8xl font-black" />
            </div>
            {stats?.[0] && (
              <div
                className="t-card absolute -bottom-6 -left-4 -rotate-6 px-4 py-3"
                style={{ background: "var(--c-accent)" }}
              >
                <p className="text-3xl font-black">{fill(stats[0].value)}</p>
                <p className="text-sm font-bold">{stats[0].label}</p>
              </div>
            )}
          </div>
        </section>

        {show("skills") && (
          <div
            className="t-marquee -rotate-1 border-y-[3px] py-4"
            style={{
              borderColor: "var(--c-text)",
              background: "var(--c-primary)",
              maskImage: "none",
              WebkitMaskImage: "none",
            }}
          >
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                className="t-marquee-track !gap-8 !pr-8 text-2xl font-black uppercase"
                aria-hidden={copy === 1}
              >
                {skills.map((s) => (
                  <li key={s.id || s.label} className="flex items-center gap-8 whitespace-nowrap">
                    {s.label} <span>✦</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        )}

        {show("about") && (
          <section id="about" className="t-section">
            <div className="t-container">
              <Heading>{about.title}</Heading>
              <div className="grid gap-6 lg:grid-cols-3">
                <Reveal className="t-card p-8 lg:col-span-2">
                  <p className="text-2xl font-black sm:text-3xl">{about.lead}</p>
                  <p className="mt-5 text-lg font-medium leading-relaxed">
                    <Rich text={about.body} highlight={about.highlight} className="px-1 font-black" />
                  </p>
                </Reveal>
                <div className="grid gap-6">
                  {(stats || []).map((s, i) => (
                    <Reveal
                      key={s.id}
                      index={i}
                      className="t-card p-6"
                      style={{ background: i % 2 ? "var(--c-accent)" : "var(--c-primary)" }}
                    >
                      <p className="text-4xl font-black">{fill(s.value)}</p>
                      <p className="font-bold">{s.label}</p>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {show("work") && (
          <section id="work" className="t-section">
            <div className="t-container">
              <Heading color="var(--c-primary)">{workSection.title}</Heading>
              <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((p, i) => (
                  <Reveal
                    as="li"
                    key={p.id}
                    index={i}
                    className="t-card t-card-hover flex flex-col overflow-hidden"
                  >
                    <div className="t-shot border-b-[3px]" style={{ borderColor: "var(--c-text)" }}>
                      <ProjectShot project={p} />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-2xl font-black uppercase">{p.name}</h3>
                      {p.description && <p className="mt-2 flex-1 font-medium">{p.description}</p>}
                      <Tags tags={p.tags} className="mt-4" />
                      <ProjectLinks project={p} className="mt-5" />
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        )}

        {show("skills") && (
          <section id="skills" className="t-section">
            <div className="t-container">
              <Heading>{skillsSection.title}</Heading>
              <ul className="flex flex-wrap gap-4">
                {skills.map((s, i) => (
                  <Reveal
                    as="li"
                    key={s.id || s.label}
                    index={i}
                    className="t-card t-card-hover flex items-center gap-3 px-4 py-3 font-bold"
                    style={{ transform: `rotate(${((i % 5) - 2) * 1.2}deg)` }}
                  >
                    {s.icon && (
                      <img src={asset(s.icon)} alt="" className="h-8 w-8 object-contain" loading="lazy" />
                    )}
                    {s.label}
                  </Reveal>
                ))}
              </ul>
              <SkillGroups className="t-card mt-10 p-8" />
            </div>
          </section>
        )}

        {show("automation") && (
          <section id="automation" className="t-section">
            <div className="t-container">
              <Heading>{automation.title}</Heading>
              <p className="mb-8 max-w-3xl text-xl font-bold">{automation.subtitle}</p>
              <AutomationCards />
              <ProcessSteps className="t-card mt-8 p-8" />
            </div>
          </section>
        )}

        {show("experience") && (
          <section id="experience" className="t-section">
            <div className="t-container">
              <Heading color="var(--c-primary)">{experienceSection.title}</Heading>
              <ol className="grid gap-6 md:grid-cols-2">
                {timeline.map((item, i) => (
                  <Reveal as="li" key={item.id || i} index={i} className="t-card flex flex-col p-7">
                    <p className="t-chip self-start font-bold">{item.period}</p>
                    <h3 className="mt-4 text-2xl font-black">{item.role}</h3>
                    <p className="font-bold">{item.company}</p>
                    {item.description && <p className="mt-3 font-medium">{item.description}</p>}
                    {item.kind === "edu" && <EduGraph item={item} />}
                  </Reveal>
                ))}
              </ol>
            </div>
          </section>
        )}

        {show("contact") && (
          <section id="contact" className="t-section">
            <div className="t-container">
              <Reveal
                className="t-card grid gap-10 p-8 sm:p-12 lg:grid-cols-2"
                style={{ background: "var(--c-accent)" }}
              >
                <div>
                  <h2 className="text-[clamp(1.6rem,7.8vw,3rem)] font-black uppercase leading-none sm:text-6xl">
                    {contactSection.title}
                  </h2>
                  {contactSection.subtitle && (
                    <p className="mt-5 text-xl font-bold">{contactSection.subtitle}</p>
                  )}
                  <SocialIcons className="mt-8" linkClassName="t-btn-ghost !h-12 !w-12 !p-0" />
                </div>
                <ContactForm />
              </Reveal>
            </div>
          </section>
        )}
      </main>
      <footer className="border-t-[3px] py-8 text-center font-bold" style={{ borderColor: "var(--c-text)" }}>
        © <Year /> · {footer.text}
      </footer>
    </>
  );
};

export default Brutal;
