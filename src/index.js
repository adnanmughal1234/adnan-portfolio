import React, { lazy, Suspense, useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";

// Admin panel and preview are separate chunks: visitors never download them.
const PreviewApp = lazy(() => import("./PreviewApp"));
const AdminApp = lazy(() => import("./admin/AdminApp"));

/**
 * The admin panel lives at a secret address (ADMIN_PATH on the server). The address is not in
 * this code: for any page other than "/", the server is asked whether it is the admin address.
 */
const AdminGate = ({ path }) => {
  const [state, setState] = useState(null); // null = checking, { ok, totp } or false
  useEffect(() => {
    fetch("/api/gate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path }),
    })
      .then((r) => (r.ok ? r.json() : false))
      .then(setState)
      .catch(() => setState(false));
  }, [path]);
  if (state === null) return null;
  return state ? <AdminApp gate={path} totp={state.totp} /> : <App />;
};

const path = window.location.pathname.replace(/\/+$/, "") || "/";
const isPreview = new URLSearchParams(window.location.search).has("preview");
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Suspense fallback={null}>
      {isPreview ? <PreviewApp /> : path === "/" ? <App /> : <AdminGate path={path} />}
    </Suspense>
  </React.StrictMode>,
);
