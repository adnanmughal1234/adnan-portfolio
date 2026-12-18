import React, { useLayoutEffect, useRef, useState } from "react";
import { usePortfolio } from "../../data/PortfolioContext";
import Icon from "../ui/Icon";

/**
 * Desktop nav links (icon + label) with a glowing gradient pill that slides to the active section.
 * The pill moves with transform only, so it animates smoothly.
 */
const DesktopLinks = ({ active }) => {
  const { navLinks } = usePortfolio();
  const listRef = useRef(null);
  const [indicator, setIndicator] = useState(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;

    const measure = () => {
      const link = list.querySelector(`[data-id="${active}"]`);
      if (link) setIndicator({ x: link.offsetLeft, width: link.offsetWidth });
    };
    measure();

    // Re-measure when the font loads or the window resizes (link widths change).
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [active]);

  return (
    <ul ref={listRef} className="relative hidden items-center gap-1 md:flex">
      <span
        aria-hidden="true"
        className="nav-indicator"
        style={
          indicator
            ? { width: indicator.width, transform: `translateX(${indicator.x}px)`, opacity: 1 }
            : { opacity: 0 }
        }
      />
      {navLinks.map(({ id, label }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            data-id={id}
            aria-current={active === id ? "page" : undefined}
            className={`nav-link ${active === id ? "is-active" : ""}`}
          >
            <Icon name={id} size={17} className="nav-link-icon" />
            <span>{label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
};

export default DesktopLinks;
