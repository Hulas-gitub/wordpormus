import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Calendar, Award, Target, Eye, Heart } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-primary via-secondary to-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-slide-in-up">À Propos de World Promus Gabon</h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto">
              30 ans d'engagement pour un développement durable au Gabon
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="text-lg px-6 py-2">
                <Calendar className="w-5 h-5 mr-2" />
                Depuis 1995
              </Badge>
              <Badge variant="secondary" className="text-lg px-6 py-2">
                <Users className="w-5 h-5 mr-2" />
                50,000+ Bénéficiaires
              </Badge>
              <Badge variant="secondary" className="text-lg px-6 py-2">
                <Award className="w-5 h-5 mr-2" />
                150+ Projets
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="border-2 border-primary/20 hover:border-primary/40 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Target className="w-8 h-8 mr-3 text-primary" />
                  Notre Mission
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg leading-relaxed">
                  Promouvoir un développement durable et inclusif au Gabon à travers des actions concrètes dans
                  l'agriculture, la pêche artisanale, la protection de l'environnement, le tourisme durable et
                  l'accompagnement des communautés dans le secteur minier.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-secondary/20 hover:border-secondary/40 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Eye className="w-8 h-8 mr-3 text-secondary" />
                  Notre Vision
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg leading-relaxed">
                  Être l'organisation de référence au Gabon pour le développement durable, en créant un impact positif
                  et mesurable sur les communautés rurales et l'environnement, tout en favorisant l'autonomisation
                  économique.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-8">Découvrez notre histoire</h2>
          <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl">
            <img
              src="/world-promus-gabon-institutional-video-thumbnail-w.jpg"
              alt="Vidéo institutionnelle World Promus Gabon"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Regarder la vidéo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Nos Valeurs</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Engagement",
                description: "Un dévouement total envers les communautés que nous servons",
              },
              {
                icon: Users,
                title: "Collaboration",
                description: "Travailler ensemble pour des solutions durables et inclusives",
              },
              {
                icon: Award,
                title: "Excellence",
                description: "Viser l'excellence dans tous nos projets et interventions",
              },
            ].map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <value.icon className="w-12 h-12 mx-auto text-primary mb-4" />
                  <CardTitle>{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
