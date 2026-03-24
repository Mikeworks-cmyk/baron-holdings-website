"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

interface SlideShowProperty {
  id: string
  imageUrl: string
  title: string
  category: string
}

const SLIDESHOW_PROPERTIES: SlideShowProperty[] = [
  {
    id: "1",
    imageUrl: "/images/hero-bg.jpg",
    title: "Acacia Apartments",
    category: "Residential",
  },
  {
    id: "2",
    imageUrl: "/images/annex-interior.jpg",
    title: "Modern Living Spaces",
    category: "Residential",
  },
  {
    id: "3",
    imageUrl: "/images/property-estate.jpg",
    title: "Premium Estate Living",
    category: "Residential",
  },
  {
    id: "4",
    imageUrl: "/images/property-commercial.jpeg",
    title: "Contemporary Architecture",
    category: "Commercial/Residential",
  },
  {
    id: "5",
    imageUrl: "/images/property-business.jpg",
    title: "Business Park Complex",
    category: "Commercial/Residential",
  },
]

export function PropertySlideshow() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const goToPrev = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDESHOW_PROPERTIES.length) % SLIDESHOW_PROPERTIES.length)
  }

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDESHOW_PROPERTIES.length)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDESHOW_PROPERTIES.length)
    }, 4500)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="text-3xl font-bold text-foreground text-center text-balance">
          Featured Properties
        </h2>
        <p className="mt-2 text-center text-muted-foreground max-w-xl mx-auto">
          Explore our curated collection of premium properties across Kenya
        </p>

        <div className="mt-10 w-full h-[28rem] relative bg-baron-900 overflow-hidden rounded-lg shadow-lg">
          <div className="relative w-full h-full">
            {SLIDESHOW_PROPERTIES.map((property, index) => (
              <div
                key={property.id}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  index === currentSlide ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={property.imageUrl}
                  alt={property.title}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-foreground/30" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground via-foreground/50 to-transparent p-6">
                  <h3 className="text-2xl font-bold text-baron-50">{property.title}</h3>
                  <p className="text-baron-200 text-sm mt-1">{property.category}</p>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={goToPrev}
            aria-label="Previous slide"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 grid h-10 w-10 place-items-center rounded-full bg-baron-50/20 text-baron-50 backdrop-blur transition-colors hover:bg-baron-50/30 focus:outline-none focus:ring-2 focus:ring-baron-200"
          >
            <span className="text-2xl leading-none">‹</span>
          </button>
          <button
            type="button"
            onClick={goToNext}
            aria-label="Next slide"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 grid h-10 w-10 place-items-center rounded-full bg-baron-50/20 text-baron-50 backdrop-blur transition-colors hover:bg-baron-50/30 focus:outline-none focus:ring-2 focus:ring-baron-200"
          >
            <span className="text-2xl leading-none">›</span>
          </button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {SLIDESHOW_PROPERTIES.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? "bg-baron-400 w-8"
                    : "bg-baron-50/50 w-2.5 hover:bg-baron-50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === currentSlide ? "true" : undefined}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
