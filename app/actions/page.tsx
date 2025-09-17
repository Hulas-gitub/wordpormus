import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tractor, Fish, Leaf, Mountain, Pickaxe, ArrowRight } from "lucide-react"
import Link from "next/link"

const actions = [
  {
    icon: Tractor,
    title: "Secteur Agricole",
    description:
      "Formation des agriculteurs, amélioration des techniques de production, soutien aux coopératives agricoles",
    href: "/actions/agriculture",
    color: "from-green-500 to-emerald-600",
    stats: "25+ projets agricoles",
    image: "/gabon-agriculture-farming-training-community-devel.jpg",
  },
  {
    icon: Fish,
    title: "Pêche Artisanale & Aquaculture",
    description: "Développement de l'aquaculture, formation des pêcheurs, amélioration des techniques de pêche",
    href: "/actions/peche",
    color: "from-blue-500 to-cyan-600",
    stats: "15+ communautés de pêcheurs",
    image: "/gabon-artisanal-fishing-aquaculture-community-trai.jpg",
  },
  {
    icon: Leaf,
    title: "Environnement & Biodiversité",
    description: "Conservation de la biodiversité, éducation environnementale, protection des écosystèmes",
    href: "/actions/environnement",
    color: "from-emerald-500 to-green-600",
    stats: "30+ espèces protégées",
    image: "/gabon-rainforest-biodiversity-conservation-environ.jpg",
  },
  {
    icon: Mountain,
    title: "Tourisme Durable",
    description: "Développement de l'écotourisme, formation des guides locaux, valorisation du patrimoine",
    href: "/actions/tourisme",
    color: "from-orange-500 to-red-600",
    stats: "10+ sites touristiques",
    image: "/gabon-ecotourism-sustainable-tourism-local-guides.jpg",
  },
  {
    icon: Pickaxe,
    title: "Secteur Minier",
    description: "Accompagnement des communautés, études d'impact, réhabilitation des sites miniers",
    href: "/actions/minier",
    color: "from-gray-500 to-slate-600",
    stats: "5+ partenariats industriels",
    image: "/gabon-mining-community-support-environmental-rehab.jpg",
  },
]

export default function ActionsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-primary via-secondary to-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-slide-in-up">Nos Domaines d'Action</h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto">
              Cinq secteurs stratégiques pour un développement durable au Gabon
            </p>
          </div>
        </div>
      </section>

      {/* Actions Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {actions.map((action, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-300 overflow-hidden">
                <div className="relative">
                  <img
                    src={action.image || "/placeholder.svg"}
                    alt={action.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-r ${action.color} opacity-80`} />
                  <div className="absolute top-4 left-4">
                    <action.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary">{action.stats}</Badge>
                  </div>
                </div>

                <CardHeader>
                  <CardTitle className="text-xl">{action.title}</CardTitle>
                </CardHeader>

                <CardContent>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{action.description}</p>
                  <Link href={action.href}>
                    <Button className="w-full group">
                      En savoir plus
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-8">Notre Impact Global</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { value: "50,000+", label: "Bénéficiaires directs" },
              { value: "150+", label: "Projets réalisés" },
              { value: "30", label: "Années d'expérience" },
              { value: "25+", label: "Partenaires actifs" },
            ].map((stat, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-lg">
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
