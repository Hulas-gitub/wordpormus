"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Pickaxe, Users, TrendingUp, MapPin, Shield } from "lucide-react"
import Image from "next/image"

const programs = [
  {
    title: "Accompagnement Communautaire",
    description: "Soutien aux communautés impactées par les activités minières",
    image: "/gabon-mining-community-support-environmental-rehab.jpg",
    beneficiaries: "1,800+",
    duration: "24 mois",
    locations: ["Franceville", "Moanda", "Mounana"],
  },
  {
    title: "Études d'Impact Environnemental",
    description: "Évaluation et suivi des impacts des activités extractives",
    image: "/gabon-environmental-impact-assessment-mining.jpg",
    beneficiaries: "5,000+",
    duration: "18 mois",
    locations: ["Haut-Ogooué", "Ogooué-Lolo", "Woleu-Ntem"],
  },
  {
    title: "Réhabilitation des Sites",
    description: "Restauration écologique des zones post-exploitation",
    image: "/gabon-mining-site-rehabilitation-restoration.jpg",
    beneficiaries: "3,200+",
    duration: "36 mois",
    locations: ["Sites fermés", "Zones dégradées", "Bassins versants"],
  },
]

const initiatives = [
  {
    name: "Reconversion Économique",
    description: "Développement d'activités alternatives post-mines",
    icon: "🔄",
    impact: "15 projets lancés",
  },
  {
    name: "Surveillance Environnementale",
    description: "Monitoring continu de la qualité de l'eau et des sols",
    icon: "🔬",
    impact: "24/7 surveillance",
  },
  {
    name: "Formation Technique",
    description: "Renforcement des capacités locales en géologie",
    icon: "🎓",
    impact: "200 techniciens formés",
  },
  {
    name: "Partenariats Industriels",
    description: "Collaboration avec les entreprises minières",
    icon: "🤝",
    impact: "8 partenariats actifs",
  },
]

const testimonials = [
  {
    name: "Paulette MOUNGUENGUI",
    location: "Moanda, Haut-Ogooué",
    quote:
      "Le programme de reconversion nous a aidés à développer l'agriculture après la fermeture de la mine. Aujourd'hui, notre coopérative nourrit tout le village.",
    image: "/african-woman-mining-community-leader.jpg",
    activity: "Reconversion",
  },
  {
    name: "Alain NDONG",
    location: "Franceville, Haut-Ogooué",
    quote:
      "Grâce à la formation en surveillance environnementale, je peux maintenant contrôler la qualité de l'eau de notre région et protéger ma communauté.",
    image: "/african-man-environmental-technician.jpg",
    activity: "Surveillance",
  },
]

export default function MinierPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <section className="relative py-20 bg-gradient-to-r from-gray-600 via-slate-600 to-gray-800 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/gabon-mining-community-support-environmental-rehab.jpg')] bg-cover bg-center opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <div className="flex justify-center mb-6">
              <Pickaxe className="w-16 h-16 text-white" />
            </div>
            <h1 className="text-5xl font-bold mb-6">Secteur Minier</h1>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed">
              Accompagnement responsable des communautés et réhabilitation environnementale dans le secteur minier
              gabonais
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: "10,000+", label: "Personnes Accompagnées", icon: Users },
              { number: "25", label: "Sites Réhabilités", icon: MapPin },
              { number: "180%", label: "Amélioration Revenus", icon: TrendingUp },
              { number: "50", label: "Études Réalisées", icon: Shield },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="mb-4">
                  <stat.icon className="w-12 h-12 text-gray-600 mx-auto" />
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
              Des interventions spécialisées pour un secteur minier responsable et durable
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
                      <Badge className="absolute top-4 left-4 bg-gray-600/90 text-white">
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

                      <Button className="w-full group-hover:bg-gray-600 transition-colors">En savoir plus</Button>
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
            <h2 className="text-4xl font-bold text-primary mb-4">Initiatives Spécialisées</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Des approches innovantes pour un secteur minier responsable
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
                    className="group-hover:bg-gray-600 group-hover:text-white transition-colors"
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
              La parole aux communautés accompagnées dans leur transition post-minière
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
