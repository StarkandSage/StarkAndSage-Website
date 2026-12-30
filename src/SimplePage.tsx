import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";

const Brand = () => (
  <a className="brand" href="/" aria-label="Stark and Sage home">
    <span className="brand-name">STARK <i>&amp;</i> SAGE<small>SOLUTIONS</small></span>
  </a>
);

/** Header and footer for pages that only hold text. */
function SimplePage({ children }: { children: ReactNode }) {
  return (
    <div className="simple-page">
      <header className="header">
        <Brand />
        <a className="text-link" href="/"><ArrowLeft size={14} aria-hidden="true" /> Back to home</a>
      </header>
      <main className="simple-main">{children}</main>
      <footer className="footer">
        <Brand />
        <nav className="footer-links" aria-label="Footer navigation">
          <a href="/">Home</a>
          <a href="/socialsell-ai/">SocialSell AI</a>
          <a href="/privacy/">Privacy</a>
          <a href="/#contact">Contact Us</a>
        </nav>
      </footer>
    </div>
  );
}

export default SimplePage;
