import React, { useCallback, useEffect, useState } from "react";
import { PortfolioProvider } from "./data/PortfolioContext";
import TemplateRenderer from "./templates/TemplateRenderer";

/**
 * Live preview used inside the admin panel's iframe (/?preview=1).
 * The admin posts the unsaved draft here; images that aren't deployed yet come as data URLs.
 */
export default function PreviewApp() {
  const [state, setState] = useState(null);

  useEffect(() => {
    const onMessage = (e) => {
      if (e.origin !== window.location.origin || e.data?.type !== "portfolio:preview") return;
      setState({ data: e.data.data, assets: e.data.assets || {} });
    };
    window.addEventListener("message", onMessage);
    window.parent?.postMessage({ type: "portfolio:preview-ready" }, window.location.origin);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const resolveAsset = useCallback((src) => (state?.assets?.[src] ? state.assets[src] : src), [state]);

  if (!state) return null;
  return (
    <PortfolioProvider data={state.data} resolveAsset={resolveAsset} preview>
      <TemplateRenderer />
    </PortfolioProvider>
  );
}
