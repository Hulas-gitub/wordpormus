"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Sprout, Users, TrendingUp, MapPin } from "lucide-react"
import Image from "next/image"

const programs = [
  {
    title: "Formation Agricole Moderne",
    description: "Techniques agricoles durables et productives adaptées au climat gabonais",
    image: "/gabon-agriculture-farming-training-community-devel.jpg",
    beneficiaries: "2,500+",
    duration: "6 mois",
    locations: ["Estuaire", "Woleu-Ntem", "Moyen-Ogooué"],
  },
  {
    title: "Cultures Vivrières",
    description: "Développement des cultures de manioc, plantain, igname et légumes",
    image: "/gabon-food-crops-manioc-plantain-vegetables-farmin.jpg",
    beneficiaries: "1,800+",
    duration: "4 mois",
    locations: ["Ngounié", "Nyanga", "Ogooué-Lolo"],
  },
  {
    title: "Agriculture Biologique",
    description: "Promotion de l'agriculture sans pesticides chimiques",
    image: "/organic-farming-gabon-sustainable-agriculture.jpg",
    beneficiaries: "1,200+",
    duration: "8 mois",
    locations: ["Haut-Ogooué", "Ogooué-Ivindo"],
  },
]

const techniques = [
  {
    name: "Agroforesterie",
    description: "Association arbres-cultures pour optimiser les rendements",
    icon: "🌳",
    impact: "+40% rendement",
  },
  {
    name: "Compostage",
    description: "Production d'engrais naturels à partir de déchets organiques",
    icon: "♻️",
    impact: "100% naturel",
  },
  {
    name: "Irrigation Goutte-à-Goutte",
    description: "Système d'arrosage économe en eau",
    icon: "💧",
    impact: "-60% eau",
  },
  {
    name: "Rotation des Cultures",
    description: "Alternance des cultures pour préserver la fertilité des sols",
    icon: "🔄",
    impact: "+30% fertilité",
  },
]

const testimonials = [
  {
    name: "Marie NZIGOU",
    location: "Libreville, Estuaire",
    quote:
      "Grâce aux formations de World Promus, j'ai triplé ma production de légumes et je peux maintenant nourrir ma famille et vendre au marché.",
    image: "/african-woman-farmer-smiling-portrait.jpg",
    crop: "Légumes",
  },
  {
    name: "Jean MBOUMBA",
    location: "Oyem, Woleu-Ntem",
    quote:
      "Les techniques d'agroforesterie m'ont permis de diversifier mes cultures tout en protégeant l'environnement.",
    image: "/african-man-farmer-portrait-agroforestry.jpg",
    crop: "Cacao & Plantain",
  },
]

export default function AgriculturePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <section className="relative py-20 bg-gradient-to-r from-secondary via-secondary/90 to-primary overflow-hidden">
        <div className="absolute inset-0 bg-[url('/gabon-agriculture-farming-training-community-devel.jpg')] bg-cover bg-center opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <div className="flex justify-center mb-6">
              <Sprout className="w-16 h-16 text-white" />
            </div>
            <h1 className="text-5xl font-bold mb-6">Secteur Agricole</h1>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed">
              Développement de l'agriculture durable pour la sécurité alimentaire et l'autonomie des communautés
              gabonaises
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: "5,500+", label: "Agriculteurs Formés", icon: Users },
              { number: "9", label: "Provinces Couvertes", icon: MapPin },
              { number: "150%", label: "Augmentation Rendement", icon: TrendingUp },
              { number: "25", label: "Techniques Enseignées", icon: Sprout },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="mb-4">
                  <stat.icon className="w-12 h-12 text-secondary mx-auto" />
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
              Des formations complètes adaptées aux besoins spécifiques de chaque région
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
                      <Badge className="absolute top-4 left-4 bg-secondary/90 text-white">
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

                      <Button className="w-full group-hover:bg-secondary transition-colors">En savoir plus</Button>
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
              Des méthodes modernes et durables pour optimiser la production agricole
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
                    className="group-hover:bg-secondary group-hover:text-white transition-colors"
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
              La parole aux agriculteurs qui ont transformé leur vie grâce à nos formations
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
                        <Badge variant="outline">{testimonial.crop}</Badge>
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
