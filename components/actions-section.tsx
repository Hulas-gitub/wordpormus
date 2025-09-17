"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tractor, Fish, Leaf, Mountain, Pickaxe, ArrowRight, Users, TrendingUp, Shield } from "lucide-react"

const actions = [
  {
    id: "agriculture",
    title: "Agriculture Durable",
    icon: Tractor,
    description: "Formation et accompagnement des agriculteurs vers des pratiques durables et productives.",
    image: "/sustainable-agriculture-gabon.jpg",
    stats: { projects: 45, beneficiaries: "15K+", impact: "Productivité +40%" },
    color: "from-green-500 to-emerald-600",
    features: ["Formation technique", "Semences améliorées", "Techniques modernes", "Suivi personnalisé"],
  },
  {
    id: "peche",
    title: "Pêche Artisanale",
    icon: Fish,
    description: "Développement de techniques de pêche durables et formation des communautés côtières.",
    image: "/artisanal-fishing-gabon-coast.jpg",
    stats: { projects: 25, beneficiaries: "8K+", impact: "Revenus +60%" },
    color: "from-blue-500 to-cyan-600",
    features: ["Techniques durables", "Équipements modernes", "Formation sécurité", "Commercialisation"],
  },
  {
    id: "environnement",
    title: "Protection Environnementale",
    icon: Leaf,
    description: "Conservation de la biodiversité et sensibilisation aux enjeux environnementaux.",
    image: "/gabon-rainforest-conservation.jpg",
    stats: { projects: 35, beneficiaries: "20K+", impact: "1000 ha protégés" },
    color: "from-emerald-500 to-green-600",
    features: ["Conservation biodiversité", "Éducation environnementale", "Reboisement", "Écotourisme"],
  },
  {
    id: "tourisme",
    title: "Tourisme Durable",
    icon: Mountain,
    description: "Développement d'un écotourisme respectueux des communautés et de l'environnement.",
    image: "/ecotourism-gabon-nature.jpg",
    stats: { projects: 15, beneficiaries: "5K+", impact: "Emplois créés +200" },
    color: "from-orange-500 to-red-600",
    features: ["Écotourisme communautaire", "Formation guides", "Infrastructures durables", "Promotion locale"],
  },
  {
    id: "minier",
    title: "Secteur Minier",
    icon: Pickaxe,
    description: "Accompagnement des communautés impactées par l'activité minière.",
    image: "/responsible-mining-community-gabon.jpg",
    stats: { projects: 12, beneficiaries: "3K+", impact: "Sites réhabilités" },
    color: "from-gray-500 to-slate-600",
    features: ["Études d'impact", "Réhabilitation sites", "Formation communautés", "Partenariats industriels"],
  },
]

export function ActionsSection() {
  const [activeAction, setActiveAction] = useState(actions[0])

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Nos Domaines d'Action</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Cinq secteurs stratégiques pour un développement durable et inclusif
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Action Tabs */}
          <div className="space-y-4">
            {actions.map((action) => (
              <Card
                key={action.id}
                className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                  activeAction.id === action.id ? "ring-2 ring-primary shadow-lg scale-105" : "hover:scale-102"
                }`}
                onClick={() => setActiveAction(action)}
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${action.color} text-white`}>
                      <action.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground mb-1">{action.title}</h3>
                      <p className="text-sm text-muted-foreground">{action.description}</p>
                    </div>
                    <ArrowRight
                      className={`w-5 h-5 transition-transform ${
                        activeAction.id === action.id ? "rotate-90 text-primary" : "text-muted-foreground"
                      }`}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Active Action Details */}
          <div className="animate-scale-in">
            <div className="relative rounded-2xl overflow-hidden mb-6 group">
              <img
                src={activeAction.image || "/placeholder.svg"}
                alt={activeAction.title}
                className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${activeAction.color} opacity-20`} />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-2xl font-bold text-white mb-2">{activeAction.title}</h3>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-4 bg-card rounded-xl border border-border">
                <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg mx-auto mb-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                </div>
                <div className="text-2xl font-bold text-foreground">{activeAction.stats.projects}</div>
                <div className="text-sm text-muted-foreground">Projets</div>
              </div>
              <div className="text-center p-4 bg-card rounded-xl border border-border">
                <div className="flex items-center justify-center w-10 h-10 bg-secondary/10 rounded-lg mx-auto mb-2">
                  <Users className="w-5 h-5 text-secondary" />
                </div>
                <div className="text-2xl font-bold text-foreground">{activeAction.stats.beneficiaries}</div>
                <div className="text-sm text-muted-foreground">Bénéficiaires</div>
              </div>
              <div className="text-center p-4 bg-card rounded-xl border border-border">
                <div className="flex items-center justify-center w-10 h-10 bg-accent/10 rounded-lg mx-auto mb-2">
                  <Shield className="w-5 h-5 text-accent" />
                </div>
                <div className="text-lg font-bold text-foreground">{activeAction.stats.impact}</div>
                <div className="text-sm text-muted-foreground">Impact</div>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {activeAction.features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-2 p-3 bg-card rounded-lg border border-border hover:bg-primary/5 transition-colors"
                >
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span className="text-sm text-foreground">{feature}</span>
                </div>
              ))}
            </div>

            <Button className="w-full bg-primary hover:bg-primary/90 text-white">
              Découvrir nos Projets {activeAction.title}
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
