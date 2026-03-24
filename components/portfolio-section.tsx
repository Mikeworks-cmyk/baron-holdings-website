"use client"

import { useState } from "react"
import Image from "next/image"
import { projects } from "@/lib/projects"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

type FilterCategory = "all" | "residential" | "commercial"

export function PortfolioSection() {
  const [activeTab, setActiveTab] = useState<FilterCategory>("all")
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)

  const filteredProjects =
    activeTab === "all"
      ? projects
      : projects.filter((p) => p.category === activeTab)

  const selectedProject = selectedProjectId
    ? projects.find((p) => p.id === selectedProjectId) ?? null
    : null

  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="text-3xl font-bold text-foreground text-center text-balance">
          Our Portfolio
        </h2>
        <p className="mt-2 text-center text-muted-foreground max-w-xl mx-auto">
          Browse our diverse range of residential and commercial properties
        </p>

        {/* Tabs */}
        <div className="mt-10 flex items-center justify-center gap-2">
          {(["all", "residential", "commercial"] as FilterCategory[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-md px-5 py-2 text-sm font-medium capitalize transition-colors ${
                activeTab === tab
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProjectId(project.id)}
              className="group overflow-hidden rounded-lg border border-border bg-card shadow-sm hover:shadow-md transition-shadow"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault()
                  setSelectedProjectId(project.id)
                }
              }}
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={project.imageUrl}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {project.available !== undefined && (
                  <span
                    className={`absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-semibold ${
                      project.available
                        ? "bg-baron-500 text-baron-50"
                        : "bg-foreground/70 text-baron-50"
                    }`}
                  >
                    {project.available ? "Available" : "Sold"}
                  </span>
                )}
              </div>
              <div className="p-5">
                <span className="text-xs font-medium uppercase tracking-wider text-primary">
                  {project.category}
                </span>
                <h3 className="mt-1 text-lg font-semibold text-card-foreground">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                  {project.description}
                </p>
                <div className="mt-4 space-y-1">
                  {project.units.map((unit) => (
                    <div
                      key={`${project.id}-${unit.type}-${unit.price}`}
                      className="flex items-center justify-between gap-3 text-sm"
                    >
                      <span className="font-medium text-card-foreground">{unit.type}</span>
                      <span className="text-muted-foreground">{unit.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Facebook Listings Button */}
        <div className="mt-10 flex justify-center">
          <a
            href="https://www.facebook.com/BARON-Holdings-K-LTD"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            View More Listings on Facebook
          </a>
        </div>
      </div>

      <Dialog
        open={selectedProjectId !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProjectId(null)
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedProject?.title ?? "Property Details"}</DialogTitle>
            <DialogDescription>
              Bedroom types and pricing
            </DialogDescription>
          </DialogHeader>

          {selectedProject && (
            <div className="mt-2 space-y-4">
              <div className="grid gap-2">
                {selectedProject.units.map((unit) => (
                  <div
                    key={`${unit.type}-${unit.price}`}
                    className="flex items-center justify-between rounded-md border border-border bg-card px-4 py-3"
                  >
                    <span className="text-sm font-medium text-card-foreground">{unit.type}</span>
                    <span className="text-sm text-muted-foreground">{unit.price}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <a
                  href="https://www.facebook.com/BARON-Holdings-K-LTD"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  View Latest Units on Facebook
                </a>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
