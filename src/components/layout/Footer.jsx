import React from "react";
import { usePortfolio } from "../../data/PortfolioContext";
import Icon from "../ui/Icon";

const Footer = () => {
  const { data } = usePortfolio();
  const { footer, socialLinks } = data;
  return (
    <footer className="section-bg border-t border-white/5 py-8 text-center text-sm text-slate-500">
      <ul className="mb-4 flex justify-center gap-6">
        {socialLinks.map(({ id, label, icon, href }) => (
          <li key={id || label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-slate-400 transition-colors hover:text-brand-400"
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
};

export default Footer;
