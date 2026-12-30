import { analyticsEnabled, resetConsent } from "./Analytics";
import SimplePage from "./SimplePage";

const email = <a href="mailto:info@starkandsage.com">info@starkandsage.com</a>;

function PrivacyPage() {
  return (
    <SimplePage>
      <span className="section-label">PRIVACY</span>
      <h1>Privacy <em>policy</em></h1>
      <p className="simple-date">Last updated: 30 December 2026</p>
      <p>This policy explains what Stark &amp; Sage Solutions collects through starkandsage.com, why we collect it and the choices you have.</p>

      <h2>What we collect</h2>
      <p>When you send the contact form, we receive your name, email address, the service you’re interested in and your message. You can also add your business name and phone number, which are optional.</p>
      <p>The companies that host and deliver this website may record technical details, such as your IP address and browser type, to run it and keep it secure.</p>

      <h2>How we use it</h2>
      <p>We use your enquiry details to reply to you, understand what you need and discuss our services. We don’t sell your personal information.</p>

      <h2>Services we rely on</h2>
      <ul>
        <li><strong>Formspree</strong> receives contact form submissions and passes them to us.</li>
        <li><strong>Hostinger</strong> hosts this website.</li>
        <li><strong>Google Fonts</strong> supplies the typefaces. Your browser contacts Google to download them, which shares your IP address.</li>
        {analyticsEnabled && <li><strong>Google Analytics</strong> shows us how the website is used. It loads only if you accept it.</li>}
      </ul>
      <p>These companies may process information in other countries, under their own privacy policies.</p>

      <h2>Cookies and analytics</h2>
      {analyticsEnabled ? (
        <>
          <p>We use analytics cookies only if you accept them. We save your choice in your browser so we don’t ask on every visit.</p>
          <p><button className="text-link simple-button" type="button" onClick={resetConsent}>Change my analytics choice</button></p>
        </>
      ) : <p>We don’t currently use analytics or advertising cookies on this website.</p>}

      <h2>How long we keep it</h2>
      <p>We keep enquiry details for as long as we need them to respond to you, work with you or meet our legal obligations.</p>

      <h2>Your choices</h2>
      <p>You can ask us for a copy of the personal information we hold about you, or ask us to correct or delete it. Email {email} and we’ll help. Depending on where you live, you may have other rights under local law.</p>

      <h2>Contact</h2>
      <p>Questions about this policy? Email {email}.</p>
    </SimplePage>
  );
}

export default PrivacyPage;
