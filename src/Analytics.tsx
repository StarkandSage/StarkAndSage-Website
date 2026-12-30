import { useEffect, useState } from "react";

const configuredId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim() ?? "";
const GA_ID = /^G-[A-Z0-9]+$/.test(configuredId) ? configuredId : "";
const STORAGE_KEY = "analytics-consent";

/** False until VITE_GA_MEASUREMENT_ID is set, so nothing loads and no banner shows. */
export const analyticsEnabled = GA_ID !== "";

function readConsent() {
  try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
}

function saveConsent(value: "accepted" | "declined") {
  try { localStorage.setItem(STORAGE_KEY, value); } catch { /* storage blocked: ask again next visit */ }
}

export function resetConsent() {
  try { localStorage.removeItem(STORAGE_KEY); } catch { /* nothing stored */ }
  window.location.reload();
}

function loadAnalytics() {
  if (document.getElementById("ga-script")) return;
  const w = window as unknown as { dataLayer: unknown[] };
  w.dataLayer = w.dataLayer || [];
  // Google's tag needs the arguments object itself, not an array
  function gtag(..._args: unknown[]) { w.dataLayer.push(arguments); }
  gtag("js", new Date());
  gtag("config", GA_ID);
  const script = document.createElement("script");
  script.id = "ga-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(script);
}

function Analytics() {
  const [asking, setAsking] = useState(false);

  useEffect(() => {
    if (!analyticsEnabled) return;
    const consent = readConsent();
    if (consent === "accepted") loadAnalytics();
    else if (consent === null) setAsking(true);
  }, []);

  if (!asking) return null;

  function choose(value: "accepted" | "declined") {
    saveConsent(value);
    setAsking(false);
    if (value === "accepted") loadAnalytics();
  }

  return (
    <aside className="consent" aria-label="Analytics choice">
      <p>Can we use analytics cookies to see how this website is used? <a href="/privacy/">Privacy policy</a></p>
      <div>
        <button type="button" onClick={() => choose("declined")}>Decline</button>
        <button type="button" onClick={() => choose("accepted")}>Accept</button>
      </div>
    </aside>
  );
}

export default Analytics;
