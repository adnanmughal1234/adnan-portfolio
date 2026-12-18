import React, { useEffect } from "react";
import portfolio from "./data/portfolio.json";
import { PortfolioProvider } from "./data/PortfolioContext";
import TemplateRenderer from "./templates/TemplateRenderer";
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
  const templateParam = new URLSearchParams(window.location.search).get("template");

  return (
    <PortfolioProvider data={portfolio}>
      <TemplateRenderer templateId={templateParam || undefined} />
    </PortfolioProvider>
  );
}

export default App;
