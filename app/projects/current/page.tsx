"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { MapPin, Calendar, Users, DollarSign, Target } from "lucide-react"
import Image from "next/image"

const currentProjects = [
  {
    id: 1,
    title: "Programme d'Agriculture Durable - Province Estuaire",
    description: "Formation de 500 agriculteurs aux techniques agroécologiques et distribution de semences améliorées",
    sector: "Agriculture",
    location: "Libreville, Akanda, Owendo",
    startDate: "Janvier 2024",
    endDate: "Décembre 2025",
    budget: "450,000",
    currency: "EUR",
    beneficiaries: 500,
    progress: 65,
    status: "En cours",
    partner: "FAO, Ministère de l'Agriculture",
    image: "/gabon-agriculture-farming-training-community-devel.jpg",
    objectives: [
      "Former 500 agriculteurs aux techniques durables",
      "Distribuer 10 tonnes de semences certifiées",
      "Créer 5 coopératives agricoles",
      "Augmenter les rendements de 40%",
    ],
    activities: [
      "Formations techniques hebdomadaires",
      "Distribution d'intrants agricoles",
      "Suivi technique des exploitations",
      "Création de groupements",
    ],
  },
  {
    id: 2,
    title: "Conservation Marine - Parc National Mayumba",
    description: "Protection des tortues marines et sensibilisation des communautés côtières",
    sector: "Environnement",
    location: "Mayumba, Ndindi",
    startDate: "Mars 2024",
    endDate: "Février 2026",
    budget: "320,000",
    currency: "EUR",
    beneficiaries: 1200,
    progress: 45,
    status: "En cours",
    partner: "ANPN, WWF Gabon",
    image: "/gabon-marine-conservation-turtle-protection-mayum.jpg",
    objectives: [
      "Protéger 3 sites de ponte de tortues",
      "Former 50 éco-guides locaux",
      "Sensibiliser 1200 personnes",
      "Réduire la pêche illégale de 60%",
    ],
    activities: [
      "Patrouilles de surveillance nocturne",
      "Formations éco-guides",
      "Campagnes de sensibilisation",
      "Marquage et suivi des tortues",
    ],
  },
  {
    id: 3,
    title: "Aquaculture Communautaire - Province Ogooué-Maritime",
    description: "Développement de l'aquaculture familiale et formation des pêcheurs",
    sector: "Pêche",
    location: "Port-Gentil, Omboué, Gamba",
    startDate: "Juin 2024",
    endDate: "Mai 2026",
    budget: "280,000",
    currency: "EUR",
    beneficiaries: 300,
    progress: 30,
    status: "En cours",
    partner: "DGPA, FIDA",
    image: "/gabon-artisanal-fishing-aquaculture-community-trai.jpg",
    objectives: [
      "Construire 20 étangs piscicoles",
      "Former 300 pêcheurs à l'aquaculture",
      "Produire 50 tonnes de poissons/an",
      "Créer 3 centres de transformation",
    ],
    activities: [
      "Construction d'étangs piscicoles",
      "Formation technique aquaculture",
      "Distribution d'alevins",
      "Suivi de la production",
    ],
  },
  {
    id: 4,
    title: "Écotourisme Communautaire - Parc National Ivindo",
    description: "Développement du tourisme durable et formation des guides locaux",
    sector: "Tourisme",
    location: "Makokou, Ovan, Minvoul",
    startDate: "Septembre 2024",
    endDate: "Août 2026",
    budget: "180,000",
    currency: "EUR",
    beneficiaries: 150,
    progress: 20,
    status: "En cours",
    partner: "ANPN, Ministère du Tourisme",
    image: "/gabon-ecotourism-community-guides-ivindo-national.jpg",
    objectives: [
      "Former 30 guides éco-touristiques",
      "Aménager 5 circuits touristiques",
      "Créer 10 gîtes communautaires",
      "Générer 50,000 EUR de revenus/an",
    ],
    activities: [
      "Formation guides touristiques",
      "Aménagement de sentiers",
      "Construction de gîtes",
      "Promotion touristique",
    ],
  },
]

const sectorColors = {
  Agriculture: "bg-green-500",
  Environnement: "bg-emerald-500",
  Pêche: "bg-blue-500",
  Tourisme: "bg-teal-500",
  Minier: "bg-orange-500",
}

export default function CurrentProjectsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <section className="relative py-20 bg-gradient-to-r from-primary via-primary/90 to-secondary overflow-hidden">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=600&width=1200')] bg-cover bg-center opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <div className="flex justify-center mb-6">
              <Target className="w-16 h-16 text-white" />
            </div>
            <h1 className="text-5xl font-bold mb-6">Projets en Cours</h1>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed">
              Découvrez nos initiatives actuelles pour un développement durable au Gabon
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-primary mb-2">4</div>
              <div className="text-muted-foreground">Projets Actifs</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-primary mb-2">2,150</div>
              <div className="text-muted-foreground">Bénéficiaires</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-primary mb-2">1.23M</div>
              <div className="text-muted-foreground">Budget Total (EUR)</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-primary mb-2">40%</div>
              <div className="text-muted-foreground">Avancement Moyen</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            {currentProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 group">
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className={`${sectorColors[project.sector as keyof typeof sectorColors]} text-white`}>
                        {project.sector}
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <Badge variant="secondary">{project.status}</Badge>
                    </div>
                  </div>

                  <CardHeader>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    <p className="text-muted-foreground">{project.description}</p>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    {/* Progress */}
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Avancement</span>
                        <span className="text-sm text-muted-foreground">{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} className="h-2" />
                    </div>

                    {/* Key Info */}
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span className="truncate">{project.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-muted-foreground" />
                        <span>{project.beneficiaries} bénéficiaires</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-muted-foreground" />
                        <span>
                          {project.budget} {project.currency}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span>
                          {project.startDate} - {project.endDate}
                        </span>
                      </div>
                    </div>

                    {/* Objectives */}
                    <div>
                      <h4 className="font-semibold mb-2">Objectifs Principaux</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {project.objectives.slice(0, 3).map((objective, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                            {objective}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Partner */}
                    <div className="pt-4 border-t">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm font-medium">Partenaires</div>
                          <div className="text-sm text-muted-foreground">{project.partner}</div>
                        </div>
                        <Button variant="outline" size="sm">
                          Voir Détails
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h2 className="text-3xl font-bold mb-6">Rejoignez Nos Projets</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Participez à nos initiatives de développement durable et contribuez au changement positif au Gabon
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                Devenir Bénévole
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-primary bg-transparent"
              >
                Nous Contacter
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
