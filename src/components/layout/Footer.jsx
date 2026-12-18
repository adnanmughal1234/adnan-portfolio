import React from "react";
import { footer, socialLinks } from "../../config";
import Icon from "../ui/Icon";

const Footer = () => (
  <footer className="section-bg border-t border-white/5 py-8 text-center text-sm text-slate-500">
    <ul className="mb-4 flex justify-center gap-6">
      {socialLinks.map(({ label, icon, href }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="text-slate-400 transition-colors hover:text-cyan-400"
          >
            <Icon name={icon} size={22} />
          </a>
        </li>
      ))}
    </ul>
    <p>
      © {new Date().getFullYear()} · {footer.text}
    </p>
  </footer>
);

export default Footer;
