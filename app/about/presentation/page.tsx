import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Users, Award } from "lucide-react"

export default function PresentationPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-6">Présentation de World Promus Gabon</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Une organisation gabonaise au service du développement durable depuis trois décennies
            </p>
          </div>

          {/* Founder Section */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div>
              <img
                src="/sylvestre-ndembi-makanga-founder-president-world-p.png"
                alt="Sylvestre NDEMBI MAKANGA"
                className="w-full rounded-xl shadow-lg"
              />
            </div>
            <div className="flex flex-col justify-center">
              <h2 className="text-3xl font-bold mb-6">Sylvestre NDEMBI MAKANGA</h2>
              <p className="text-lg mb-4">Président Fondateur</p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Visionnaire et leader engagé, Sylvestre NDEMBI MAKANGA a fondé World Promus Gabon en 1995 avec la
                conviction que le développement durable est la clé de l'avenir du Gabon. Fort de son expertise en
                développement rural et de sa connaissance approfondie des réalités gabonaises, il a su bâtir une
                organisation reconnue nationalement et internationalement.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Développement Rural</Badge>
                <Badge variant="secondary">Leadership</Badge>
                <Badge variant="secondary">Innovation</Badge>
              </div>
            </div>
          </div>

          {/* Key Facts */}
          <div className="grid md:grid-cols-4 gap-6 mb-16">
            {[
              { icon: Calendar, label: "Création", value: "1995" },
              { icon: MapPin, label: "Siège", value: "Libreville" },
              { icon: Users, label: "Bénéficiaires", value: "50,000+" },
              { icon: Award, label: "Projets", value: "150+" },
            ].map((stat, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <stat.icon className="w-8 h-8 mx-auto text-primary mb-2" />
                  <CardTitle className="text-2xl">{stat.value}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Recognition */}
          <Card className="bg-gradient-to-r from-primary/5 to-secondary/5">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Reconnaissance Officielle</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-lg mb-6">
                World Promus Gabon est officiellement reconnue par l'État gabonais et bénéficie du statut consultatif
                auprès de plusieurs institutions nationales et internationales.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Badge variant="outline" className="text-lg px-4 py-2">
                  ONG Reconnue
                </Badge>
                <Badge variant="outline" className="text-lg px-4 py-2">
                  Statut Consultatif
                </Badge>
                <Badge variant="outline" className="text-lg px-4 py-2">
                  Partenaire Officiel
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
