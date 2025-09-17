"use client"

import { AnimatedCounter } from "@/components/animated-counter"
import { Award, Users, Target, Globe, Leaf, Fish } from "lucide-react"

const stats = [
  {
    icon: Award,
    value: 30,
    suffix: " ans",
    label: "d'Expérience",
    description: "Depuis 1995",
    color: "text-primary",
  },
  {
    icon: Target,
    value: 150,
    suffix: "+",
    label: "Projets Réalisés",
    description: "Dans 5 secteurs",
    color: "text-secondary",
  },
  {
    icon: Users,
    value: 50000,
    suffix: "+",
    label: "Bénéficiaires",
    description: "Communautés aidées",
    color: "text-accent",
  },
  {
    icon: Globe,
    value: 25,
    suffix: "+",
    label: "Partenaires",
    description: "Nationaux & Internationaux",
    color: "text-primary",
  },
  {
    icon: Leaf,
    value: 1000,
    suffix: " ha",
    label: "Zones Protégées",
    description: "Biodiversité préservée",
    color: "text-secondary",
  },
  {
    icon: Fish,
    value: 500,
    suffix: "+",
    label: "Pêcheurs Formés",
    description: "Techniques durables",
    color: "text-accent",
  },
]

export function StatsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-card to-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-primary rounded-full animate-float" />
        <div
          className="absolute bottom-10 right-10 w-24 h-24 bg-secondary rounded-full animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 left-1/4 w-16 h-16 bg-accent rounded-full animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Notre Impact en Chiffres</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Trois décennies d'engagement pour le développement durable au Gabon
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group relative bg-card border border-border rounded-2xl p-8 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative">
                <div
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 ${stat.color} bg-current/10 group-hover:scale-110 transition-transform duration-300`}
                >
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                </div>

                <div className="mb-4">
                  <div className={`text-4xl md:text-5xl font-bold ${stat.color} mb-2`}>
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} duration={2000} />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-1">{stat.label}</h3>
                  <p className="text-muted-foreground">{stat.description}</p>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-border rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-2000 ease-out group-hover:animate-pulse`}
                    style={{
                      width: `${Math.min((stat.value / Math.max(...stats.map((s) => s.value))) * 100, 100)}%`,
                      animationDelay: `${index * 0.2}s`,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
