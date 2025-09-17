"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Leaf, Users, MapPin, TreePine } from "lucide-react"
import Image from "next/image"

const programs = [
  {
    title: "Conservation de la Biodiversité",
    description: "Protection des espèces endémiques et de leurs habitats naturels",
    image: "/gabon-rainforest-biodiversity-conservation-environ.jpg",
    beneficiaries: "3,000+",
    duration: "12 mois",
    locations: ["Lopé", "Ivindo", "Minkébé"],
  },
  {
    title: "Éducation Environnementale",
    description: "Sensibilisation des communautés aux enjeux environnementaux",
    image: "/gabon-environmental-education-community-awareness.jpg",
    beneficiaries: "5,000+",
    duration: "6 mois",
    locations: ["Toutes provinces", "Écoles", "Communautés"],
  },
  {
    title: "Reforestation Participative",
    description: "Plantation d'arbres avec les communautés locales",
    image: "/gabon-reforestation-environmental-restoration-proj.jpg",
    beneficiaries: "2,500+",
    duration: "18 mois",
    locations: ["Woleu-Ntem", "Ogooué-Lolo", "Haut-Ogooué"],
  },
]

const initiatives = [
  {
    name: "Corridors Écologiques",
    description: "Création de passages pour la faune entre les parcs",
    icon: "🦍",
    impact: "15 corridors créés",
  },
  {
    name: "Gestion des Déchets",
    description: "Programmes de recyclage et compostage communautaire",
    icon: "♻️",
    impact: "80% déchets recyclés",
  },
  {
    name: "Énergies Renouvelables",
    description: "Installation de panneaux solaires dans les villages",
    icon: "☀️",
    impact: "50 villages équipés",
  },
  {
    name: "Écotourisme",
    description: "Développement du tourisme respectueux de l'environnement",
    icon: "🌿",
    impact: "20 sites développés",
  },
]

const testimonials = [
  {
    name: "Dr. Sylvie NKOGHE",
    location: "Parc National de Lopé",
    quote:
      "Le programme de conservation a permis de stabiliser les populations d'éléphants et de créer des emplois verts pour les communautés.",
    image: "/african-woman-environmental-biologist-professional.jpg",
    activity: "Conservation",
  },
  {
    name: "Michel OBAME",
    location: "Mitzic, Woleu-Ntem",
    quote:
      "Grâce au projet de reforestation, nous avons planté 10,000 arbres et sensibilisé toute notre communauté à la protection de la forêt.",
    image: "/african-man-environmental-conservationist.jpg",
    activity: "Reforestation",
  },
]

export default function EnvironnementPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <section className="relative py-20 bg-gradient-to-r from-green-600 via-emerald-600 to-green-800 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/gabon-rainforest-biodiversity-conservation-environ.jpg')] bg-cover bg-center opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <div className="flex justify-center mb-6">
              <Leaf className="w-16 h-16 text-white" />
            </div>
            <h1 className="text-5xl font-bold mb-6">Environnement & Biodiversité</h1>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed">
              Protection et valorisation du patrimoine naturel exceptionnel du Gabon pour les générations futures
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: "10,500+", label: "Personnes Sensibilisées", icon: Users },
              { number: "13", label: "Parcs Nationaux", icon: MapPin },
              { number: "85%", label: "Couverture Forestière", icon: TreePine },
              { number: "200+", label: "Espèces Protégées", icon: Leaf },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="mb-4">
                  <stat.icon className="w-12 h-12 text-green-600 mx-auto" />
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
              Des initiatives concrètes pour préserver l'écosystème gabonais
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
                      <Badge className="absolute top-4 left-4 bg-green-600/90 text-white">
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

                      <Button className="w-full group-hover:bg-green-600 transition-colors">En savoir plus</Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Initiatives */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-primary mb-4">Initiatives Clés</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Des actions innovantes pour un développement durable
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {initiatives.map((initiative, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 group h-full">
                  <div className="text-4xl mb-4">{initiative.icon}</div>
                  <h3 className="font-bold text-primary mb-2">{initiative.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{initiative.description}</p>
                  <Badge
                    variant="secondary"
                    className="group-hover:bg-green-600 group-hover:text-white transition-colors"
                  >
                    {initiative.impact}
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
              La parole aux acteurs de la conservation environnementale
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
