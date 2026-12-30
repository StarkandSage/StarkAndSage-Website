import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

const configuredFormId = import.meta.env.VITE_FORMSPREE_FORM_ID?.trim() ?? "";
const FORM_ID = /^(your_form_id|\[.+\])$/i.test(configuredFormId) ? "" : configuredFormId;
const FORM_URL = `https://formspree.io/f/${FORM_ID}`;

type Status = "idle" | "sending" | "sent" | "error";

type Props = { service: string; onServiceChange: (service: string) => void };

function ContactForm({ service, onServiceChange }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const thanksRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("service");
    if (requested) onServiceChange(requested);
  }, [onServiceChange]);

  useEffect(() => {
    if (status === "sent") thanksRef.current?.focus();
  }, [status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const data = new FormData(event.currentTarget);
    setStatus("sending");
    try {
      const response = await fetch(FORM_URL, { method: "POST", body: data, headers: { Accept: "application/json" } });
      setStatus(response.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="form-wrap">
        <div className="success-state" role="status">
          <span className="success-icon"><Check size={20} aria-hidden="true" /></span>
          <h3 ref={thanksRef} tabIndex={-1}>Thank you. We’ve got your enquiry.</h3>
          <p>We’ll read it and reply to the email address you gave us as soon as we can.</p>
          <button className="text-link" type="button" onClick={() => { onServiceChange(""); setStatus("idle"); }}>
            Send another enquiry <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="form-wrap">
      {/* action and method keep the form working if JavaScript fails to load */}
      <form className="contact-form" action={FORM_ID ? FORM_URL : "#contact"} method="POST" onSubmit={handleSubmit}>
        <div className="form-heading">
          <span>LET’S BUILD SOMETHING INTELLIGENT TOGETHER</span>
          <span>✳</span>
        </div>
        <label>
          Full name
          <input name="name" autoComplete="name" placeholder="How should we address you?" required />
        </label>
        <label>
          Business name
          <input name="business_name" autoComplete="organization" placeholder="Your business name" />
        </label>
        <label>
          Email address
          <input type="email" name="email" autoComplete="email" placeholder="you@company.com" required />
        </label>
        <label>
          Phone number (optional)
          <input type="tel" name="phone" autoComplete="tel" placeholder="+91" />
        </label>
        <label>
          Service required
          <select name="interest" value={service} onChange={(event) => onServiceChange(event.target.value)} required>
            <option value="" disabled>Select a service</option>
            <option>Website Development</option>
            <option>Content Creation</option>
            <option>AI Process Automation</option>
            <option>AI Data Cataloguing</option>
            <option>SocialSell AI</option>
            <option>Other / Not Sure Yet</option>
          </select>
        </label>
        <label>
          Briefly describe your business challenge
          <textarea name="message" rows={3} placeholder="Tell us what you’re working on…" required />
        </label>
        {/* Spam trap: people never see this field, bots fill it in */}
        <input className="form-trap" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <button className="button button-sage" type="submit" disabled={!FORM_ID || status === "sending"}>
          {status === "sending" ? "Sending…" : "Submit Enquiry"} <ArrowRight size={16} aria-hidden="true" />
        </button>
        {status === "error" && (
          <p className="form-error" role="alert">
            Sorry, your enquiry didn’t send. Please try again, or email <a href="mailto:info@starkandsage.com">info@starkandsage.com</a>.
          </p>
        )}
        <p className="form-note">
          We’ll use your details only to respond to your enquiry. See our <a href="/privacy/">privacy policy</a>.
        </p>
      </form>
      {!FORM_ID && <a className="text-link form-email-link" href="mailto:info@starkandsage.com">Email Stark &amp; Sage <ArrowUpRight size={14} aria-hidden="true" /></a>}
    </div>
  );
}

export default ContactForm;
