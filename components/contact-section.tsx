"use client"

import { useState, type FormEvent } from "react"
import { Phone, Mail, MapPin } from "lucide-react"

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "07202525692",
    href: "tel:+25407202525692",
  },
  {
    icon: Mail,
    label: "Email",
    value: "baronholdingslimited@gmail.com",
    href: "mailto:baronholdingslimited@gmail.com",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "JQ33+RMR, Ongata Rongai, Kenya",
    href: "https://maps.google.com/?q=JQ33+RMR,+Ongata+Rongai,+Kenya",
  },
]

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)
    const firstName = String(formData.get("firstName") ?? "")
    const lastName = String(formData.get("lastName") ?? "")
    const email = String(formData.get("email") ?? "")
    const phone = String(formData.get("phone") ?? "")
    const message = String(formData.get("message") ?? "")

    const subject = encodeURIComponent("Website enquiry — Baron Holdings")
    const body = encodeURIComponent(
      [
        `Name: ${[firstName, lastName].filter(Boolean).join(" ")}`,
        `Email: ${email}`,
        phone ? `Phone: ${phone}` : undefined,
        "",
        message,
      ]
        .filter((line): line is string => Boolean(line))
        .join("\n"),
    )

    // Opens the user's default mail app (or Gmail if configured as handler).
    window.location.href = `mailto:baronholdingslimited@gmail.com?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-20 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="text-3xl font-bold text-foreground text-center text-balance">
          Get In Touch
        </h2>
        <p className="mt-2 text-center text-muted-foreground max-w-xl mx-auto">
          Have questions about our properties or services? Reach out to us today.
        </p>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div className="flex flex-col gap-6">
            <h3 className="text-xl font-semibold text-foreground">
              Contact Information
            </h3>
            <div className="flex flex-col gap-5">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.icon === MapPin ? "_blank" : undefined}
                  rel={item.icon === MapPin ? "noopener noreferrer" : undefined}
                  className="flex items-start gap-4 group"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.label}</p>
                    <p className="text-sm text-muted-foreground">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-4 rounded-lg overflow-hidden border border-border shadow-sm h-52">
              <iframe
                title="Baron Holdings Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.7456781234!2d36.7!3d-1.3956!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sJQ33%2BRMR%2C+Ongata+Rongai%2C+Kenya!5e0!3m2!1sen!2ske!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-lg bg-card border border-border p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-card-foreground">
              Send Us a Message
            </h3>

            {submitted ? (
              <div className="mt-6 rounded-md bg-baron-50 border border-baron-200 p-6 text-center">
                <p className="text-lg font-semibold text-baron-800">Thank you!</p>
                <p className="mt-1 text-sm text-baron-600">
                  Your message has been received. We will get back to you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 inline-flex items-center justify-center rounded-md bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:bg-baron-600 transition-colors"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="firstName" className="text-sm font-medium text-card-foreground">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      className="rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="John"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="lastName" className="text-sm font-medium text-card-foreground">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      className="rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-sm font-medium text-card-foreground">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="john@example.com"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="phone" className="text-sm font-medium text-card-foreground">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="+254 700 000 000"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-sm font-medium text-card-foreground">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className="rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                    placeholder="Tell us about your property needs..."
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex items-center justify-center rounded-md bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground shadow hover:bg-baron-600 transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
