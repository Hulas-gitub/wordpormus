"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Fish, Users, TrendingUp, MapPin, Waves } from "lucide-react"
import Image from "next/image"

const programs = [
  {
    title: "Aquaculture Communautaire",
    description: "Formation à l'élevage de poissons en bassins et étangs pour les communautés rurales",
    image: "/gabon-artisanal-fishing-aquaculture-community-trai.jpg",
    beneficiaries: "1,500+",
    duration: "8 mois",
    locations: ["Estuaire", "Ogooué-Maritime", "Moyen-Ogooué"],
  },
  {
    title: "Techniques de Pêche Durable",
    description: "Amélioration des méthodes de pêche traditionnelles pour préserver les ressources",
    image: "/gabon-sustainable-fishing-techniques-traditional.jpg",
    beneficiaries: "2,200+",
    duration: "4 mois",
    locations: ["Ogooué-Maritime", "Nyanga", "Estuaire"],
  },
  {
    title: "Transformation du Poisson",
    description: "Formation aux techniques de conservation et transformation des produits halieutiques",
    image: "/gabon-fish-processing-preservation-techniques.jpg",
    beneficiaries: "800+",
    duration: "3 mois",
    locations: ["Port-Gentil", "Libreville", "Gamba"],
  },
]

const techniques = [
  {
    name: "Pisciculture Intensive",
    description: "Élevage contrôlé en bassins avec alimentation optimisée",
    icon: "🐟",
    impact: "+200% production",
  },
  {
    name: "Fumage Amélioré",
    description: "Techniques modernes de conservation par fumage",
    icon: "🔥",
    impact: "6 mois conservation",
  },
  {
    name: "Filets Sélectifs",
    description: "Utilisation de filets respectueux des juvéniles",
    icon: "🕸️",
    impact: "Pêche durable",
  },
  {
    name: "Aquaponie",
    description: "Association culture de poissons et légumes",
    icon: "🌱",
    impact: "Double production",
  },
]

const testimonials = [
  {
    name: "Pierre MOUANDZA",
    location: "Port-Gentil, Ogooué-Maritime",
    quote:
      "Grâce à l'aquaculture, je produis maintenant 2 tonnes de poissons par an et j'ai créé 5 emplois dans mon village.",
    image: "/african-man-fishing-expert-professional-portrait.jpg",
    activity: "Aquaculture",
  },
  {
    name: "Célestine NGOUA",
    location: "Cocobeach, Estuaire",
    quote:
      "Les techniques de fumage m'ont permis de vendre mes poissons sur de plus longues distances et d'augmenter mes revenus.",
    image: "/african-woman-fish-processing-expert.jpg",
    activity: "Transformation",
  },
]

export default function PechePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <section className="relative py-20 bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-800 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/gabon-artisanal-fishing-aquaculture-community-trai.jpg')] bg-cover bg-center opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <div className="flex justify-center mb-6">
              <Fish className="w-16 h-16 text-white" />
            </div>
            <h1 className="text-5xl font-bold mb-6">Pêche Artisanale & Aquaculture</h1>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed">
              Développement durable des ressources halieutiques pour l'autonomie alimentaire et économique des
              communautés côtières
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: "4,500+", label: "Pêcheurs Formés", icon: Users },
              { number: "6", label: "Provinces Côtières", icon: MapPin },
              { number: "300%", label: "Augmentation Revenus", icon: TrendingUp },
              { number: "50", label: "Bassins Construits", icon: Waves },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="mb-4">
                  <stat.icon className="w-12 h-12 text-blue-600 mx-auto" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-primary mb-4">Nos Programmes</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Des formations spécialisées pour développer la filière halieutique gabonaise
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="group hover:shadow-2xl transition-all duration-500 border-0 bg-gradient-to-br from-card to-card/50 overflow-hidden h-full">
                  <CardContent className="p-0">
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={program.image || "/placeholder.svg"}
                        alt={program.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <Badge className="absolute top-4 left-4 bg-blue-600/90 text-white">
                        {program.beneficiaries} bénéficiaires
                      </Badge>
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-3 text-foreground">{program.title}</h3>
                      <p className="text-muted-foreground mb-4 leading-relaxed">{program.description}</p>

                      <div className="space-y-2 mb-6">
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">Durée:</span>
                          <span className="text-sm font-medium">{program.duration}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">Zones:</span>
                          <span className="text-sm font-medium">{program.locations.join(", ")}</span>
                        </div>
                      </div>

                      <Button className="w-full group-hover:bg-blue-600 transition-colors">En savoir plus</Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Techniques */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-primary mb-4">Techniques Enseignées</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Des méthodes innovantes pour optimiser la production halieutique
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {techniques.map((technique, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 group h-full">
                  <div className="text-4xl mb-4">{technique.icon}</div>
                  <h3 className="font-bold text-primary mb-2">{technique.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{technique.description}</p>
                  <Badge
                    variant="secondary"
                    className="group-hover:bg-blue-600 group-hover:text-white transition-colors"
                  >
                    {technique.impact}
                  </Badge>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-primary mb-4">Témoignages</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              La parole aux pêcheurs qui ont transformé leur activité grâce à nos formations
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="p-8 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-start gap-4">
                    <Image
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      width={60}
                      height={60}
                      className="rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <blockquote className="text-muted-foreground italic mb-4">"{testimonial.quote}"</blockquote>
                      <div className="flex justify-between items-end">
                        <div>
                          <div className="font-semibold text-primary">{testimonial.name}</div>
                          <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                        </div>
                        <Badge variant="outline">{testimonial.activity}</Badge>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
