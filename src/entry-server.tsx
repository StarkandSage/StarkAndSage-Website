import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";

/** Used by scripts/prerender.mjs at build time. */
export function render(pathname: string) {
  return renderToString(<StrictMode><App pathname={pathname} /></StrictMode>);
}
