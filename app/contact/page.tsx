import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    title: "Adresse",
    details: ["Libreville, Gabon", "BP 1234 Libreville"],
    color: "text-primary",
  },
  {
    icon: Phone,
    title: "Téléphone",
    details: ["+241 01 XX XX XX", "+241 06 XX XX XX"],
    color: "text-secondary",
  },
  {
    icon: Mail,
    title: "Email",
    details: ["contact@worldpromus.ga", "info@worldpromus.ga"],
    color: "text-accent",
  },
  {
    icon: Clock,
    title: "Horaires",
    details: ["Lun - Ven: 8h00 - 17h00", "Sam: 8h00 - 12h00"],
    color: "text-muted-foreground",
  },
]

const departments = [
  { value: "general", label: "Demande générale" },
  { value: "agriculture", label: "Agriculture" },
  { value: "aquaculture", label: "Aquaculture" },
  { value: "environment", label: "Environnement" },
  { value: "tourism", label: "Tourisme" },
  { value: "mining", label: "Secteur Minier" },
  { value: "partnership", label: "Partenariat" },
  { value: "media", label: "Presse & Médias" },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-primary via-secondary to-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-slide-in-up">Contactez-Nous</h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto">
              Nous sommes là pour répondre à vos questions et explorer les opportunités de collaboration
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <info.icon className={`w-8 h-8 mx-auto mb-2 ${info.color}`} />
                  <CardTitle className="text-lg">{info.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-muted-foreground">
                      {detail}
                    </p>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Envoyez-nous un message</CardTitle>
                <p className="text-muted-foreground">
                  Remplissez ce formulaire et nous vous répondrons dans les plus brefs délais
                </p>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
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
                      <Label htmlFor="phone">Téléphone</Label>
                      <Input id="phone" placeholder="+241 XX XX XX XX" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="organization">Organisation</Label>
                    <Input id="organization" placeholder="Nom de votre organisation (optionnel)" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="department">Département concerné *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Choisissez le département" />
                      </SelectTrigger>
                      <SelectContent>
                        {departments.map((dept) => (
                          <SelectItem key={dept.value} value={dept.value}>
                            {dept.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Sujet *</Label>
                    <Input id="subject" placeholder="Objet de votre message" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea id="message" placeholder="Décrivez votre demande en détail..." rows={6} required />
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    <Send className="w-4 h-4 mr-2" />
                    Envoyer le message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Map and Office Info */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Notre Localisation</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video bg-muted rounded-lg flex items-center justify-center mb-4">
                    <div className="text-center">
                      <MapPin className="w-12 h-12 mx-auto text-muted-foreground mb-2" />
                      <p className="text-muted-foreground">Carte interactive</p>
                      <p className="text-sm text-muted-foreground">Libreville, Gabon</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <p>
                      <strong>Adresse :</strong> Libreville, Gabon
                    </p>
                    <p>
                      <strong>Code Postal :</strong> BP 1234
                    </p>
                    <p>
                      <strong>Quartier :</strong> Centre-ville
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Équipe par Domaine</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { domain: "Agriculture", contact: "agriculture@worldpromus.ga" },
                      { domain: "Aquaculture", contact: "aquaculture@worldpromus.ga" },
                      { domain: "Environnement", contact: "environnement@worldpromus.ga" },
                      { domain: "Partenariats", contact: "partenariats@worldpromus.ga" },
                    ].map((team, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center py-2 border-b border-border last:border-0"
                      >
                        <span className="font-medium">{team.domain}</span>
                        <span className="text-sm text-muted-foreground">{team.contact}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Questions Fréquentes</h2>
          <div className="space-y-6">
            {[
              {
                question: "Comment puis-je devenir partenaire de World Promus Gabon ?",
                answer:
                  "Contactez notre équipe partenariats à partenariats@worldpromus.ga ou utilisez le formulaire ci-dessus en sélectionnant 'Partenariat'.",
              },
              {
                question: "Proposez-vous des stages ou des emplois ?",
                answer:
                  "Oui, nous accueillons régulièrement des stagiaires et recrutons selon nos besoins. Consultez notre page Adhésion ou contactez-nous directement.",
              },
              {
                question: "Comment puis-je soutenir vos actions ?",
                answer:
                  "Vous pouvez nous soutenir en devenant membre, en faisant un don, ou en participant à nos projets comme bénévole.",
              },
            ].map((faq, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{faq.answer}</p>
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
