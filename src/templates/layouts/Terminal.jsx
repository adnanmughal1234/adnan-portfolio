import React, { useEffect, useState } from "react";
import { usePortfolio } from "../../data/PortfolioContext";
import usePrefersReducedMotion from "../../hooks/usePrefersReducedMotion";
import Reveal from "../../components/ui/Reveal";
import { useAutomation, useSkillGroups } from "../shared/qa";
import { ContactForm, Rich, Year, ext, scrollToHash, useTimeline } from "../shared/blocks";

/** Hacker-style terminal: every section is a command and its output. */

const useTyped = (text, speed = 38) => {
  const reduced = usePrefersReducedMotion();
  const [count, setCount] = useState(reduced ? text.length : 0);
  useEffect(() => {
    if (reduced) {
      setCount(text.length);
      return undefined;
    }
    setCount(0);
    const id = setInterval(() => {
      setCount((c) => {
        if (c >= text.length) {
          clearInterval(id);
          return c;
        }
        return c + 1;
      });
    }, speed);
    return () => clearInterval(id);
  }, [text, speed, reduced]);
  return text.slice(0, count);
};

const Prompt = ({ cmd, user }) => (
  <p className="break-all">
    <span className="t-primary">{user}@portfolio</span>
    <span className="t-muted">:</span>
    <span style={{ color: "var(--c-accent)" }}>~</span>
    <span className="t-muted">$ </span>
    <span className={cmd ? "" : "t-caret"}>{cmd}</span>
  </p>
);

const Cmd = ({ id, cmd, user, children }) => (
  <Reveal as="section" id={id} className="scroll-mt-20 py-6">
    <Prompt cmd={cmd} user={user} />
    <div className="mt-3 pl-0 sm:pl-4">{children}</div>
  </Reveal>
);

const Terminal = ({ template }) => {
  const { data, fill, show, navLinks } = usePortfolio();
  const { profile, hero, about, skills, projects, contactSection, footer, socialLinks } = data;
  const user = (profile.shortName || "me").toLowerCase().replace(/\s+/g, "");
  const typed = useTyped(`${profile.name} — ${profile.role}`);
  const timeline = useTimeline();
  const automation = useAutomation();
  const { groups } = useSkillGroups();
  const scan = template.options?.scanlines;

  return (
    <div
      className={`text-[15px] leading-relaxed ${scan ? "t-scanlines" : ""}`}
      style={{ fontFamily: "var(--f-body)" }}
    >
      <div className="t-bg" aria-hidden="true" />
      <div className="mx-auto max-w-5xl px-3 py-6 sm:px-6 sm:py-10">
        <div className="t-card shadow-2xl">
          {/* Window chrome */}
          <div
            className="sticky top-0 z-20 flex items-center gap-3 border-b px-4 py-3"
            style={{
              borderColor: "var(--c-border)",
              background: "var(--c-surface)",
              borderRadius: "var(--radius) var(--radius) 0 0",
            }}
          >
            <span className="flex gap-2" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </span>
            <nav aria-label="Sections" className="ml-2 flex flex-1 gap-1 overflow-x-auto text-sm">
              {navLinks.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={scrollToHash}
                  className="t-muted whitespace-nowrap rounded px-2 py-0.5 hover:text-[color:var(--c-primary)]"
                >
                  ./{label.toLowerCase()}
                </a>
              ))}
            </nav>
          </div>

          <div
            className="px-4 pb-10 pt-6 sm:px-8"
            style={{ background: "var(--c-bg)", borderRadius: "0 0 var(--radius) var(--radius)" }}
          >
            <section id="home" className="scroll-mt-20 pb-4">
              <pre
                className="t-primary t-glow-text hidden overflow-hidden text-[10px] leading-[1.15] sm:block"
                aria-hidden="true"
              >
                {`  ____            _    __       _ _
 |  _ \\ ___  _ __| |_ / _| ___ | (_) ___
 | |_) / _ \\| '__| __| |_ / _ \\| | |/ _ \\
 |  __/ (_) | |  | |_|  _| (_) | | | (_) |
 |_|   \\___/|_|   \\__|_|  \\___/|_|_|\\___/`}
              </pre>
              <Prompt cmd="whoami" user={user} />
              <h1
                className="t-glow-text mt-3 text-2xl font-bold sm:text-4xl"
                style={{ fontFamily: "var(--f-body)" }}
              >
                <span className="t-caret">{typed}</span>
              </h1>
              <p className="t-muted mt-4 max-w-3xl">
                <span className="t-primary"># </span>
                {fill(hero.intro)}
              </p>
              <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {socialLinks.map((s) => (
                  <a key={s.id || s.label} href={s.href} {...ext} className="t-primary hover:underline">
                    [{s.label.toLowerCase()}]
                  </a>
                ))}
                {profile.resumeUrl && (
                  <a
                    href={profile.resumeUrl}
                    {...ext}
                    className="hover:underline"
                    style={{ color: "var(--c-accent)" }}
                  >
                    [{(data.nav.resume || "resume").toLowerCase()}.pdf]
                  </a>
                )}
              </p>
            </section>

            {show("about") && (
              <Cmd id="about" cmd="cat about.md" user={user}>
                <p className="t-h font-bold" style={{ fontFamily: "var(--f-body)" }}>
                  ## {about.lead}
                </p>
                <p className="t-muted mt-2 max-w-3xl">
                  <Rich text={about.body} highlight={about.highlight} />
                </p>
              </Cmd>
            )}

            {show("experience") && (
              <Cmd id="experience" cmd="cat experience.log" user={user}>
                <ul className="flex flex-col gap-4">
                  {timeline.map((item, i) => (
                    <li key={item.id || i}>
                      <p>
                        <span style={{ color: "var(--c-accent)" }}>[{item.period}]</span>{" "}
                        <span className="font-bold">{item.role}</span> <span className="t-muted">@</span>{" "}
                        <span className="t-primary">{item.company}</span>
                      </p>
                      {item.description && <p className="t-muted pl-4">&gt; {item.description}</p>}
                      {item.highlights?.map((h, j) => (
                        <p key={j} className="t-muted pl-4">
                          - {h}
                        </p>
                      ))}
                    </li>
                  ))}
                </ul>
              </Cmd>
            )}

            {show("skills") && (
              <Cmd id="skills" cmd="ls ./skills" user={user}>
                <ul className="grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3 lg:grid-cols-4">
                  {skills.map((s) => (
                    <li key={s.id || s.label}>
                      <span className="t-primary">▸</span> {s.label.toLowerCase().replace(/\s+/g, "-")}
                    </li>
                  ))}
                </ul>
                {groups.length > 0 && (
                  <dl className="mt-5 flex flex-col gap-1">
                    {groups.map((g, i) => (
                      <div key={g.id || i} className="sm:grid sm:grid-cols-[220px_1fr] sm:gap-4">
                        <dt style={{ color: "var(--c-accent)" }}>{g.label}:</dt>
                        <dd className="t-muted">{g.items.join(", ")}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </Cmd>
            )}

            {show("automation") && (
              <Cmd id="automation" cmd="./run-automation.sh --verbose" user={user}>
                <p className="font-bold"># {automation.subtitle}</p>
                <ul className="mt-3 flex flex-col gap-3">
                  {automation.items.map((item, i) => (
                    <li key={item.id || i}>
                      <p>
                        <span className="t-primary">▸</span> <span className="font-bold">{item.title}</span>
                        {item.tags?.length > 0 && (
                          <span style={{ color: "var(--c-accent)" }}> [{item.tags.join(", ")}]</span>
                        )}
                      </p>
                      <p className="t-muted pl-4">{item.description}</p>
                    </li>
                  ))}
                </ul>
                {automation.process.length > 0 && (
                  <>
                    <p className="mt-5 font-bold"># {automation.processTitle}</p>
                    <ol className="mt-2">
                      {automation.process.map((step, i) => (
                        <li key={step.id || i}>
                          <span style={{ color: "var(--c-accent)" }}>
                            [{i + 1}/{automation.process.length}]
                          </span>{" "}
                          <span className="t-primary">{step.title}</span>{" "}
                          <span className="t-muted">{step.text}</span>
                        </li>
                      ))}
                    </ol>
                  </>
                )}
              </Cmd>
            )}

            {show("work") && (
              <Cmd id="work" cmd="ls -la ./projects" user={user}>
                <ul className="flex flex-col gap-3">
                  {projects.map((p) => (
                    <li key={p.id} className="grid gap-1 sm:grid-cols-[minmax(0,260px)_1fr] sm:gap-4">
                      <a
                        href={p.live || p.github || undefined}
                        {...ext}
                        className="t-primary font-bold hover:underline"
                      >
                        drwxr-xr-x {p.id}/
                      </a>
                      <span className="t-muted">
                        {p.description || p.name}
                        {p.tags?.length ? (
                          <span style={{ color: "var(--c-accent)" }}> [{p.tags.join(", ")}]</span>
                        ) : null}
                        {p.github && (
                          <a href={p.github} {...ext} className="ml-2 underline">
                            src
                          </a>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </Cmd>
            )}

            {show("contact") && (
              <Cmd id="contact" cmd="./send-message.sh" user={user}>
                <p className="t-muted mb-4">
                  {contactSection.title} {contactSection.subtitle}
                </p>
                <div className="max-w-xl">
                  <ContactForm />
                </div>
              </Cmd>
            )}

            <div className="pt-6">
              <Prompt cmd="" user={user} />
              <p className="t-muted mt-6 text-xs">
                © <Year /> {footer.text}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terminal;
