"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Award } from "lucide-react"
import Image from "next/image"

const timelineEvents = [
  {
    year: "1995",
    title: "Création de World Promus Gabon",
    description:
      "Fondation de l'ONG à Libreville par Sylvestre NDEMBI MAKANGA avec une vision de développement durable pour le Gabon.",
    image: "/1995-gabon-ong-foundation-ceremony.jpg",
    category: "Fondation",
    achievements: ["Reconnaissance officielle", "Premiers partenariats"],
  },
  {
    year: "1998",
    title: "Premiers Projets Agricoles",
    description:
      "Lancement des premiers programmes de formation agricole dans les provinces de l'Estuaire et du Woleu-Ntem.",
    image: "/gabon-agriculture-farming-training-community-devel.jpg",
    category: "Agriculture",
    achievements: ["500 agriculteurs formés", "3 provinces couvertes"],
  },
  {
    year: "2002",
    title: "Extension à la Pêche Artisanale",
    description:
      "Développement de programmes d'aquaculture et de formation des pêcheurs artisanaux sur la côte gabonaise.",
    image: "/gabon-artisanal-fishing-aquaculture-community-trai.jpg",
    category: "Pêche",
    achievements: ["200 pêcheurs formés", "Techniques modernes introduites"],
  },
  {
    year: "2005",
    title: "Partenariat International",
    description: "Signature des premiers accords avec la FAO et le PNUD pour renforcer les capacités d'intervention.",
    image: "/international-partnership-signing-ceremony-fao-und.jpg",
    category: "Partenariat",
    achievements: ["Partenariat FAO", "Financement PNUD"],
  },
  {
    year: "2008",
    title: "Protection Environnementale",
    description: "Lancement des programmes de conservation de la biodiversité en partenariat avec les parcs nationaux.",
    image: "/gabon-national-parks-biodiversity-conservation.jpg",
    category: "Environnement",
    achievements: ["5 parcs nationaux", "Espèces protégées"],
  },
  {
    year: "2012",
    title: "Secteur Minier Responsable",
    description:
      "Début de l'accompagnement des communautés impactées par l'exploitation minière, partenariat avec BHP Billiton.",
    image: "/responsible-mining-community-development-gabon.jpg",
    category: "Minier",
    achievements: ["Partenariat BHP Billiton", "Communautés accompagnées"],
  },
  {
    year: "2015",
    title: "Tourisme Durable",
    description:
      "Développement de l'écotourisme communautaire pour valoriser le patrimoine naturel et culturel gabonais.",
    image: "/gabon-ecotourism-community-sustainable-tourism.jpg",
    category: "Tourisme",
    achievements: ["Sites écotouristiques", "Guides locaux formés"],
  },
  {
    year: "2020",
    title: "Digitalisation",
    description:
      "Modernisation des outils de communication et développement de plateformes numériques pour l'engagement communautaire.",
    image: "/digital-transformation-ngo-africa-technology.jpg",
    category: "Innovation",
    achievements: ["Plateforme numérique", "Communication modernisée"],
  },
  {
    year: "2025",
    title: "30 Ans d'Excellence",
    description:
      "Célébration de trois décennies d'engagement pour le développement durable au Gabon avec plus de 50 000 bénéficiaires.",
    image: "/30-years-celebration-world-promus-gabon-anniversar.jpg",
    category: "Anniversaire",
    achievements: ["50 000+ bénéficiaires", "150+ projets réalisés"],
  },
]

const recognitions = [
  {
    year: "2010",
    title: "Prix National de l'Environnement",
    organization: "Ministère de l'Environnement du Gabon",
    description: "Reconnaissance pour l'excellence en conservation de la biodiversité",
  },
  {
    year: "2015",
    title: "Certification ISO 14001",
    organization: "Organisation Internationale de Normalisation",
    description: "Management environnemental certifié",
  },
  {
    year: "2018",
    title: "Partenaire d'Excellence FAO",
    organization: "Organisation des Nations Unies",
    description: "Reconnaissance pour l'impact en sécurité alimentaire",
  },
  {
    year: "2022",
    title: "Prix du Développement Durable",
    organization: "Union Africaine",
    description: "Excellence en développement communautaire",
  },
]

export default function HistoryPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <section className="relative py-20 bg-gradient-to-r from-primary via-primary/90 to-secondary overflow-hidden">
        <div className="absolute inset-0 bg-[url('/historical-timeline-development-africa.jpg')] bg-cover bg-center opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <h1 className="text-5xl font-bold mb-6">Notre Histoire</h1>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed">
              30 ans d'engagement pour le développement durable au Gabon
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-primary mb-4">Chronologie Interactive</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Découvrez les moments clés de notre parcours depuis 1995
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary via-secondary to-accent rounded-full" />

            {timelineEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-center mb-16 ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
              >
                {/* Content */}
                <div className="w-5/12">
                  <Card className="group hover:shadow-2xl transition-all duration-500 border-0 bg-gradient-to-br from-card to-card/50 overflow-hidden">
                    <CardContent className="p-0">
                      <div className="relative h-48 overflow-hidden">
                        <Image
                          src={event.image || "/placeholder.svg"}
                          alt={event.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <Badge className="absolute top-4 left-4 bg-primary/90 text-white">{event.category}</Badge>
                      </div>

                      <div className="p-6">
                        <div className="flex items-center gap-2 mb-3">
                          <Calendar className="w-4 h-4 text-primary" />
                          <span className="text-2xl font-bold text-primary">{event.year}</span>
                        </div>

                        <h3 className="text-xl font-bold mb-3 text-foreground">{event.title}</h3>

                        <p className="text-muted-foreground mb-4 leading-relaxed">{event.description}</p>

                        <div className="space-y-2">
                          {event.achievements.map((achievement, i) => (
                            <div key={i} className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-secondary rounded-full" />
                              <span className="text-sm text-muted-foreground">{achievement}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Timeline Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-primary rounded-full border-4 border-background shadow-lg z-10 group-hover:scale-125 transition-transform duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reconnaissances */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-primary mb-4">Reconnaissances & Récompenses</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Notre excellence reconnue par les institutions nationales et internationales
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {recognitions.map((recognition, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 group">
                  <div className="mb-4">
                    <Award className="w-12 h-12 text-accent mx-auto group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <Badge variant="secondary" className="mb-3">
                    {recognition.year}
                  </Badge>
                  <h3 className="font-bold text-primary mb-2">{recognition.title}</h3>
                  <p className="text-sm text-secondary mb-3">{recognition.organization}</p>
                  <p className="text-xs text-muted-foreground">{recognition.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
