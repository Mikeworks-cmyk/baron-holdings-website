import Image from "next/image"

export function HeroSection() {
  return (
    <section id="home" className="relative w-full h-[85vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      <Image
        src="/images/hero-bg.jpg"
        alt="Baron Holdings luxury residential property"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-baron-900/60" />
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-baron-50 leading-tight text-balance">
          Building Dreams, Managing Excellence
        </h1>
        <p className="mt-4 text-lg md:text-xl text-baron-100 leading-relaxed max-w-2xl mx-auto">
          Premier real estate development and property management in Kenya.
          Your trusted partner in finding the perfect property.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#portfolio"
            className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-base font-semibold text-primary-foreground shadow-lg hover:bg-baron-600 transition-colors"
          >
            View Properties
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-md border-2 border-baron-200 px-8 py-3 text-base font-semibold text-baron-50 hover:bg-baron-50/10 transition-colors"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  )
}
