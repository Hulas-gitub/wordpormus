"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Mail, Facebook, Twitter, Linkedin, Youtube, Leaf, ArrowUp, ExternalLink } from "lucide-react"

const footerSections = {
  about: {
    title: "À Propos",
    links: [
      { name: "Présentation", href: "/about/presentation" },
      { name: "Historique", href: "/about/history" },
      { name: "Équipe", href: "/about/team" },
      { name: "Rapports Annuels", href: "/reports" },
    ],
  },
  actions: {
    title: "Nos Actions",
    links: [
      { name: "Agriculture", href: "/actions/agriculture" },
      { name: "Pêche Artisanale", href: "/actions/peche" },
      { name: "Environnement", href: "/actions/environnement" },
      { name: "Tourisme Durable", href: "/actions/tourisme" },
      { name: "Secteur Minier", href: "/actions/minier" },
    ],
  },
  resources: {
    title: "Ressources",
    links: [
      { name: "Projets", href: "/projects" },
      { name: "Actualités", href: "/news" },
      { name: "Galerie", href: "/gallery" },
      { name: "Publications", href: "/publications" },
    ],
  },
  engage: {
    title: "S'Engager",
    links: [
      { name: "Adhésion", href: "/membership" },
      { name: "Bénévolat", href: "/volunteer" },
      { name: "Partenariat", href: "/partnership" },
      { name: "Forum", href: "/forum" },
    ],
  },
}

const socialLinks = [
  { name: "Facebook", icon: Facebook, href: "#", color: "hover:text-blue-600" },
  { name: "Twitter", icon: Twitter, href: "#", color: "hover:text-sky-500" },
  { name: "LinkedIn", icon: Linkedin, href: "#", color: "hover:text-blue-700" },
  { name: "YouTube", icon: Youtube, href: "#", color: "hover:text-red-600" },
]

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" })
}

export function Footer() {
  return (
    <footer className="bg-card border-t border-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">World Promus</h3>
                  <p className="text-sm text-muted-foreground">Gabon</p>
                </div>
              </div>

              <p className="text-muted-foreground mb-6 text-pretty">
                Depuis 1995, World Promus Gabon œuvre pour un développement durable et inclusif, accompagnant les
                communautés vers l'autonomie et la prospérité.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-sm">
                  <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">Libreville, Gabon</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">+241 XX XX XX XX</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">contact@worldpromus.ga</span>
                </div>
              </div>
            </div>

            {/* Footer Links */}
            {Object.entries(footerSections).map(([key, section]) => (
              <div key={key}>
                <h4 className="text-lg font-semibold text-foreground mb-4">{section.title}</h4>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm flex items-center group"
                      >
                        {link.name}
                        <ExternalLink className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-sm text-muted-foreground">
              <p>© 2024 World Promus Gabon. Tous droits réservés.</p>
              <p className="mt-1">
                Développé par <span className="text-primary font-medium">DJYEMBI Hulas</span>
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  className={`text-muted-foreground ${social.color} transition-colors duration-200`}
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </Link>
              ))}
            </div>

            {/* Legal Links */}
            <div className="flex items-center space-x-4 text-sm">
              <Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
                Confidentialité
              </Link>
              <span className="text-muted-foreground">•</span>
              <Link href="/terms" className="text-muted-foreground hover:text-primary transition-colors">
                Conditions
              </Link>
              <span className="text-muted-foreground">•</span>
              <Link href="/cookies" className="text-muted-foreground hover:text-primary transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <Button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse-glow z-40"
        size="icon"
      >
        <ArrowUp className="w-5 h-5" />
      </Button>
    </footer>
  )
}
