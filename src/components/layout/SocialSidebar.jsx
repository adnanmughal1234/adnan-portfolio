import React from "react";
import { usePortfolio } from "../../data/PortfolioContext";
import Icon from "../ui/Icon";

/**
 * Floating glass dock with social links on extra-large screens (≥1280px, where it clears the content).
 * Each icon glows in its brand color (`color` in config/navigation.js) and shows a label tooltip on hover/focus.
 */
const SocialSidebar = () => {
  const { socialLinks } = usePortfolio().data;
  return (
    <aside
      className="social-dock fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 xl:flex"
      aria-label="Social links"
    >
      <ul className="flex flex-col items-center gap-3 rounded-full border border-white/10 bg-navy-900/60 p-2 shadow-xl shadow-black/30 backdrop-blur-md">
        {socialLinks.map(({ id, label, icon, href, color }) => (
          <li key={id || label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="social-dock-link"
              style={{ "--brand": color }}
            >
              <Icon name={icon} size={20} />
              <span className="social-dock-tooltip" aria-hidden="true">
                {label}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <span
        className="mx-auto mt-4 h-20 w-px bg-gradient-to-b from-brand-400/60 to-transparent"
        aria-hidden="true"
      />
    </aside>
  );
};

export default SocialSidebar;
