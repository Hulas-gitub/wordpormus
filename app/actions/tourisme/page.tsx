"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Mountain, Users, TrendingUp, MapPin, Compass } from "lucide-react"
import Image from "next/image"

const programs = [
  {
    title: "Formation Guides Locaux",
    description: "Formation professionnelle des guides touristiques communautaires",
    image: "/gabon-ecotourism-sustainable-tourism-local-guides.jpg",
    beneficiaries: "300+",
    duration: "6 mois",
    locations: ["Lopé", "Ivindo", "Loango"],
  },
  {
    title: "Hébergements Écologiques",
    description: "Développement d'infrastructures touristiques durables",
    image: "/gabon-eco-lodges-sustainable-accommodation.jpg",
    beneficiaries: "1,200+",
    duration: "12 mois",
    locations: ["Parcs Nationaux", "Villages", "Sites naturels"],
  },
  {
    title: "Circuits Écotouristiques",
    description: "Création de parcours touristiques respectueux de l'environnement",
    image: "/gabon-ecotourism-nature-trails-wildlife-watching.jpg",
    beneficiaries: "2,000+",
    duration: "9 mois",
    locations: ["Akanda", "Pongara", "Mayumba"],
  },
]

const attractions = [
  {
    name: "Observation Faune",
    description: "Safaris photographiques et observation des primates",
    icon: "🦍",
    impact: "15 sites développés",
  },
  {
    name: "Tourisme Balnéaire",
    description: "Plages préservées et activités nautiques durables",
    icon: "🏖️",
    impact: "8 plages aménagées",
  },
  {
    name: "Randonnées Nature",
    description: "Sentiers de découverte de la biodiversité",
    icon: "🥾",
    impact: "25 circuits créés",
  },
  {
    name: "Culture Locale",
    description: "Immersion dans les traditions gabonaises",
    icon: "🎭",
    impact: "12 villages partenaires",
  },
]

const testimonials = [
  {
    name: "Rodrigue MBOUMBA",
    location: "Parc National de Lopé",
    quote:
      "Devenir guide écotouristique m'a permis de valoriser ma connaissance de la forêt tout en protégeant notre patrimoine naturel.",
    image: "/african-man-ecotourism-guide-professional.jpg",
    activity: "Guide Nature",
  },
  {
    name: "Antoinette NZAMBA",
    location: "Mayumba, Nyanga",
    quote:
      "L'écotourisme a transformé notre village. Nous accueillons maintenant des visiteurs du monde entier et nos jeunes ont du travail.",
    image: "/african-woman-tourism-entrepreneur.jpg",
    activity: "Hébergement",
  },
]

export default function TourismePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <section className="relative py-20 bg-gradient-to-r from-orange-600 via-red-600 to-orange-800 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/gabon-ecotourism-sustainable-tourism-local-guides.jpg')] bg-cover bg-center opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <div className="flex justify-center mb-6">
              <Mountain className="w-16 h-16 text-white" />
            </div>
            <h1 className="text-5xl font-bold mb-6">Tourisme Durable</h1>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed">
              Développement de l'écotourisme communautaire pour valoriser le patrimoine naturel et culturel du Gabon
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: "3,500+", label: "Touristes Accueillis", icon: Users },
              { number: "10", label: "Sites Développés", icon: MapPin },
              { number: "250%", label: "Augmentation Revenus", icon: TrendingUp },
              { number: "60", label: "Circuits Créés", icon: Compass },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="mb-4">
                  <stat.icon className="w-12 h-12 text-orange-600 mx-auto" />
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
              Des initiatives pour développer un tourisme respectueux et bénéfique aux communautés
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
                      <Badge className="absolute top-4 left-4 bg-orange-600/90 text-white">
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

                      <Button className="w-full group-hover:bg-orange-600 transition-colors">En savoir plus</Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Attractions */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-primary mb-4">Attractions Développées</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Des expériences uniques pour découvrir les richesses du Gabon
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {attractions.map((attraction, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 group h-full">
                  <div className="text-4xl mb-4">{attraction.icon}</div>
                  <h3 className="font-bold text-primary mb-2">{attraction.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{attraction.description}</p>
                  <Badge
                    variant="secondary"
                    className="group-hover:bg-orange-600 group-hover:text-white transition-colors"
                  >
                    {attraction.impact}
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
              La parole aux acteurs du tourisme durable gabonais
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
