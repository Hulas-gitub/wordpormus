"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Users, Heart, Handshake, Mail } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary to-secondary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full animate-float" />
        <div
          className="absolute bottom-10 right-10 w-24 h-24 bg-white rounded-full animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 left-1/4 w-16 h-16 bg-white rounded-full animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-balance">Rejoignez Notre Mission</h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto text-pretty">
            Ensemble, construisons un avenir durable pour le Gabon
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Become Member */}
          <Card className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-white/95 backdrop-blur-sm animate-scale-in">
            <CardContent className="p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <Users className="w-8 h-8 text-primary group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Devenir Membre</h3>
              <p className="text-muted-foreground mb-6">
                Rejoignez notre équipe de bénévoles et contribuez directement à nos projets de développement durable.
              </p>
              <Button className="w-full bg-primary hover:bg-primary/90 text-white group">
                Adhérer Maintenant
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>

          {/* Support Us */}
          <Card
            className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-white/95 backdrop-blur-sm animate-scale-in"
            style={{ animationDelay: "0.1s" }}
          >
            <CardContent className="p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary/10 rounded-2xl mb-6 group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                <Heart className="w-8 h-8 text-secondary group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Nous Soutenir</h3>
              <p className="text-muted-foreground mb-6">
                Soutenez nos actions par un don ou en parrainant un projet spécifique dans nos domaines d'intervention.
              </p>
              <Button
                variant="outline"
                className="w-full border-secondary text-secondary hover:bg-secondary hover:text-white group bg-transparent"
              >
                Faire un Don
                <Heart className="ml-2 w-4 h-4 group-hover:scale-110 transition-transform" />
              </Button>
            </CardContent>
          </Card>

          {/* Partner With Us */}
          <Card
            className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-white/95 backdrop-blur-sm animate-scale-in"
            style={{ animationDelay: "0.2s" }}
          >
            <CardContent className="p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-2xl mb-6 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                <Handshake className="w-8 h-8 text-accent group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Partenariat</h3>
              <p className="text-muted-foreground mb-6">
                Établissons un partenariat stratégique pour maximiser l'impact de nos actions communes.
              </p>
              <Button
                variant="outline"
                className="w-full border-accent text-accent hover:bg-accent hover:text-white group bg-transparent"
              >
                Devenir Partenaire
                <Handshake className="ml-2 w-4 h-4 group-hover:scale-110 transition-transform" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Newsletter Signup */}
        <Card
          className="max-w-2xl mx-auto bg-white/95 backdrop-blur-sm animate-scale-in"
          style={{ animationDelay: "0.3s" }}
        >
          <CardContent className="p-8">
            <div className="text-center mb-6">
              <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-2">Restez Informé</h3>
              <p className="text-muted-foreground">
                Recevez nos dernières actualités et découvrez l'impact de nos projets
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <Button className="bg-primary hover:bg-primary/90 text-white px-8 py-3 whitespace-nowrap">
                S'abonner
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>

            <p className="text-xs text-muted-foreground text-center mt-4">
              En vous abonnant, vous acceptez de recevoir nos communications. Vous pouvez vous désabonner à tout moment.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
