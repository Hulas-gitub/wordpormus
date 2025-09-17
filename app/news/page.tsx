import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Calendar, User, Eye, Search, ArrowRight } from "lucide-react"

const newsArticles = [
  {
    id: 1,
    title: "Lancement du Programme d'Aquaculture Communautaire 2024",
    excerpt:
      "World Promus Gabon inaugure un nouveau programme d'aquaculture qui bénéficiera à plus de 500 familles dans la province de l'Estuaire.",
    category: "Aquaculture",
    author: "Équipe Communication",
    date: "15 Mars 2024",
    views: 1250,
    image: "/gabon-aquaculture-fish-farming-community-project.jpg",
    featured: true,
  },
  {
    id: 2,
    title: "Reforestation : 10,000 Arbres Plantés en 2024",
    excerpt:
      "Notre programme de reforestation atteint un nouveau jalon avec la plantation de 10,000 arbres dans les zones dégradées du Woleu-Ntem.",
    category: "Environnement",
    author: "Dr. Marie Obiang",
    date: "8 Mars 2024",
    views: 890,
    image: "/gabon-reforestation-environmental-restoration-proj.jpg",
    featured: false,
  },
  {
    id: 3,
    title: "Formation de 50 Nouveaux Agriculteurs Modernes",
    excerpt:
      "Le centre de formation agricole de World Promus Gabon diplôme sa nouvelle promotion d'agriculteurs formés aux techniques modernes.",
    category: "Agriculture",
    author: "Jean-Paul Nzé",
    date: "2 Mars 2024",
    views: 675,
    image: "/gabon-modern-agriculture-training-farmers.jpg",
    featured: false,
  },
  {
    id: 4,
    title: "Partenariat avec BHP Billiton pour la Réhabilitation Minière",
    excerpt:
      "Signature d'un accord de partenariat pour accompagner les communautés affectées par l'exploitation minière et réhabiliter les sites.",
    category: "Secteur Minier",
    author: "Direction Générale",
    date: "25 Février 2024",
    views: 1100,
    image: "/gabon-mining-community-support-environmental-rehab.jpg",
    featured: false,
  },
  {
    id: 5,
    title: "Écotourisme : Nouveau Circuit dans le Parc de Lopé",
    excerpt:
      "Inauguration d'un nouveau circuit écotouristique développé en partenariat avec les communautés locales du Parc National de Lopé.",
    category: "Tourisme",
    author: "Équipe Tourisme",
    date: "18 Février 2024",
    views: 520,
    image: "/gabon-lope-national-park-ecotourism-community-guid.jpg",
    featured: false,
  },
]

const categories = ["Tous", "Agriculture", "Aquaculture", "Environnement", "Tourisme", "Secteur Minier"]

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-primary via-secondary to-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-slide-in-up">Actualités</h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto">
              Suivez nos dernières actions et réalisations pour le développement durable au Gabon
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input placeholder="Rechercher un article..." className="pl-10" />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={category === "Tous" ? "default" : "outline"}
                  size="sm"
                  className="hover:scale-105 transition-transform"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8">Article à la Une</h2>
          {newsArticles
            .filter((article) => article.featured)
            .map((article) => (
              <Card key={article.id} className="overflow-hidden hover:shadow-2xl transition-shadow">
                <div className="grid lg:grid-cols-2">
                  <div className="relative">
                    <img
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      className="w-full h-full object-cover min-h-[300px]"
                    />
                    <Badge className="absolute top-4 left-4 bg-accent">À la Une</Badge>
                  </div>
                  <div className="p-8 flex flex-col justify-center">
                    <Badge variant="outline" className="w-fit mb-4">
                      {article.category}
                    </Badge>
                    <h3 className="text-2xl font-bold mb-4">{article.title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{article.excerpt}</p>
                    <div className="flex items-center justify-between mb-6 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                          <User className="w-4 h-4 mr-1" />
                          {article.author}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {article.date}
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Eye className="w-4 h-4 mr-1" />
                        {article.views}
                      </div>
                    </div>
                    <Button className="w-fit group">
                      Lire l'article complet
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
        </div>
      </section>

      {/* Recent Articles */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8">Articles Récents</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsArticles
              .filter((article) => !article.featured)
              .map((article) => (
                <Card key={article.id} className="hover:shadow-lg transition-shadow group">
                  <div className="relative">
                    <img
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge variant="secondary" className="absolute top-4 left-4">
                      {article.category}
                    </Badge>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg line-clamp-2">{article.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 line-clamp-3">{article.excerpt}</p>
                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {article.date}
                      </div>
                      <div className="flex items-center">
                        <Eye className="w-4 h-4 mr-1" />
                        {article.views}
                      </div>
                    </div>
                    <Button variant="outline" className="w-full bg-transparent">
                      Lire la suite
                    </Button>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Card className="bg-gradient-to-r from-primary/5 to-secondary/5">
            <CardHeader>
              <CardTitle className="text-2xl">Restez Informé</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-6">
                Abonnez-vous à notre newsletter pour recevoir nos dernières actualités et ne rien manquer de nos
                actions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input placeholder="Votre adresse email" className="flex-1" />
                <Button>S'abonner</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
