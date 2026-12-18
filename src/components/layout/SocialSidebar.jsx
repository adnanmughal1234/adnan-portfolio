import React from "react";
import { socialLinks } from "../../config";
import Icon from "../ui/Icon";

/** Fixed social tabs on extra-large screens (≥1280px, where they clear the content) that slide out on hover/focus. */
const SocialSidebar = () => (
  <aside className="fixed left-0 top-1/3 z-40 hidden xl:block" aria-label="Social links">
    <ul className="flex flex-col">
      {socialLinks.map(({ label, icon, href, color }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="social-tab"
            style={{ backgroundColor: color }}
          >
            <span>{label}</span>
            <Icon name={icon} size={26} />
          </a>
        </li>
      ))}
    </ul>
  </aside>
);

export default SocialSidebar;
