import type { Metadata } from "next"
import { LegalPageLayout } from "@/components/legal-page-layout"

export const metadata: Metadata = {
  title: "Privacy Policy - Baron Holdings (K) Ltd",
  description: "Learn about how Baron Holdings (K) Ltd collects, uses, and protects your personal information.",
}

export default function PrivacyPage() {
  return (
    <LegalPageLayout title="Privacy Policy" lastUpdated="January 2026">
      <h2>1. Information We Collect</h2>
      <p>
        Baron Holdings (K) Ltd collects information you provide directly to us,
        including your name, email address, phone number, and any other
        information you choose to share when using our contact forms or
        requesting property information.
      </p>

      <h2>2. How We Use Your Information</h2>
      <p>We use the information we collect to:</p>
      <ul>
        <li>Respond to your inquiries and requests</li>
        <li>Provide property management and real estate services</li>
        <li>Send updates about properties that match your interests</li>
        <li>Improve our website and services</li>
        <li>Comply with legal obligations</li>
      </ul>

      <h2>3. Information Sharing</h2>
      <p>
        We do not sell, trade, or otherwise share your personal information with
        third parties except as necessary to provide our services, comply with
        law, or protect our rights.
      </p>

      <h2>4. Data Security</h2>
      <p>
        We implement appropriate technical and organizational measures to
        protect your personal information against unauthorized access,
        alteration, disclosure, or destruction.
      </p>

      <h2>5. Cookies</h2>
      <p>
        Our website uses cookies and similar technologies to enhance your
        browsing experience. Please see our Cookie Policy for more information.
      </p>

      <h2>6. Your Rights</h2>
      <p>You have the right to:</p>
      <ul>
        <li>Access the personal information we hold about you</li>
        <li>Request correction of inaccurate data</li>
        <li>Request deletion of your personal information</li>
        <li>Object to the processing of your data</li>
        <li>Withdraw consent at any time</li>
      </ul>

      <h2>7. Data Retention</h2>
      <p>
        We retain your personal information only for as long as necessary to
        fulfill the purposes for which it was collected, or as required by law.
      </p>

      <h2>8. Third-Party Links</h2>
      <p>
        Our website may contain links to third-party sites. We are not
        responsible for the privacy practices of these external websites.
      </p>

      <h2>9. Contact Us</h2>
      <p>
        If you have any questions about this Privacy Policy, please contact us
        at baronholdingslimited@gmail.com or call us at 07202525692.
      </p>
    </LegalPageLayout>
  )
}
