import React from "react";
import { navLinks, socialLinks } from "../../config";
import Icon from "../ui/Icon";

const MobileMenu = ({ open, active, onNavigate }) => (
  <div
    id="mobile-menu"
    className={`mobile-menu fixed inset-0 z-40 flex flex-col items-center justify-center bg-navy-900/[0.98] backdrop-blur-lg md:hidden ${
      open ? "is-open" : ""
    }`}
    aria-hidden={!open}
    inert={open ? undefined : ""}
  >
    <ul className="flex flex-col items-center gap-2">
      {navLinks.map(({ id, label, icon }, i) => (
        <li key={id} className="mobile-menu-item" style={{ "--i": i }}>
          <a
            href={`#${id}`}
            onClick={onNavigate}
            className={`flex items-center gap-4 px-6 py-3 text-3xl font-semibold transition-colors ${
              active === id ? "text-cyan-400" : "text-slate-200 hover:text-cyan-300"
            }`}
          >
            {icon && <Icon name={icon} size={26} className="opacity-70" />}
            {label}
          </a>
        </li>
      ))}
    </ul>

    <ul className="mobile-menu-item mt-10 flex gap-6" style={{ "--i": navLinks.length }}>
      {socialLinks.map(({ label, icon, href }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="text-slate-200 transition-colors hover:text-cyan-400"
          >
            <Icon name={icon} size={28} />
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default MobileMenu;
