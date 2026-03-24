import { Building2, Home, Shield, Wrench } from "lucide-react"

const services = [
  {
    icon: Home,
    title: "Property Management",
    description:
      "Comprehensive property management services including tenant screening, rent collection, property maintenance, and financial reporting to maximize your investment returns.",
  },
  {
    icon: Building2,
    title: "Real Estate Sales",
    description:
      "Expert guidance in buying and selling residential and commercial properties. We leverage market insights to ensure you get the best value for your investment.",
  },
  {
    icon: Shield,
    title: "Tenant Screening",
    description:
      "Thorough background checks and credit evaluations to find reliable tenants for your properties, reducing risk and ensuring steady income.",
  },
  {
    icon: Wrench,
    title: "Maintenance Services",
    description:
      "24/7 maintenance coordination and property upkeep to keep your investment in top condition and your tenants satisfied.",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="text-3xl font-bold text-foreground text-center text-balance">
          What We Offer
        </h2>
        <p className="mt-2 text-center text-muted-foreground max-w-xl mx-auto">
          Comprehensive real estate and property management solutions tailored to your needs
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="flex flex-col items-start rounded-lg bg-card p-6 shadow-sm border border-border hover:shadow-md transition-shadow"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <service.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-card-foreground">
                {service.title}
              </h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
