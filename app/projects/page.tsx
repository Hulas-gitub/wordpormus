import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { MapPin, Calendar, Users, DollarSign, CheckCircle, Clock } from "lucide-react"
import Link from "next/link"

const currentProjects = [
  {
    title: "Programme d'Aquaculture Communautaire",
    location: "Province de l'Estuaire",
    progress: 75,
    budget: "250,000 €",
    beneficiaries: 500,
    startDate: "Jan 2024",
    endDate: "Déc 2024",
    status: "En cours",
    image: "/gabon-aquaculture-fish-farming-community-project.jpg",
  },
  {
    title: "Reforestation des Zones Dégradées",
    location: "Province du Woleu-Ntem",
    progress: 60,
    budget: "180,000 €",
    beneficiaries: 1200,
    startDate: "Mar 2024",
    endDate: "Mar 2025",
    status: "En cours",
    image: "/gabon-reforestation-environmental-restoration-proj.jpg",
  },
  {
    title: "Formation Agricole Moderne",
    location: "Province du Moyen-Ogooué",
    progress: 90,
    budget: "120,000 €",
    beneficiaries: 300,
    startDate: "Sep 2023",
    endDate: "Sep 2024",
    status: "Finalisation",
    image: "/gabon-modern-agriculture-training-farmers.jpg",
  },
]

const completedProjects = [
  {
    title: "Centre de Formation Piscicole",
    location: "Libreville",
    budget: "300,000 €",
    beneficiaries: 800,
    completedDate: "Déc 2023",
    impact: "15 bassins construits, 200 pisciculteurs formés",
    image: "/gabon-fish-farming-training-center-completed-proje.jpg",
  },
  {
    title: "Écotourisme Communautaire Lopé",
    location: "Parc National de Lopé",
    budget: "150,000 €",
    beneficiaries: 400,
    completedDate: "Oct 2023",
    impact: "20 guides formés, 5 circuits créés",
    image: "/gabon-lope-national-park-ecotourism-community-guid.jpg",
  },
]

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-primary via-secondary to-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-slide-in-up">Nos Projets</h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto">
              Des initiatives concrètes pour transformer les communautés gabonaises
            </p>
          </div>
        </div>
      </section>

      {/* Current Projects */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold">Projets en Cours</h2>
            <Link href="/projects/current">
              <Button variant="outline">Voir tous</Button>
            </Link>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {currentProjects.map((project, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <Badge
                    className="absolute top-4 right-4"
                    variant={project.status === "En cours" ? "default" : "secondary"}
                  >
                    <Clock className="w-3 h-3 mr-1" />
                    {project.status}
                  </Badge>
                </div>

                <CardHeader>
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 mr-1" />
                    {project.location}
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Progression</span>
                        <span>{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} className="h-2" />
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center">
                        <DollarSign className="w-4 h-4 mr-1 text-muted-foreground" />
                        {project.budget}
                      </div>
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-1 text-muted-foreground" />
                        {project.beneficiaries}
                      </div>
                    </div>

                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{project.startDate}</span>
                      <span>{project.endDate}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Completed Projects */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold">Projets Réalisés</h2>
            <Link href="/projects/completed">
              <Button variant="outline">Voir tous</Button>
            </Link>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {completedProjects.map((project, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <div className="grid md:grid-cols-2">
                  <div className="relative">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover rounded-l-lg"
                    />
                    <Badge className="absolute top-4 right-4 bg-green-500">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Terminé
                    </Badge>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <div className="flex items-center text-sm text-muted-foreground mb-4">
                      <MapPin className="w-4 h-4 mr-1" />
                      {project.location}
                    </div>

                    <div className="space-y-3 text-sm">
                      <div className="flex items-center">
                        <DollarSign className="w-4 h-4 mr-2 text-muted-foreground" />
                        Budget: {project.budget}
                      </div>
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-2 text-muted-foreground" />
                        {project.beneficiaries} bénéficiaires
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2 text-muted-foreground" />
                        Terminé en {project.completedDate}
                      </div>
                    </div>

                    <div className="mt-4 p-3 bg-green-50 rounded-lg">
                      <p className="text-sm text-green-800 font-medium">Impact:</p>
                      <p className="text-sm text-green-700">{project.impact}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
