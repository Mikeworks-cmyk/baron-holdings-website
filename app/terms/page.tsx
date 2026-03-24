import type { Metadata } from "next"
import { LegalPageLayout } from "@/components/legal-page-layout"

export const metadata: Metadata = {
  title: "Terms of Service - Baron Holdings (K) Ltd",
  description: "Review the terms and conditions for using Baron Holdings (K) Ltd services and website.",
}

export default function TermsPage() {
  return (
    <LegalPageLayout title="Terms of Service" lastUpdated="January 2026">
      <h2>1. Acceptance of Terms</h2>
      <p>
        By accessing and using the Baron Holdings (K) Ltd website and services,
        you accept and agree to be bound by these Terms of Service. If you do
        not agree to these terms, please do not use our website or services.
      </p>

      <h2>2. Services</h2>
      <p>
        Baron Holdings (K) Ltd provides real estate development and property
        management services including, but not limited to, property sales,
        property management, tenant screening, and maintenance coordination.
      </p>

      <h2>3. Property Listings</h2>
      <p>
        All property listings on our website are subject to availability.
        Baron Holdings (K) Ltd reserves the right to modify, update, or remove
        listings at any time without prior notice. Images and descriptions are
        provided for illustrative purposes and may not represent exact current
        conditions.
      </p>

      <h2>4. Property Rental Terms</h2>
      <p>
        Property rental agreements are governed by separate lease contracts.
        Tenants are expected to comply with all terms specified in their
        individual lease agreements, including timely rent payments, property
        maintenance responsibilities, and community guidelines.
      </p>

      <h2>5. User Responsibilities</h2>
      <p>When using our website and services, you agree to:</p>
      <ul>
        <li>Provide accurate and truthful information</li>
        <li>Use our services for lawful purposes only</li>
        <li>Not interfere with or disrupt the website</li>
        <li>Not attempt unauthorized access to any part of the website</li>
        <li>Respect intellectual property rights</li>
      </ul>

      <h2>6. Limitation of Liability</h2>
      <p>
        Baron Holdings (K) Ltd shall not be liable for any indirect,
        incidental, special, consequential, or punitive damages arising from
        your use of our website or services. Our liability is limited to the
        maximum extent permitted by Kenyan law.
      </p>

      <h2>7. Intellectual Property</h2>
      <p>
        All content on this website, including text, images, logos, and design
        elements, is the property of Baron Holdings (K) Ltd and is protected
        by applicable intellectual property laws. Unauthorized reproduction or
        distribution is prohibited.
      </p>

      <h2>8. Governing Law</h2>
      <p>
        These Terms of Service are governed by and construed in accordance with
        the laws of the Republic of Kenya. Any disputes shall be subject to
        the exclusive jurisdiction of the Kenyan courts.
      </p>

      <h2>9. Modifications</h2>
      <p>
        Baron Holdings (K) Ltd reserves the right to modify these terms at any
        time. Changes will be effective immediately upon posting on our
        website. Your continued use constitutes acceptance of modified terms.
      </p>

      <h2>10. Contact Us</h2>
      <p>
        For any questions regarding these Terms of Service, please contact us
        at baronholdingslimited@gmail.com or call us at 07202525692.
      </p>
    </LegalPageLayout>
  )
}
