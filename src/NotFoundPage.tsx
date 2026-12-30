import { ArrowRight } from "lucide-react";
import SimplePage from "./SimplePage";

function NotFoundPage() {
  return (
    <SimplePage>
      <span className="section-label">ERROR 404</span>
      <h1>We can’t find <em>that page.</em></h1>
      <p>The link may be out of date, or the address may have a typo. One of these should get you back on track.</p>
      <div className="simple-actions">
        <a className="button button-dark" href="/">Go to the home page <ArrowRight size={16} aria-hidden="true" /></a>
        <a className="text-link" href="/socialsell-ai/">See SocialSell AI</a>
        <a className="text-link" href="/#contact">Contact us</a>
      </div>
    </SimplePage>
  );
}

export default NotFoundPage;
