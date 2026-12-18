import React, { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";

// Admin panel and preview are separate chunks: visitors never download them.
const PreviewApp = lazy(() => import("./PreviewApp"));
const AdminApp = lazy(() => import("./admin/AdminApp"));

const isAdmin = window.location.pathname.replace(/\/+$/, "") === "/admin";
const isPreview = new URLSearchParams(window.location.search).has("preview");
const Root = isAdmin ? AdminApp : isPreview ? PreviewApp : App;

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Suspense fallback={null}>
      <Root />
    </Suspense>
  </React.StrictMode>,
);
