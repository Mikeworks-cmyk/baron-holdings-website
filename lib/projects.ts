export interface Project {
  id: string
  title: string
  description: string
  category: "residential" | "commercial"
  imageUrl: string
  units: Array<{
    type: string
    price: string
  }>
  featured?: boolean
  available?: boolean
}

export const projects: Project[] = [
  {
    id: "1",
    title: "Acacia Apartments - Ongata Rongai Residential",
    description:
      "6-floor apartment building featuring spacious units with private balconies, secure design, and modern amenities. Prime location in Ongata Rongai.",
    category: "residential",
    imageUrl: "/images/hero-bg.jpg",
    units: [
      { type: "Bedsitter", price: "KES 10,000 per month (rent)" },
      { type: "1 Bedroom", price: "KES 13,000 & 16,000 per month (rent)" },
      { type: "2 Bedroom", price: "KES 20,000, 22,000 & 23,000 per month (rent)" }
    ],
    featured: true,
    available: true,
  },
  {
    id: "2",
    title: "Student and Business Hub",
    description: "Modern office building with glass facades and professional workspace. Strategic location for business operations and corporate functions.",
    category: "commercial",
    imageUrl: "/images/annex-interior.jpg",
    units: [
      { type: "Shops", price: "KES 15,000 & 18,000 per month (rent)" },
      { type: "Bedsitter", price: "KES 8,000, 9,000 & 10,000 per month (rent)" },
      { type: "1 Bedroom", price: "KES 12,000 & 14,000 per month (rent)" },
      { type: "2 Bedroom", price: "KES 16,000 per month (rent)" }
    ],
    available: true,
  },
  {
    id: "3",
    title: "Estate Living",
    description:
      "Residential estates with a secure, gated compound with spacious finishes, ideal for urban living.",
    category: "residential",
    imageUrl: "/images/property-estate.jpg",
    units: [
      { type: "1 Bedroom", price: "KES 13,000 per month (rent)" },
      { type: "2 Bedroom", price: "KES 16,000 & 22,000 per month (rent)" }
    ],
    available: true,
  },
  {
    id: "4",
    title: "Commercial and Residential Plaza",
    description: "Mixed-use residential and commercial plaza with modern amenities.",
    category: "commercial",
    imageUrl: "/images/property-business.jpg",
    units: [
      { type: "Bedsitter", price: "KES 8,000, 9,000 & 10,000 per month (rent)" },
      { type: "1 Bedroom", price: "KES 13,000 per month (rent)" },
      { type: "2 Bedroom", price: "KES 15,000 per month (rent)" }
    ],
    available: true,
  },
  {
    id: "5",
    title: "Residential Tower",
    description: "Contemporary apartment complex with premium finishes, modern architecture, and comprehensive resident amenities.",
    category: "residential",
    imageUrl: "/images/western-heights.jpg",
    units: [
      { type: "Pricing", price: "Not Applicable" }
    ],
    featured: true,
    available: true,
  }
]

export function getProjects(): Project[] {
  return projects
}

export function getProjectsByCategory(category: "residential" | "commercial"): Project[] {
  return projects.filter((project) => project.category === category)
}

export function getProject(id: string): Project | null {
  return projects.find((p) => p.id === id) || null
}
