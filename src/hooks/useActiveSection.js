import { useEffect, useState } from "react";
import { SECTION_ORDER } from "../data/PortfolioContext";

/**
 * Returns the id of the menu section currently in the middle of the viewport.
 * A section that has no menu link counts as part of the menu section above it.
 */
export default function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join(",");

  useEffect(() => {
    const menuIds = key.split(",");
    const sections = SECTION_ORDER.filter((id) => id !== "home" || menuIds.includes(id))
      .map((id) => document.getElementById(id))
      .filter(Boolean)
      .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    if (!sections.length || typeof IntersectionObserver === "undefined") return undefined;

    const owner = {};
    let current = menuIds[0];
    sections.forEach(({ id }) => {
      if (menuIds.includes(id)) current = id;
      owner[id] = current;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(owner[entry.target.id]);
        });
      },
      // A thin band across the middle of the screen decides the active section.
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [key]);

  return active;
}
