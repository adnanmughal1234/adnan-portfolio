import React from "react";
import { usePortfolio } from "../../data/PortfolioContext";
import useActiveSection from "../../hooks/useActiveSection";
import Reveal from "../../components/ui/Reveal";
import Icon from "../../components/ui/Icon";
import ProjectShot from "../../components/ui/ProjectShot";
import { AutomationCards, ProcessSteps, SkillGroups, useAutomation } from "../shared/qa";
import {
  ContactForm,
  ProjectLinks,
  Rich,
  SocialIcons,
  Tags,
  Year,
  ext,
  scrollToHash,
  useTimeline,
} from "../shared/blocks";

/**
 * Two-column layout: a sticky profile column on the left (name, intro, section nav, socials)
 * and the content scrolling on the right.
 */

const Block = ({ id, title, children }) => (
  <section id={id} className="scroll-mt-16 py-16 lg:py-24">
    <h2 className="t-eyebrow t-sticky-label sticky top-0 z-10 -mx-5 mb-8 px-5 py-4 backdrop-blur lg:static lg:mx-0 lg:p-0 lg:backdrop-blur-none">
      {title}
    </h2>
    {children}
  </section>
);

const Sidebar = () => {
  const { data, fill, asset, show, navLinks } = usePortfolio();
  const { profile, hero, about, projects, skills, footer, contactSection } = data;
  const links = navLinks.filter((l) => l.id !== "home");
  const active = useActiveSection(links.map((l) => l.id));
  const timeline = useTimeline();
  const automation = useAutomation();

  return (
    <>
      <div className="t-bg" aria-hidden="true" />
      <div className="mx-auto min-h-screen max-w-6xl px-5 sm:px-10 lg:flex lg:justify-between lg:gap-12 lg:px-14">
        <header
          id="home"
          className="t-rise pt-16 lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[44%] lg:flex-col lg:justify-between lg:py-20"
        >
          <div>
            <h1
              className="text-[clamp(1.75rem,8.5vw,2.25rem)] font-extrabold sm:text-5xl"
              style={{ "--i": 0 }}
            >
              <a href="#home">{profile.name}</a>
            </h1>
            <p className="t-primary mt-3 text-lg font-semibold sm:text-xl" style={{ "--i": 1 }}>
              {hero.headline}
            </p>
            <p className="t-muted mt-4 max-w-sm leading-relaxed" style={{ "--i": 2 }}>
              {profile.tagline || fill(hero.intro).split(". ")[0] + "."}
            </p>
            <nav aria-label="Sections" className="mt-14 hidden lg:block" style={{ "--i": 3 }}>
              <ul className="flex flex-col gap-1">
                {links.map(({ id, label }) => {
                  const isActive = active === id;
                  return (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        onClick={scrollToHash}
                        className="group flex items-center gap-4 py-2.5"
                      >
                        <span
                          className="h-px transition-all duration-300 group-hover:w-16"
                          style={{
                            width: isActive ? 64 : 32,
                            background: isActive ? "var(--c-text)" : "var(--c-muted)",
                          }}
                        />
                        <span
                          className="text-xs font-bold uppercase tracking-[0.2em] transition-colors"
                          style={{ color: isActive ? "var(--c-text)" : "var(--c-muted)" }}
                        >
                          {label}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4" style={{ "--i": 4 }}>
            <SocialIcons />
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} {...ext} className="t-btn-ghost t-btn-sm">
                <Icon name="document" size={16} /> {data.nav.resume || "Resume"}
              </a>
            )}
          </div>
        </header>

        <main className="pt-8 lg:w-[56%] lg:py-8">
          {show("about") && (
            <Block id="about" title={about.title}>
              <Reveal>
                <p className="t-h mb-5 text-xl font-semibold">{about.lead}</p>
                <p className="t-muted leading-relaxed">
                  <Rich text={about.body} highlight={about.highlight} />
                </p>
                <p className="t-muted mt-5 leading-relaxed">{fill(hero.intro)}</p>
              </Reveal>
            </Block>
          )}

          {show("experience") && (
            <Block id="experience" title={data.experienceSection.title}>
              <ol className="flex flex-col gap-4">
                {timeline.map((item, i) => (
                  <Reveal
                    as="li"
                    key={item.id || i}
                    index={i}
                    className="t-card t-card-hover grid gap-2 p-5 sm:grid-cols-[130px_1fr] sm:gap-6"
                    style={{ background: "transparent" }}
                  >
                    <p className="t-muted pt-1 text-xs font-semibold uppercase tracking-wider">
                      {item.period}
                    </p>
                    <div>
                      <h3 className="font-semibold">
                        {item.role} <span className="t-primary">· {item.company}</span>
                      </h3>
                      {item.description && (
                        <p className="t-muted mt-2 text-sm leading-relaxed">{item.description}</p>
                      )}
                      {item.highlights?.length > 0 && (
                        <ul className="t-muted mt-2 list-disc space-y-1 pl-4 text-sm">
                          {item.highlights.map((h, j) => (
                            <li key={j}>{h}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </Reveal>
                ))}
              </ol>
            </Block>
          )}

          {show("skills") && (
            <Block id="skills" title={data.skillsSection.title}>
              <Reveal as="ul" className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <li key={s.id || s.label} className="t-chip !py-1.5">
                    {s.icon && (
                      <img src={asset(s.icon)} alt="" className="h-5 w-5 object-contain" loading="lazy" />
                    )}
                    {s.label}
                  </li>
                ))}
              </Reveal>
              <SkillGroups className="mt-10" wide={false} />
            </Block>
          )}

          {show("automation") && (
            <Block id="automation" title={automation.title}>
              <p className="t-h mb-6 text-xl font-semibold">{automation.subtitle}</p>
              <AutomationCards className="!grid-cols-1" cardClassName="p-5" />
              <ProcessSteps className="mt-10" columns="sm:grid-cols-2" />
            </Block>
          )}

          {show("work") && (
            <Block id="work" title={data.workSection.title}>
              <ul className="flex flex-col gap-4">
                {projects.map((p, i) => (
                  <Reveal
                    as="li"
                    key={p.id}
                    index={i}
                    className="t-card t-card-hover grid gap-5 p-5 sm:grid-cols-[180px_1fr]"
                  >
                    <div className="t-shot rounded-md" style={{ borderRadius: "calc(var(--radius) * 0.6)" }}>
                      <ProjectShot project={p} />
                    </div>
                    <div>
                      <h3 className="font-semibold">
                        <a href={p.live || p.github || undefined} {...ext} className="hover:underline">
                          {p.name} <Icon name="external" size={14} className="inline" />
                        </a>
                      </h3>
                      {p.description && (
                        <p className="t-muted mt-2 text-sm leading-relaxed">{p.description}</p>
                      )}
                      <Tags tags={p.tags} className="mt-3" />
                      {p.github && <ProjectLinks project={{ ...p, live: "" }} className="mt-3" />}
                    </div>
                  </Reveal>
                ))}
              </ul>
            </Block>
          )}

          {show("contact") && (
            <Block id="contact" title={contactSection.eyebrow}>
              <Reveal>
                <h3 className="text-3xl font-bold">{contactSection.title}</h3>
                {contactSection.subtitle && <p className="t-muted mb-6 mt-2">{contactSection.subtitle}</p>}
                <ContactForm />
              </Reveal>
            </Block>
          )}

          <footer className="t-muted pb-16 text-sm">
            © <Year /> · {footer.text}
          </footer>
        </main>
      </div>
    </>
  );
};

export default Sidebar;
