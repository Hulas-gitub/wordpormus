"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Play, ArrowRight, Users, Target, Award, X } from "lucide-react"

const heroSlides = [
  {
    title: "30 Ans d'Excellence",
    subtitle: "Au Service du Développement Durable",
    description: "Depuis 1995, World Promus Gabon œuvre pour un développement inclusif et durable au Gabon.",
    image: "/agriculture-gabon-development.jpg",
    cta: "Découvrir nos Actions",
  },
  {
    title: "Agriculture Durable",
    subtitle: "Nourrir l'Avenir",
    description:
      "Accompagnement des communautés rurales vers une agriculture moderne et respectueuse de l'environnement.",
    image: "/sustainable-agriculture-africa.jpg",
    cta: "Nos Projets Agricoles",
  },
  {
    title: "Protection Environnementale",
    subtitle: "Préserver la Biodiversité",
    description: "Conservation des écosystèmes gabonais et sensibilisation aux enjeux environnementaux.",
    image: "/gabon-forest-conservation.jpg",
    cta: "Actions Environnementales",
  },
]

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Slides */}
      {heroSlides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/60 to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-slide-in-up">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 text-balance">
            {heroSlides[currentSlide].title}
          </h1>
          <h2 className="text-xl md:text-2xl lg:text-3xl text-white/90 mb-8 text-balance">
            {heroSlides[currentSlide].subtitle}
          </h2>
          <p className="text-lg md:text-xl text-white/80 mb-12 max-w-3xl mx-auto text-pretty">
            {heroSlides[currentSlide].description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-white px-8 py-4 text-lg font-semibold group animate-pulse-glow"
            >
              {heroSlides[currentSlide].cta}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg group bg-transparent"
              onClick={() => setIsVideoPlaying(true)}
            >
              <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
              Voir la Vidéo
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 animate-slide-in-up">
          <div className="text-center group">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4 group-hover:bg-accent transition-colors duration-300">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-white mb-2">30+</h3>
            <p className="text-white/80">Années d'Expérience</p>
          </div>

          <div className="text-center group">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4 group-hover:bg-secondary transition-colors duration-300">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-white mb-2">150+</h3>
            <p className="text-white/80">Projets Réalisés</p>
          </div>

          <div className="text-center group">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4 group-hover:bg-primary transition-colors duration-300">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-white mb-2">50K+</h3>
            <p className="text-white/80">Bénéficiaires</p>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-white scale-125" : "bg-white/50 hover:bg-white/75"
            }`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>

      {/* Video Modal */}
      {isVideoPlaying && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl aspect-video bg-black rounded-lg overflow-hidden">
            <button
              className="absolute top-4 right-4 text-white hover:text-accent transition-colors z-10"
              onClick={() => setIsVideoPlaying(false)}
            >
              <X className="w-8 h-8" />
            </button>
            <div className="w-full h-full flex items-center justify-center text-white">
              <div className="text-center">
                <Play className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>Vidéo de présentation World Promus Gabon</p>
                <p className="text-sm text-white/60 mt-2">(Vidéo à intégrer)</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
