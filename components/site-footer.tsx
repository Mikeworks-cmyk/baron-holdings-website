import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, MapPin } from "lucide-react"

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
]

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Terms of Service", href: "/terms" },
]

export function SiteFooter() {
  return (
    <footer className="bg-baron-900 text-baron-100">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/images/baron-logo.jpg"
                alt="Baron Holdings (K) Ltd logo"
                width={40}
                height={40}
                className="rounded-md"
              />
              <span className="text-lg font-bold text-baron-50">
                Baron Holdings (K) Ltd
              </span>
            </Link>
            <p className="text-sm text-baron-300 leading-relaxed">
              Premier real estate development and property management company in Kenya.
              Building dreams and managing excellence since our founding.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-baron-50">
              Quick Links
            </h4>
            <ul className="mt-4 flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-baron-300 hover:text-baron-50 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-baron-50">
              Legal
            </h4>
            <ul className="mt-4 flex flex-col gap-2.5">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-baron-300 hover:text-baron-50 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-baron-50">
              Contact Us
            </h4>
            <ul className="mt-4 flex flex-col gap-3">
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 mt-0.5 text-baron-400 shrink-0" />
                <a href="tel:+25407202525692" className="text-sm text-baron-300 hover:text-baron-50 transition-colors">
                  07202525692
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 mt-0.5 text-baron-400 shrink-0" />
                <a href="mailto:baronholdingslimited@gmail.com" className="text-sm text-baron-300 hover:text-baron-50 transition-colors break-all">
                  baronholdingslimited@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-baron-400 shrink-0" />
                <span className="text-sm text-baron-300">
                  JQ33+RMR, Ongata Rongai, Kenya
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-baron-800">
        <div className="container mx-auto px-4 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-baron-400">
            {`\u00A9 ${new Date().getFullYear()} Baron Holdings (K) Ltd. All rights reserved.`}
          </p>
          <p className="text-xs text-baron-500">
            Real Estate & Property Management
          </p>
        </div>
      </div>
    </footer>
  )
}
