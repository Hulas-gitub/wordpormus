import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Users, Heart, Briefcase, GraduationCap, Upload, CheckCircle } from "lucide-react"

const membershipTypes = [
  {
    type: "Bénévole",
    icon: Heart,
    description: "Participez à nos actions sur le terrain et contribuez directement à nos missions",
    requirements: ["Motivation forte", "Disponibilité", "Esprit d'équipe"],
    benefits: ["Formation gratuite", "Certificats", "Réseau professionnel"],
  },
  {
    type: "Expert",
    icon: GraduationCap,
    description: "Partagez votre expertise technique dans votre domaine de compétence",
    requirements: ["Diplôme/Expérience", "Expertise technique", "Pédagogie"],
    benefits: ["Missions rémunérées", "Développement professionnel", "Impact direct"],
  },
  {
    type: "Partenaire",
    icon: Briefcase,
    description: "Établissez un partenariat stratégique avec notre organisation",
    requirements: ["Structure légale", "Valeurs partagées", "Ressources"],
    benefits: ["Collaboration long terme", "Visibilité", "Impact amplifié"],
  },
]

export default function MembershipPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-primary via-secondary to-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-slide-in-up">Rejoignez-Nous</h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto">
              Participez à notre mission pour un développement durable au Gabon
            </p>
            <div className="flex justify-center">
              <Badge variant="secondary" className="text-lg px-6 py-2">
                <Users className="w-5 h-5 mr-2" />
                Plus de 200 membres actifs
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Membership Types */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Types d'Adhésion</h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {membershipTypes.map((membership, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <membership.icon className="w-12 h-12 mx-auto text-primary mb-4" />
                  <CardTitle className="text-xl">{membership.type}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6 text-center">{membership.description}</p>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Prérequis :</h4>
                      <ul className="space-y-1">
                        {membership.requirements.map((req, idx) => (
                          <li key={idx} className="flex items-center text-sm">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2">Avantages :</h4>
                      <ul className="space-y-1">
                        {membership.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-center text-sm">
                            <CheckCircle className="w-4 h-4 text-blue-500 mr-2 flex-shrink-0" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-center">Formulaire d'Adhésion</CardTitle>
              <p className="text-center text-muted-foreground">
                Remplissez ce formulaire pour rejoindre World Promus Gabon
              </p>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                {/* Personal Information */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">Prénom *</Label>
                    <Input id="firstName" placeholder="Votre prénom" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Nom *</Label>
                    <Input id="lastName" placeholder="Votre nom" required />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" type="email" placeholder="votre@email.com" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Téléphone *</Label>
                    <Input id="phone" placeholder="+241 XX XX XX XX" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Adresse</Label>
                  <Input id="address" placeholder="Votre adresse complète" />
                </div>

                {/* Membership Type */}
                <div className="space-y-2">
                  <Label htmlFor="membershipType">Type d'adhésion *</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Choisissez votre type d'adhésion" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="volunteer">Bénévole</SelectItem>
                      <SelectItem value="expert">Expert</SelectItem>
                      <SelectItem value="partner">Partenaire</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Areas of Interest */}
                <div className="space-y-2">
                  <Label>Domaines d'intérêt *</Label>
                  <div className="grid md:grid-cols-2 gap-4">
                    {["Agriculture", "Aquaculture", "Environnement", "Tourisme", "Secteur Minier", "Formation"].map(
                      (domain) => (
                        <div key={domain} className="flex items-center space-x-2">
                          <Checkbox id={domain} />
                          <Label htmlFor={domain} className="text-sm">
                            {domain}
                          </Label>
                        </div>
                      ),
                    )}
                  </div>
                </div>

                {/* Experience and Skills */}
                <div className="space-y-2">
                  <Label htmlFor="experience">Expérience et Compétences</Label>
                  <Textarea
                    id="experience"
                    placeholder="Décrivez votre expérience professionnelle et vos compétences pertinentes..."
                    rows={4}
                  />
                </div>

                {/* Motivation */}
                <div className="space-y-2">
                  <Label htmlFor="motivation">Motivation *</Label>
                  <Textarea
                    id="motivation"
                    placeholder="Expliquez pourquoi vous souhaitez rejoindre World Promus Gabon..."
                    rows={4}
                    required
                  />
                </div>

                {/* File Upload */}
                <div className="space-y-2">
                  <Label htmlFor="cv">CV (optionnel)</Label>
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                    <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground mb-2">
                      Glissez votre CV ici ou cliquez pour sélectionner
                    </p>
                    <Button variant="outline" size="sm">
                      Choisir un fichier
                    </Button>
                  </div>
                </div>

                {/* Terms and Conditions */}
                <div className="flex items-center space-x-2">
                  <Checkbox id="terms" required />
                  <Label htmlFor="terms" className="text-sm">
                    J'accepte les conditions d'adhésion et la politique de confidentialité *
                  </Label>
                </div>

                {/* Submit Button */}
                <Button type="submit" className="w-full" size="lg">
                  Soumettre ma candidature
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Processus d'Adhésion</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Candidature", description: "Soumettez votre formulaire d'adhésion" },
              { step: "2", title: "Évaluation", description: "Examen de votre candidature par notre équipe" },
              { step: "3", title: "Entretien", description: "Entretien avec un responsable (si nécessaire)" },
              { step: "4", title: "Intégration", description: "Accueil et formation d'intégration" },
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {process.step}
                </div>
                <h3 className="text-lg font-semibold mb-2">{process.title}</h3>
                <p className="text-muted-foreground text-sm">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
