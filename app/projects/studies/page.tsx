"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FileText, Download, Calendar, MapPin, BarChart3, Eye } from "lucide-react"
import Image from "next/image"

const studies = [
  {
    id: 1,
    title: "Étude d'Impact Socio-Économique - Agriculture Durable Province Estuaire",
    description:
      "Analyse complète de l'impact des programmes agricoles sur les communautés rurales de la Province Estuaire",
    category: "Agriculture",
    type: "Étude d'Impact",
    location: "Province Estuaire",
    date: "Décembre 2023",
    pages: 85,
    language: "Français",
    status: "Publié",
    downloads: 234,
    image: "/gabon-agriculture-farming-training-community-devel.jpg",
    summary:
      "Cette étude évalue l'impact de nos programmes agricoles sur 500 familles rurales, démontrant une augmentation moyenne des revenus de 65% et une amélioration significative de la sécurité alimentaire.",
    keyFindings: [
      "Augmentation des revenus agricoles de 65%",
      "Réduction de l'insécurité alimentaire de 40%",
      "Création de 150 emplois directs",
      "Adoption de techniques durables par 85% des bénéficiaires",
    ],
    methodology: "Enquêtes quantitatives et qualitatives, focus groups, analyse économique",
    authors: "Dr. Marie NZIGOU, Jean MBOUMBA, équipe World Promus Gabon",
  },
  {
    id: 2,
    title: "Évaluation Biodiversité - Projet Conservation Marine Mayumba",
    description: "Étude scientifique sur l'évolution de la biodiversité marine suite aux actions de conservation",
    category: "Environnement",
    type: "Étude Scientifique",
    location: "Parc National Mayumba",
    date: "Octobre 2023",
    pages: 120,
    language: "Français/Anglais",
    status: "Publié",
    downloads: 189,
    image: "/gabon-marine-conservation-turtle-protection-mayum.jpg",
    summary:
      "Recherche approfondie sur l'impact des mesures de protection sur les populations de tortues marines et l'écosystème côtier de Mayumba.",
    keyFindings: [
      "Augmentation de 30% des pontes de tortues",
      "Restauration de 15 km de côte",
      "Réduction de 70% de la pêche illégale",
      "Sensibilisation de 1,200 personnes",
    ],
    methodology: "Monitoring biologique, comptages aériens, enquêtes communautaires",
    authors: "Dr. Fatima NDONG, équipe ANPN, chercheurs internationaux",
  },
  {
    id: 3,
    title: "Analyse Économique - Développement Aquaculture Communautaire",
    description: "Évaluation de la viabilité économique et sociale des projets d'aquaculture communautaire",
    category: "Pêche",
    type: "Analyse Économique",
    location: "Province Ogooué-Maritime",
    date: "Septembre 2023",
    pages: 95,
    language: "Français",
    status: "Publié",
    downloads: 156,
    image: "/gabon-artisanal-fishing-aquaculture-community-trai.jpg",
    summary:
      "Analyse détaillée de la rentabilité et de l'impact social des projets d'aquaculture dans les communautés côtières gabonaises.",
    keyFindings: [
      "ROI de 180% sur 3 ans",
      "Production de 50 tonnes/an",
      "300 familles bénéficiaires",
      "Réduction de 25% de la pression sur les stocks sauvages",
    ],
    methodology: "Analyse coût-bénéfice, modélisation financière, enquêtes socio-économiques",
    authors: "Paul BIKORO, équipe économique World Promus Gabon",
  },
  {
    id: 4,
    title: "Étude de Faisabilité - Écotourisme Parc National Ivindo",
    description: "Évaluation du potentiel écotouristique et des retombées économiques pour les communautés locales",
    category: "Tourisme",
    type: "Étude de Faisabilité",
    location: "Parc National Ivindo",
    date: "Août 2023",
    pages: 110,
    language: "Français",
    status: "Publié",
    downloads: 203,
    image: "/gabon-ecotourism-community-guides-ivindo-national.jpg",
    summary:
      "Étude complète sur le développement durable du tourisme dans le Parc National Ivindo et ses retombées pour les communautés locales.",
    keyFindings: [
      "Potentiel de 2,000 visiteurs/an",
      "Revenus estimés à 150,000 EUR/an",
      "Création de 50 emplois directs",
      "Conservation renforcée de 300,000 ha",
    ],
    methodology: "Analyse de marché, évaluation environnementale, consultations communautaires",
    authors: "Équipe tourisme World Promus Gabon, consultants internationaux",
  },
  {
    id: 5,
    title: "Rapport d'Évaluation - Impact Exploitation Minière Responsable",
    description: "Évaluation de l'accompagnement des communautés dans les zones d'exploitation minière",
    category: "Minier",
    type: "Rapport d'Évaluation",
    location: "Province Haut-Ogooué",
    date: "Juillet 2023",
    pages: 140,
    language: "Français/Anglais",
    status: "Publié",
    downloads: 178,
    image: "/gabon-responsible-mining-community-support-haut-o.jpg",
    summary:
      "Évaluation complète de nos programmes d'accompagnement des communautés affectées par l'exploitation minière, en partenariat avec BHP Billiton.",
    keyFindings: [
      "Amélioration des conditions de vie de 80%",
      "Création de 200 emplois alternatifs",
      "Restauration de 100 ha de sites dégradés",
      "Formation de 150 jeunes aux métiers verts",
    ],
    methodology: "Évaluation participative, indicateurs socio-économiques, monitoring environnemental",
    authors: "Sylvestre NDEMBI MAKANGA, équipe multidisciplinaire",
  },
  {
    id: 6,
    title: "Enquête Baseline - Sécurité Alimentaire Zones Rurales",
    description: "Étude de référence sur la sécurité alimentaire dans les zones d'intervention de World Promus Gabon",
    category: "Agriculture",
    type: "Enquête Baseline",
    location: "Multi-provinces",
    date: "Juin 2023",
    pages: 75,
    language: "Français",
    status: "Publié",
    downloads: 267,
    image: "/gabon-food-security-rural-communities-baseline-s.jpg",
    summary:
      "Enquête de référence établissant l'état initial de la sécurité alimentaire dans nos zones d'intervention pour mesurer l'impact de nos programmes.",
    keyFindings: [
      "35% des ménages en insécurité alimentaire",
      "Diversité alimentaire limitée à 4 groupes",
      "Dépendance aux importations de 60%",
      "Potentiel agricole sous-exploité de 70%",
    ],
    methodology: "Enquêtes ménages, focus groups, analyse nutritionnelle",
    authors: "Équipe recherche World Promus Gabon, partenaires FAO",
  },
]

const categoryColors = {
  Agriculture: "bg-green-500",
  Environnement: "bg-emerald-500",
  Pêche: "bg-blue-500",
  Tourisme: "bg-teal-500",
  Minier: "bg-orange-500",
}

const typeColors = {
  "Étude d'Impact": "bg-purple-500",
  "Étude Scientifique": "bg-indigo-500",
  "Analyse Économique": "bg-yellow-500",
  "Étude de Faisabilité": "bg-pink-500",
  "Rapport d'Évaluation": "bg-red-500",
  "Enquête Baseline": "bg-cyan-500",
}

export default function StudiesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <section className="relative py-20 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=600&width=1200')] bg-cover bg-center opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <div className="flex justify-center mb-6">
              <FileText className="w-16 h-16 text-white" />
            </div>
            <h1 className="text-5xl font-bold mb-6">Études & Recherches</h1>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed">
              Découvrez nos recherches, évaluations et analyses pour un développement basé sur l'évidence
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
              <div className="text-4xl font-bold text-indigo-600 mb-2">6</div>
              <div className="text-muted-foreground">Études Publiées</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-indigo-600 mb-2">625</div>
              <div className="text-muted-foreground">Pages de Recherche</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-indigo-600 mb-2">1,227</div>
              <div className="text-muted-foreground">Téléchargements</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-indigo-600 mb-2">5</div>
              <div className="text-muted-foreground">Secteurs Couverts</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Studies Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            {studies.map((study, index) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 group">
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <Image
                      src={study.image || "/placeholder.svg"}
                      alt={study.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <Badge className={`${categoryColors[study.category as keyof typeof categoryColors]} text-white`}>
                        {study.category}
                      </Badge>
                      <Badge className={`${typeColors[study.type as keyof typeof typeColors]} text-white`}>
                        {study.type}
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <Badge variant="secondary">{study.status}</Badge>
                    </div>
                  </div>

                  <CardHeader>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-2">
                      {study.title}
                    </CardTitle>
                    <p className="text-muted-foreground text-sm line-clamp-2">{study.description}</p>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Study Info */}
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span className="truncate">{study.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span>{study.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-muted-foreground" />
                        <span>{study.pages} pages</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Download className="w-4 h-4 text-muted-foreground" />
                        <span>{study.downloads} téléchargements</span>
                      </div>
                    </div>

                    {/* Summary */}
                    <div>
                      <h4 className="font-semibold mb-2">Résumé</h4>
                      <p className="text-sm text-muted-foreground line-clamp-3">{study.summary}</p>
                    </div>

                    {/* Key Findings */}
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <BarChart3 className="w-4 h-4 text-primary" />
                        Principales Conclusions
                      </h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {study.keyFindings.slice(0, 3).map((finding, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                            {finding}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Authors */}
                    <div className="pt-4 border-t">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="text-sm font-medium mb-1">Auteurs</div>
                          <div className="text-xs text-muted-foreground line-clamp-2">{study.authors}</div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-1" />
                            Aperçu
                          </Button>
                          <Button size="sm">
                            <Download className="w-4 h-4 mr-1" />
                            PDF
                          </Button>
                        </div>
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
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h2 className="text-3xl font-bold mb-6">Collaborations Scientifiques</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Intéressé par nos recherches ? Proposez une collaboration ou demandez des données pour vos propres études
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                Proposer une Collaboration
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-indigo-600 bg-transparent"
              >
                Demander des Données
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
