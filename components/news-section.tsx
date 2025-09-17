"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, ArrowRight, Eye } from "lucide-react"

const newsArticles = [
  {
    id: 1,
    title: "Lancement du Programme Agriculture Durable 2025",
    excerpt:
      "World Promus Gabon lance un ambitieux programme de formation pour 500 agriculteurs dans la région de l'Estuaire.",
    image: "/placeholder.svg?height=300&width=400",
    category: "Agriculture",
    author: "Équipe Communication",
    date: "2024-12-15",
    views: 1250,
    featured: true,
  },
  {
    id: 2,
    title: "Partenariat Stratégique avec l'Université Omar Bongo",
    excerpt:
      "Signature d'un accord de coopération pour la recherche en développement durable et la formation des étudiants.",
    image: "/placeholder.svg?height=300&width=400",
    category: "Partenariat",
    author: "Direction",
    date: "2024-12-10",
    views: 890,
    featured: false,
  },
  {
    id: 3,
    title: "Succès du Projet de Pêche Artisanale à Port-Gentil",
    excerpt: "200 pêcheurs formés aux techniques durables, augmentation de 60% des revenus des communautés côtières.",
    image: "/placeholder.svg?height=300&width=400",
    category: "Pêche",
    author: "Équipe Terrain",
    date: "2024-12-05",
    views: 1450,
    featured: true,
  },
  {
    id: 4,
    title: "Conservation de la Biodiversité : 500 ha Protégés",
    excerpt:
      "Extension de notre programme de conservation dans le parc national de Loango avec nos partenaires internationaux.",
    image: "/placeholder.svg?height=300&width=400",
    category: "Environnement",
    author: "Équipe Environnement",
    date: "2024-11-28",
    views: 720,
    featured: false,
  },
  {
    id: 5,
    title: "Formation en Écotourisme : 50 Guides Certifiés",
    excerpt:
      "Certification de guides locaux pour développer un tourisme respectueux de l'environnement et des communautés.",
    image: "/placeholder.svg?height=300&width=400",
    category: "Tourisme",
    author: "Équipe Tourisme",
    date: "2024-11-20",
    views: 650,
    featured: false,
  },
  {
    id: 6,
    title: "Réhabilitation Minière : Projet Pilote Réussi",
    excerpt: "Premier site minier réhabilité avec succès en partenariat avec BHP Billiton, modèle pour l'industrie.",
    image: "/placeholder.svg?height=300&width=400",
    category: "Minier",
    author: "Équipe Technique",
    date: "2024-11-15",
    views: 980,
    featured: false,
  },
]

const categories = ["Tous", "Agriculture", "Pêche", "Environnement", "Tourisme", "Minier", "Partenariat"]

const getCategoryColor = (category: string) => {
  switch (category) {
    case "Agriculture":
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
    case "Pêche":
      return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
    case "Environnement":
      return "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200"
    case "Tourisme":
      return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
    case "Minier":
      return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    case "Partenariat":
      return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
    default:
      return "bg-muted text-muted-foreground"
  }
}

export function NewsSection() {
  const [selectedCategory, setSelectedCategory] = useState("Tous")
  const [visibleArticles, setVisibleArticles] = useState(6)

  const filteredArticles =
    selectedCategory === "Tous" ? newsArticles : newsArticles.filter((article) => article.category === selectedCategory)

  const featuredArticles = filteredArticles.filter((article) => article.featured)
  const regularArticles = filteredArticles.filter((article) => !article.featured)

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Actualités & Réalisations
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Suivez nos dernières actions et découvrez l'impact de nos projets sur le terrain
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="transition-all duration-300 hover:scale-105"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Featured Articles */}
        {featuredArticles.length > 0 && (
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-foreground mb-8">À la Une</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredArticles.slice(0, 2).map((article, index) => (
                <Card
                  key={article.id}
                  className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-scale-in overflow-hidden"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className={getCategoryColor(article.category)}>{article.category}</Badge>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  </div>

                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 line-clamp-3">{article.excerpt}</p>

                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <User className="w-4 h-4" />
                          <span>{article.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(article.date).toLocaleDateString("fr-FR")}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Eye className="w-4 h-4" />
                        <span>{article.views}</span>
                      </div>
                    </div>

                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-primary group-hover:text-white transition-colors bg-transparent"
                    >
                      Lire la suite
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Regular Articles */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularArticles.slice(0, visibleArticles - featuredArticles.length).map((article, index) => (
            <Card
              key={article.id}
              className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-scale-in overflow-hidden"
              style={{ animationDelay: `${(index + featuredArticles.length) * 0.1}s` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <Badge className={getCategoryColor(article.category)}>{article.category}</Badge>
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-muted-foreground mb-4 line-clamp-2 text-sm">{article.excerpt}</p>

                <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(article.date).toLocaleDateString("fr-FR")}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Eye className="w-3 h-3" />
                    <span>{article.views}</span>
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  className="w-full group-hover:bg-primary group-hover:text-white transition-colors bg-transparent"
                >
                  Lire la suite
                  <ArrowRight className="ml-2 w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More Button */}
        {filteredArticles.length > visibleArticles && (
          <div className="text-center mt-12">
            <Button
              onClick={() => setVisibleArticles((prev) => prev + 6)}
              className="bg-primary hover:bg-primary/90 text-white px-8 py-3"
            >
              Voir plus d'articles
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
