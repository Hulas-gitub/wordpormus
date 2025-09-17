"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Globe, Building, University, Factory } from "lucide-react"

const partners = {
  national: [
    { name: "Ministère de l'Agriculture", logo: "/gabon-ministry-logo.jpg", type: "Gouvernement" },
    { name: "PNAE", logo: "/pnae-gabon-logo.jpg", type: "Programme National" },
    { name: "DGPA", logo: "/dgpa-gabon-logo.jpg", type: "Direction Générale" },
    { name: "DGE", logo: "/dge-gabon-logo.jpg", type: "Direction Générale" },
    { name: "Université Omar Bongo", logo: "/university-gabon-logo.jpg", type: "Université" },
    { name: "ONG Locales", logo: "/ngo-gabon-logo.jpg", type: "Société Civile" },
  ],
  international: [
    { name: "FAO", logo: "/fao-logo.jpg", type: "Organisation UN" },
    { name: "FIDA", logo: "/placeholder.svg?height=80&width=120", type: "Fonds International" },
    { name: "PNUD", logo: "/placeholder.svg?height=80&width=120", type: "Programme UN" },
    { name: "AFD", logo: "/placeholder.svg?height=80&width=120", type: "Coopération" },
    { name: "BDEAC", logo: "/placeholder.svg?height=80&width=120", type: "Banque" },
    { name: "BHP Billiton", logo: "/placeholder.svg?height=80&width=120", type: "Entreprise" },
    { name: "Coopération Japonaise", logo: "/placeholder.svg?height=80&width=120", type: "Coopération" },
    { name: "Coopération Coréenne", logo: "/placeholder.svg?height=80&width=120", type: "Coopération" },
  ],
}

const getTypeIcon = (type: string) => {
  switch (type) {
    case "Gouvernement":
    case "Direction Générale":
    case "Programme National":
      return Building
    case "Université":
      return University
    case "Entreprise":
      return Factory
    default:
      return Globe
  }
}

const getTypeColor = (type: string) => {
  switch (type) {
    case "Gouvernement":
    case "Direction Générale":
    case "Programme National":
      return "bg-primary/10 text-primary"
    case "Université":
      return "bg-secondary/10 text-secondary"
    case "Entreprise":
      return "bg-accent/10 text-accent"
    default:
      return "bg-muted/10 text-muted-foreground"
  }
}

export function PartnersSection() {
  const [activeTab, setActiveTab] = useState<"national" | "international">("national")
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      const currentPartners = partners[activeTab]
      setCurrentIndex((prev) => (prev + 1) % currentPartners.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [activeTab])

  return (
    <section className="py-20 bg-gradient-to-br from-card to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Nos Partenaires</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Un réseau solide de partenaires nationaux et internationaux pour maximiser notre impact
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="bg-card border border-border rounded-xl p-1 inline-flex">
            <button
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeTab === "national"
                  ? "bg-primary text-white shadow-lg"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              onClick={() => setActiveTab("national")}
            >
              <Building className="w-4 h-4 mr-2 inline" />
              Partenaires Nationaux
            </button>
            <button
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeTab === "international"
                  ? "bg-primary text-white shadow-lg"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              onClick={() => setActiveTab("international")}
            >
              <Globe className="w-4 h-4 mr-2 inline" />
              Partenaires Internationaux
            </button>
          </div>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {partners[activeTab].map((partner, index) => {
            const Icon = getTypeIcon(partner.type)
            return (
              <Card
                key={index}
                className={`group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-scale-in ${
                  index === currentIndex ? "ring-2 ring-primary shadow-lg" : ""
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="relative mb-4">
                    <img
                      src={partner.logo || "/placeholder.svg"}
                      alt={partner.name}
                      className="w-full h-16 object-contain mx-auto group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>

                  <h3 className="font-semibold text-foreground mb-2 text-sm">{partner.name}</h3>

                  <Badge variant="secondary" className={`${getTypeColor(partner.type)} text-xs`}>
                    <Icon className="w-3 h-3 mr-1" />
                    {partner.type}
                  </Badge>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Partnership Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">25+</div>
            <div className="text-muted-foreground">Partenaires Actifs</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-secondary mb-2">15</div>
            <div className="text-muted-foreground">Pays Partenaires</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">100M+</div>
            <div className="text-muted-foreground">FCFA Mobilisés</div>
          </div>
        </div>
      </div>
    </section>
  )
}
