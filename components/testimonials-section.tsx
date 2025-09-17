"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    id: 1,
    name: "Dr. Marie NZAMBA",
    role: "Directrice Régionale FAO",
    organization: "Organisation des Nations Unies",
    content:
      "World Promus Gabon est un partenaire exceptionnel. Leur expertise en développement rural et leur approche communautaire ont permis de transformer la vie de milliers de familles gabonaises.",
    avatar: "/placeholder.svg?height=80&width=80",
    rating: 5,
    project: "Programme Agriculture Durable",
  },
  {
    id: 2,
    name: "Jean-Claude OBAME",
    role: "Président Coopérative Agricole",
    organization: "Coopérative de l'Estuaire",
    content:
      "Grâce à World Promus, notre production a augmenté de 40% et nous maîtrisons maintenant les techniques modernes d'agriculture. Nos revenus ont considérablement amélioré.",
    avatar: "/placeholder.svg?height=80&width=80",
    rating: 5,
    project: "Formation Agricole",
  },
  {
    id: 3,
    name: "Sarah JOHNSON",
    role: "Coordinatrice Programmes",
    organization: "PNUD Gabon",
    content:
      "L'approche holistique de World Promus, combinant développement économique et protection environnementale, en fait un acteur incontournable du développement durable au Gabon.",
    avatar: "/placeholder.svg?height=80&width=80",
    rating: 5,
    project: "Conservation Biodiversité",
  },
  {
    id: 4,
    name: "Pierre MOUNDOUNGA",
    role: "Pêcheur Artisanal",
    organization: "Communauté de Port-Gentil",
    content:
      "Les formations de World Promus nous ont appris des techniques de pêche respectueuses de l'environnement. Nos prises sont meilleures et durables pour l'avenir de nos enfants.",
    avatar: "/placeholder.svg?height=80&width=80",
    rating: 5,
    project: "Pêche Durable",
  },
  {
    id: 5,
    name: "Dr. Emmanuel KOUMBA",
    role: "Chercheur Environnement",
    organization: "Université Omar Bongo",
    content:
      "La collaboration avec World Promus enrichit nos recherches. Leur connaissance du terrain et leur réseau communautaire sont des atouts précieux pour nos études d'impact.",
    avatar: "/placeholder.svg?height=80&width=80",
    rating: 5,
    project: "Recherche Collaborative",
  },
  {
    id: 6,
    name: "Fatima AL-RASHID",
    role: "Représentante Régionale",
    organization: "Banque Africaine de Développement",
    content:
      "World Promus démontre une capacité remarquable à mobiliser les communautés et à générer des résultats mesurables. Un partenaire de confiance pour nos investissements.",
    avatar: "/placeholder.svg?height=80&width=80",
    rating: 5,
    project: "Financement Projets",
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [isAutoPlaying])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const currentTestimonial = testimonials[currentIndex]

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-40 h-40 bg-primary rounded-full animate-float" />
        <div
          className="absolute bottom-20 right-20 w-32 h-32 bg-secondary rounded-full animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 w-24 h-24 bg-accent rounded-full animate-float"
          style={{ animationDelay: "4s" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Témoignages de nos Partenaires
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Découvrez ce que disent nos partenaires et bénéficiaires de notre travail
          </p>
        </div>

        <div className="relative">
          {/* Main Testimonial */}
          <Card className="max-w-4xl mx-auto bg-card/80 backdrop-blur-sm border-2 border-primary/20 shadow-2xl animate-scale-in">
            <CardContent className="p-8 md:p-12">
              <div className="flex items-center justify-center mb-8">
                <Quote className="w-12 h-12 text-primary/30" />
              </div>

              <blockquote className="text-xl md:text-2xl text-center text-foreground mb-8 font-medium leading-relaxed text-pretty">
                "{currentTestimonial.content}"
              </blockquote>

              <div className="flex items-center justify-center mb-6">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-accent fill-current" />
                ))}
              </div>

              <div className="flex items-center justify-center space-x-4">
                <Avatar className="w-16 h-16 border-2 border-primary/20">
                  <AvatarImage src={currentTestimonial.avatar || "/placeholder.svg"} alt={currentTestimonial.name} />
                  <AvatarFallback className="bg-primary text-white text-lg">
                    {currentTestimonial.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>

                <div className="text-center">
                  <h4 className="text-lg font-bold text-foreground">{currentTestimonial.name}</h4>
                  <p className="text-muted-foreground">{currentTestimonial.role}</p>
                  <p className="text-sm text-primary font-medium">{currentTestimonial.organization}</p>
                  <p className="text-xs text-muted-foreground mt-1">Projet: {currentTestimonial.project}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <div className="flex justify-center items-center space-x-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prevTestimonial}
              className="rounded-full hover:bg-primary hover:text-white transition-colors bg-transparent"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>

            {/* Indicators */}
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "bg-primary scale-125"
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  onClick={() => {
                    setCurrentIndex(index)
                    setIsAutoPlaying(false)
                  }}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={nextTestimonial}
              className="rounded-full hover:bg-primary hover:text-white transition-colors bg-transparent"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Thumbnail Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            {testimonials.slice(0, 3).map((testimonial, index) => (
              <Card
                key={testimonial.id}
                className={`cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                  testimonial.id === currentTestimonial.id ? "ring-2 ring-primary" : ""
                }`}
                onClick={() => {
                  setCurrentIndex(testimonials.findIndex((t) => t.id === testimonial.id))
                  setIsAutoPlaying(false)
                }}
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                      <AvatarFallback className="bg-secondary text-white text-sm">
                        {testimonial.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h5 className="font-semibold text-foreground text-sm">{testimonial.name}</h5>
                      <p className="text-xs text-muted-foreground">{testimonial.organization}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-3">"{testimonial.content}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
