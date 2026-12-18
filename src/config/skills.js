import manual from "../assets/skills/manual.webp";
import automation from "../assets/skills/automation.webp";
import android from "../assets/skills/android.webp";
import ios from "../assets/skills/ios.webp";
import java from "../assets/skills/java.webp";
import performance from "../assets/skills/performance.webp";
import api from "../assets/skills/api.webp";
import github from "../assets/skills/github.webp";
import sql from "../assets/skills/sql.webp";
import html from "../assets/skills/html.webp";
import css from "../assets/skills/css.webp";
import bootstrap from "../assets/skills/boot.webp";

/**
 * Skills section. To add a skill, drop a small .webp/.png into
 * src/assets/skills, import it above and add an entry below.
 */
export const skillsSection = {
  title: "Skills",
  subtitle: "These are the technologies I've worked with:",
};

export const skills = [
  { label: "Manual Testing", icon: manual },
  { label: "Automation Testing", icon: automation },
  { label: "Android Testing", icon: android },
  { label: "iOS Testing", icon: ios },
  { label: "Java", icon: java },
  { label: "Performance Testing", icon: performance },
  { label: "API Testing", icon: api },
  { label: "GitHub", icon: github },
  { label: "SQL", icon: sql },
  { label: "HTML", icon: html },
  { label: "CSS", icon: css },
  { label: "Bootstrap", icon: bootstrap },
];
