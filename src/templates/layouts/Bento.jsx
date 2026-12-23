import React from "react";
import { usePortfolio } from "../../data/PortfolioContext";
import Reveal from "../../components/ui/Reveal";
import Icon from "../../components/ui/Icon";
import ProjectShot from "../../components/ui/ProjectShot";
import { AutomationCards, ProcessSteps, SkillGroups, useAutomation } from "../shared/qa";
import TopNav from "../shared/TopNav";
import { SimpleFooter } from "./Stacked";
import {
  Avatar,
  ContactForm,
  ProjectLinks,
  Rich,
  SocialIcons,
  Tags,
  ext,
  scrollToHash,
  useTimeline,
} from "../shared/blocks";

/** Bento-grid layout: the hero is a grid of tiles, every section is a tile. */

const Tile = ({ className = "", index = 0, children, ...rest }) => (
  <Reveal
    index={index}
    className={`t-card t-card-hover relative overflow-hidden p-6 sm:p-7 ${className}`}
    {...rest}
  >
    {children}
  </Reveal>
);

const TileLabel = ({ icon, children }) => (
  <p className="t-muted mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]">
    {icon && <Icon name={icon} size={15} />}
    {children}
  </p>
);

const Bento = () => {
  const { data, fill, asset, show } = usePortfolio();
  const {
    profile,
    hero,
    about,
    stats,
    skills,
    projects,
    workSection,
    skillsSection,
    experienceSection,
    contactSection,
  } = data;
  const timeline = useTimeline();
  const automation = useAutomation();
  const [featured, ...rest] = projects;

  return (
    <>
      <div className="t-bg" aria-hidden="true" />
      <TopNav variant="pill" />
      <main className="t-container pb-16 pt-10">
        {/* Hero grid */}
        <section id="home" className="grid auto-rows-[minmax(0,auto)] gap-4 md:grid-cols-4">
          <Tile className="flex flex-col justify-between md:col-span-3 md:row-span-2 md:min-h-[420px]">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16 rounded-2xl" fallbackClassName="t-grad-text text-2xl" />
              {profile.availability && (
                <span className="t-chip">
                  <span className="h-2 w-2 rounded-full bg-green-500" /> {profile.availability}
                </span>
              )}
            </div>
            <div className="mt-10">
              <p className="t-muted text-lg">{hero.greeting}</p>
              <h1 className="mt-1 text-5xl font-extrabold leading-none sm:text-7xl">{profile.name}</h1>
              <p
                className="t-grad-text mt-3 text-2xl font-bold sm:text-4xl"
                style={{ fontFamily: "var(--f-head)" }}
              >
                {hero.headline}
              </p>
              <p className="t-muted mt-5 max-w-2xl leading-relaxed">{fill(hero.intro)}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={hero.primaryCta.href} onClick={scrollToHash} className="t-btn">
                  {hero.primaryCta.label} <Icon name="arrowRight" size={18} />
                </a>
                <a href={hero.secondaryCta.href} onClick={scrollToHash} className="t-btn-ghost">
                  {hero.secondaryCta.label}
                </a>
              </div>
            </div>
          </Tile>

          {(stats || []).slice(0, 2).map((s, i) => (
            <Tile key={s.id} index={i + 1} className="flex flex-col justify-end">
              <p className="t-grad-text text-5xl font-extrabold" style={{ fontFamily: "var(--f-head)" }}>
                {fill(s.value)}
              </p>
              <p className="t-muted mt-2 text-sm">{s.label}</p>
            </Tile>
          ))}

          <Tile index={3} className="md:col-span-2">
            <TileLabel icon="location">Based in</TileLabel>
            <p className="t-h text-2xl font-bold">{profile.location || "Remote"}</p>
            <p className="t-muted mt-1">{profile.role}</p>
          </Tile>
          <Tile index={4} className="md:col-span-2">
            <TileLabel icon="chat">Connect</TileLabel>
            <SocialIcons />
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                {...ext}
                className="t-link mt-4 inline-flex items-center gap-2 text-sm"
              >
                <Icon name="document" size={16} /> {data.nav.resume || "Resume"}
              </a>
            )}
          </Tile>
        </section>

        {show("about") && (
          <section id="about" className="mt-4 grid gap-4 md:grid-cols-4" style={{ scrollMarginTop: "5rem" }}>
            <Tile className="md:col-span-4">
              <TileLabel icon="about">{about.title}</TileLabel>
              <p className="t-h max-w-4xl text-2xl font-semibold leading-snug sm:text-3xl">{about.lead}</p>
              <p className="t-muted mt-5 max-w-4xl leading-relaxed">
                <Rich text={about.body} highlight={about.highlight} />
              </p>
            </Tile>
          </section>
        )}

        {show("skills") && (
          <section id="skills" className="mt-4" style={{ scrollMarginTop: "5rem" }}>
            <Tile>
              <TileLabel icon="skills">{skillsSection.title}</TileLabel>
              <p className="t-h mb-6 text-2xl font-bold">{skillsSection.subtitle}</p>
              <div className="t-marquee">
                {[0, 1].map((copy) => (
                  <ul key={copy} className="t-marquee-track" aria-hidden={copy === 1}>
                    {skills.map((s) => (
                      <li key={s.id || s.label} className="t-chip !py-2 !pl-2 !pr-4 text-sm">
                        {s.icon && (
                          <img src={asset(s.icon)} alt="" className="h-7 w-7 object-contain" loading="lazy" />
                        )}
                        {s.label}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
              <SkillGroups className="mt-10" />
            </Tile>
          </section>
        )}

        {show("automation") && (
          <section id="automation" className="mt-4" style={{ scrollMarginTop: "5rem" }}>
            <Tile>
              <TileLabel icon="automation">{automation.title}</TileLabel>
              <p className="t-h text-2xl font-bold">{automation.subtitle}</p>
            </Tile>
            <AutomationCards className="mt-4" />
            {automation.process.length > 0 && (
              <Tile className="mt-4">
                <ProcessSteps />
              </Tile>
            )}
          </section>
        )}

        {show("work") && (
          <section id="work" className="mt-4" style={{ scrollMarginTop: "5rem" }}>
            <div className="grid gap-4 md:grid-cols-3">
              {featured && (
                <Tile className="!p-0 md:col-span-2 md:row-span-2">
                  <div className="t-shot !aspect-[16/9]">
                    <ProjectShot project={featured} />
                  </div>
                  <div className="p-6 sm:p-7">
                    <TileLabel icon="work">{workSection.title} · Featured</TileLabel>
                    <h3 className="text-2xl font-bold">{featured.name}</h3>
                    {featured.description && <p className="t-muted mt-2">{featured.description}</p>}
                    <Tags tags={featured.tags} className="mt-4" />
                    <ProjectLinks project={featured} className="mt-5" />
                  </div>
                </Tile>
              )}
              {rest.map((p, i) => (
                <Tile key={p.id} index={i % 3} className="!p-0">
                  <div className="t-shot">
                    <ProjectShot project={p} />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold">{p.name}</h3>
                    {p.description && <p className="t-muted mt-1 text-sm">{p.description}</p>}
                    <ProjectLinks project={p} className="mt-4" />
                  </div>
                </Tile>
              ))}
            </div>
          </section>
        )}

        <div className="mt-4 grid gap-4 md:grid-cols-5">
          {show("experience") && (
            <section id="experience" className="md:col-span-2" style={{ scrollMarginTop: "5rem" }}>
              <Tile className="h-full">
                <TileLabel icon="experience">{experienceSection.title}</TileLabel>
                <ol className="flex flex-col gap-6">
                  {timeline.map((item, i) => (
                    <li key={item.id || i} className="flex gap-4">
                      <span className="t-chip h-9 w-9 shrink-0 justify-center !p-0">
                        <Icon name={item.kind === "edu" ? "education" : "work"} size={16} />
                      </span>
                      <div>
                        <p className="font-semibold">{item.role}</p>
                        <p className="t-muted text-sm">
                          {item.company} · {item.period}
                        </p>
                        {item.description && <p className="t-muted mt-2 text-sm">{item.description}</p>}
                      </div>
                    </li>
                  ))}
                </ol>
              </Tile>
            </section>
          )}
          {show("contact") && (
            <section
              id="contact"
              className={show("experience") ? "md:col-span-3" : "md:col-span-5"}
              style={{ scrollMarginTop: "5rem" }}
            >
              <Tile className="h-full">
                <TileLabel icon="contact">{contactSection.eyebrow}</TileLabel>
                <h2 className="text-3xl font-bold">{contactSection.title}</h2>
                {contactSection.subtitle && <p className="t-muted mb-6 mt-2">{contactSection.subtitle}</p>}
                <ContactForm />
              </Tile>
            </section>
          )}
        </div>
      </main>
      <SimpleFooter />
    </>
  );
};

export default Bento;
