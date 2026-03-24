import Link from "next/link"
import Image from "next/image"
import { ArrowLeft } from "lucide-react"

interface LegalPageLayoutProps {
  title: string
  lastUpdated: string
  children: React.ReactNode
}

export function LegalPageLayout({ title, lastUpdated, children }: LegalPageLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto flex items-center gap-4 px-4 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/baron-logo.jpg"
              alt="Baron Holdings (K) Ltd logo"
              width={36}
              height={36}
              className="rounded-md"
            />
            <span className="text-lg font-bold text-baron-800">Baron Holdings</span>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-12 lg:px-8 max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-primary hover:text-baron-700 transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <h1 className="text-3xl font-bold text-foreground text-balance">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">Last updated: {lastUpdated}</p>

        <div className="mt-8 prose prose-sm max-w-none text-foreground/90 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_h2]:mt-8 [&_h2]:mb-3 [&_p]:leading-relaxed [&_p]:text-muted-foreground [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:text-muted-foreground [&_ul]:mb-4 [&_li]:mb-1.5">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-12">
        <div className="container mx-auto px-4 py-6 lg:px-8 text-center">
          <p className="text-xs text-muted-foreground">
            {`\u00A9 ${new Date().getFullYear()} Baron Holdings (K) Ltd. All rights reserved.`}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {"Contact: "}
            <a href="mailto:baronholdingslimited@gmail.com" className="text-primary hover:underline">
              baronholdingslimited@gmail.com
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}
