import React, { useEffect, useState } from "react";
import portfolio from "./data/portfolio.json";
import { PortfolioProvider } from "./data/PortfolioContext";
import TemplateRenderer from "./templates/TemplateRenderer";
import TemplateSwitcher from "./templates/TemplateSwitcher";
import { setFavicon } from "./favicon";

/** Public site: renders src/data/portfolio.json with the template chosen in the admin panel. */
function App() {
  // Keep the tab title / description in sync with the data.
  useEffect(() => {
    document.title = portfolio.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", portfolio.meta.description);
    // Custom tab icon chosen in the admin panel (otherwise the "MA" icon from public/).
    if (portfolio.meta.favicon) setFavicon(portfolio.meta.favicon, { appleTouch: portfolio.meta.favicon });
  }, []);

  // `?template=<id>` previews another template without changing the saved one.
  // Visitors can also try the owner's favourite templates with the "Switch theme" button (not saved).
  const [templateId, setTemplateId] = useState(
    () => new URLSearchParams(window.location.search).get("template") || undefined,
  );

  return (
    <PortfolioProvider data={portfolio}>
      <TemplateRenderer templateId={templateId} />
      <TemplateSwitcher
        theme={portfolio.theme}
        current={templateId || portfolio.theme.template}
        onChange={setTemplateId}
      />
    </PortfolioProvider>
  );
}

export default App;
