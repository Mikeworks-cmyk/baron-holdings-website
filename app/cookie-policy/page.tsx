import type { Metadata } from "next"
import { LegalPageLayout } from "@/components/legal-page-layout"

export const metadata: Metadata = {
  title: "Cookie Policy - Baron Holdings (K) Ltd",
  description: "Learn about how Baron Holdings (K) Ltd uses cookies on our website.",
}

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout title="Cookie Policy" lastUpdated="January 2026">
      <h2>1. What Are Cookies</h2>
      <p>
        Cookies are small text files stored on your device when you visit our
        website. They help us provide you with a better experience by
        remembering your preferences and understanding how you use our site.
      </p>

      <h2>2. Types of Cookies We Use</h2>
      <p>We use the following types of cookies:</p>
      <ul>
        <li>
          <strong>Essential Cookies:</strong> Required for the basic
          functionality of our website, such as navigation and access to secure
          areas.
        </li>
        <li>
          <strong>Analytics Cookies:</strong> Help us understand how visitors
          interact with our website by collecting anonymous usage data.
        </li>
        <li>
          <strong>Functional Cookies:</strong> Allow our website to remember
          your choices and provide enhanced, personalized features.
        </li>
      </ul>

      <h2>3. How We Use Cookies</h2>
      <p>We use cookies to:</p>
      <ul>
        <li>Ensure our website functions correctly</li>
        <li>Analyze website traffic and usage patterns</li>
        <li>Remember your preferences and settings</li>
        <li>Improve website performance and user experience</li>
      </ul>

      <h2>4. Managing Cookies</h2>
      <p>
        You can control and manage cookies through your browser settings. Most
        browsers allow you to refuse cookies, delete existing cookies, or set
        preferences for certain websites. Please note that disabling cookies
        may affect the functionality of our website.
      </p>

      <h2>5. Third-Party Cookies</h2>
      <p>
        Some cookies may be set by third-party services that appear on our
        pages, such as analytics providers. We do not control these cookies and
        recommend reviewing the respective privacy policies.
      </p>

      <h2>6. Updates to This Policy</h2>
      <p>
        We may update this Cookie Policy from time to time. Any changes will be
        posted on this page with an updated revision date.
      </p>

      <h2>7. Contact Us</h2>
      <p>
        If you have questions about our use of cookies, please contact us at
        baronholdingslimited@gmail.com or call us at 07202525692.
      </p>
    </LegalPageLayout>
  )
}
