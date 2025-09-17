"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Calendar, Users, DollarSign, CheckCircle, Award, TrendingUp } from "lucide-react"
import Image from "next/image"

const completedProjects = [
  {
    id: 1,
    title: "Formation Agricole Intensive - Province Woleu-Ntem",
    description: "Programme de formation de 300 agriculteurs aux techniques modernes d'agriculture durable",
    sector: "Agriculture",
    location: "Oyem, Bitam, Mitzic",
    startDate: "Janvier 2022",
    endDate: "Décembre 2023",
    budget: "380,000",
    currency: "EUR",
    beneficiaries: 300,
    status: "Terminé",
    partner: "FAO, PNUD",
    image: "/gabon-agriculture-farming-training-community-devel.jpg",
    results: [
      "300 agriculteurs formés avec succès",
      "Augmentation des rendements de 45%",
      "Création de 8 coopératives agricoles",
      "15 tonnes de semences distribuées",
    ],
    impact: {
      economic: "Revenus agricoles augmentés de 60%",
      social: "150 emplois créés",
      environmental: "Réduction de 30% des pesticides",
    },
    testimonial: {
      text: "Grâce à World Promus Gabon, j'ai appris les techniques modernes qui ont doublé ma production de manioc.",
      author: "Marie NZIGOU",
      role: "Agricultrice, Oyem",
    },
  },
  {
    id: 2,
    title: "Restauration Écosystème Forestier - Parc National Lopé",
    description: "Projet de restauration de 500 hectares de forêt dégradée et sensibilisation communautaire",
    sector: "Environnement",
    location: "Lopé, Booué",
    startDate: "Mars 2021",
    endDate: "Février 2024",
    budget: "520,000",
    currency: "EUR",
    beneficiaries: 800,
    status: "Terminé",
    partner: "ANPN, WWF, AFD",
    image: "/gabon-forest-restoration-lope-national-park-comm.jpg",
    results: [
      "500 hectares de forêt restaurés",
      "25,000 arbres plantés",
      "800 personnes sensibilisées",
      "Formation de 40 éco-gardes",
    ],
    impact: {
      economic: "Écotourisme générant 80,000 EUR/an",
      social: "40 emplois d'éco-gardes créés",
      environmental: "Biodiversité restaurée sur 500 ha",
    },
    testimonial: {
      text: "Ce projet a transformé notre relation avec la forêt. Nous sommes maintenant ses gardiens.",
      author: "Paul MBOUMBA",
      role: "Chef de village, Booué",
    },
  },
  {
    id: 3,
    title: "Développement Pêche Artisanale - Estuaire du Komo",
    description: "Modernisation des techniques de pêche et création de centres de transformation",
    sector: "Pêche",
    location: "Libreville, Cocobeach, Kango",
    startDate: "Juin 2020",
    endDate: "Mai 2023",
    budget: "420,000",
    currency: "EUR",
    beneficiaries: 450,
    status: "Terminé",
    partner: "DGPA, Banque Mondiale",
    image: "/gabon-artisanal-fishing-aquaculture-community-trai.jpg",
    results: [
      "450 pêcheurs formés",
      "60 pirogues motorisées distribuées",
      "5 centres de transformation construits",
      "Production augmentée de 70%",
    ],
    impact: {
      economic: "Revenus pêcheurs augmentés de 80%",
      social: "200 emplois indirects créés",
      environmental: "Techniques durables adoptées",
    },
    testimonial: {
      text: "Les nouvelles techniques nous permettent de pêcher plus efficacement tout en préservant nos ressources.",
      author: "Jean BIKORO",
      role: "Pêcheur, Cocobeach",
    },
  },
  {
    id: 4,
    title: "Écotourisme Communautaire - Chutes de Kongou",
    description: "Développement d'un circuit écotouristique communautaire autour des chutes de Kongou",
    sector: "Tourisme",
    location: "Makokou, Ivindo",
    startDate: "Septembre 2019",
    endDate: "Août 2022",
    budget: "280,000",
    currency: "EUR",
    beneficiaries: 200,
    status: "Terminé",
    partner: "Ministère Tourisme, GIZ",
    image: "/gabon-ecotourism-community-guides-ivindo-national.jpg",
    results: [
      "25 guides touristiques formés",
      "3 circuits écotouristiques créés",
      "6 gîtes communautaires construits",
      "1,500 touristes accueillis/an",
    ],
    impact: {
      economic: "120,000 EUR de revenus touristiques/an",
      social: "50 emplois touristiques créés",
      environmental: "Conservation renforcée de la zone",
    },
    testimonial: {
      text: "Le tourisme nous a donné une nouvelle source de revenus tout en valorisant notre patrimoine naturel.",
      author: "Fatima NDONG",
      role: "Guide touristique, Makokou",
    },
  },
]

const sectorColors = {
  Agriculture: "bg-green-500",
  Environnement: "bg-emerald-500",
  Pêche: "bg-blue-500",
  Tourisme: "bg-teal-500",
  Minier: "bg-orange-500",
}

export default function CompletedProjectsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <section className="relative py-20 bg-gradient-to-r from-emerald-600 via-emerald-500 to-green-500 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=600&width=1200')] bg-cover bg-center opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <div className="flex justify-center mb-6">
              <CheckCircle className="w-16 h-16 text-white" />
            </div>
            <h1 className="text-5xl font-bold mb-6">Projets Réalisés</h1>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed">
              Découvrez nos réalisations et l'impact positif de nos interventions au Gabon
            </p>
          </motion.div>
        </div>
      </section>

      {/* Success Stats */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-emerald-600 mb-2">4</div>
              <div className="text-muted-foreground">Projets Terminés</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-emerald-600 mb-2">1,750</div>
              <div className="text-muted-foreground">Bénéficiaires Touchés</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-emerald-600 mb-2">1.6M</div>
              <div className="text-muted-foreground">Budget Investi (EUR)</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-emerald-600 mb-2">100%</div>
              <div className="text-muted-foreground">Taux de Réussite</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="space-y-12">
            {completedProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300">
                  <div className="grid lg:grid-cols-2 gap-0">
                    {/* Image */}
                    <div className="relative h-64 lg:h-auto">
                      <Image
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge className={`${sectorColors[project.sector as keyof typeof sectorColors]} text-white`}>
                          {project.sector}
                        </Badge>
                      </div>
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-emerald-500 text-white">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          {project.status}
                        </Badge>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-8">
                      <CardHeader className="p-0 mb-6">
                        <CardTitle className="text-2xl mb-3">{project.title}</CardTitle>
                        <p className="text-muted-foreground">{project.description}</p>
                      </CardHeader>

                      <CardContent className="p-0 space-y-6">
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

                        {/* Results */}
                        <div>
                          <h4 className="font-semibold mb-3 flex items-center gap-2">
                            <Award className="w-4 h-4 text-emerald-500" />
                            Résultats Obtenus
                          </h4>
                          <ul className="text-sm text-muted-foreground space-y-2">
                            {project.results.map((result, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                                {result}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Impact */}
                        <div>
                          <h4 className="font-semibold mb-3 flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-primary" />
                            Impact Mesuré
                          </h4>
                          <div className="grid gap-2 text-sm">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-green-500" />
                              <span className="text-muted-foreground">Économique:</span>
                              <span>{project.impact.economic}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-blue-500" />
                              <span className="text-muted-foreground">Social:</span>
                              <span>{project.impact.social}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-emerald-500" />
                              <span className="text-muted-foreground">Environnemental:</span>
                              <span>{project.impact.environmental}</span>
                            </div>
                          </div>
                        </div>

                        {/* Testimonial */}
                        <div className="bg-muted/50 p-4 rounded-lg">
                          <p className="text-sm italic mb-2">"{project.testimonial.text}"</p>
                          <div className="text-xs text-muted-foreground">
                            <strong>{project.testimonial.author}</strong> - {project.testimonial.role}
                          </div>
                        </div>

                        {/* Partner */}
                        <div className="pt-4 border-t">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="text-sm font-medium">Partenaires</div>
                              <div className="text-sm text-muted-foreground">{project.partner}</div>
                            </div>
                            <Button variant="outline" size="sm">
                              Rapport Complet
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-emerald-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h2 className="text-3xl font-bold mb-6">Inspiré par Nos Réussites ?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Rejoignez-nous pour créer encore plus d'impact positif dans les communautés gabonaises
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                Proposer un Projet
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-emerald-600 bg-transparent"
              >
                Devenir Partenaire
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
