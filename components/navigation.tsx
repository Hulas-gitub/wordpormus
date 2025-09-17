"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  Home,
  Info,
  Target,
  FolderOpen,
  Newspaper,
  Camera,
  Users,
  MessageCircle,
  Phone,
  Menu,
  X,
  ChevronDown,
  Leaf,
  Fish,
  Tractor,
  Mountain,
  Pickaxe,
} from "lucide-react"

const navigationItems = [
  {
    name: "Accueil",
    href: "/",
    icon: Home,
  },
  {
    name: "À Propos",
    href: "/about",
    icon: Info,
    submenu: [
      { name: "Présentation", href: "/about/presentation", icon: Info },
      { name: "Historique", href: "/about/history", icon: Info },
      { name: "Équipe", href: "/about/team", icon: Users },
    ],
  },
  {
    name: "Nos Actions",
    href: "/actions",
    icon: Target,
    submenu: [
      { name: "Agriculture", href: "/actions/agriculture", icon: Tractor },
      { name: "Pêche Artisanale", href: "/actions/peche", icon: Fish },
      { name: "Environnement", href: "/actions/environnement", icon: Leaf },
      { name: "Tourisme Durable", href: "/actions/tourisme", icon: Mountain },
      { name: "Secteur Minier", href: "/actions/minier", icon: Pickaxe },
    ],
  },
  {
    name: "Projets",
    href: "/projects",
    icon: FolderOpen,
    submenu: [
      { name: "En Cours", href: "/projects/current", icon: FolderOpen },
      { name: "Réalisés", href: "/projects/completed", icon: FolderOpen },
      { name: "Études", href: "/projects/studies", icon: FolderOpen },
    ],
  },
  {
    name: "Actualités",
    href: "/news",
    icon: Newspaper,
  },
  {
    name: "Galerie",
    href: "/gallery",
    icon: Camera,
  },
  {
    name: "Adhésion",
    href: "/membership",
    icon: Users,
  },
  {
    name: "Forum",
    href: "/forum",
    icon: MessageCircle,
  },
  {
    name: "Contact",
    href: "/contact",
    icon: Phone,
  },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-md shadow-lg border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative w-12 h-12 rounded-xl overflow-hidden group-hover:scale-105 transition-transform duration-300">
              <Image
                src="/world-promus-gabon-logo.png"
                alt="World Promus Gabon Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="hidden sm:block">
              <h1
                className={`text-xl font-bold transition-colors duration-300 ${scrolled ? "text-primary" : "text-white"}`}
              >
                World Promus
              </h1>
              <p
                className={`text-xs transition-colors duration-300 ${scrolled ? "text-muted-foreground" : "text-white/80"}`}
              >
                Gabon
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <div
                key={item.name}
                className="relative group"
                onMouseEnter={() => item.submenu && setActiveSubmenu(item.name)}
                onMouseLeave={() => setActiveSubmenu(null)}
              >
                <Link href={item.href}>
                  <Button
                    variant="ghost"
                    className={`flex items-center space-x-2 hover:bg-primary/10 hover:text-primary transition-all duration-300 group ${
                      scrolled ? "text-foreground" : "text-white hover:text-primary"
                    }`}
                  >
                    <item.icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    <span>{item.name}</span>
                    {item.submenu && (
                      <ChevronDown className="w-3 h-3 group-hover:rotate-180 transition-transform duration-300" />
                    )}
                  </Button>
                </Link>

                {/* Submenu */}
                {item.submenu && activeSubmenu === item.name && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-card border border-border rounded-lg shadow-xl animate-scale-in">
                    <div className="py-2">
                      {item.submenu.map((subItem) => (
                        <Link key={subItem.name} href={subItem.href}>
                          <Button
                            variant="ghost"
                            className="w-full justify-start px-4 py-2 hover:bg-primary/10 hover:text-primary transition-colors"
                          >
                            <subItem.icon className="w-4 h-4 mr-3" />
                            {subItem.name}
                          </Button>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Theme Toggle & Mobile Menu */}
          <div className="flex items-center space-x-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              className={`lg:hidden ${scrolled ? "text-foreground" : "text-white"}`}
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden bg-card border-t border-border animate-slide-in-up">
            <div className="py-4 space-y-2">
              {navigationItems.map((item) => (
                <div key={item.name}>
                  <Link href={item.href}>
                    <Button
                      variant="ghost"
                      className="w-full justify-start px-4 py-3 hover:bg-primary/10"
                      onClick={() => setIsOpen(false)}
                    >
                      <item.icon className="w-4 h-4 mr-3" />
                      {item.name}
                    </Button>
                  </Link>
                  {item.submenu && (
                    <div className="ml-6 space-y-1">
                      {item.submenu.map((subItem) => (
                        <Link key={subItem.name} href={subItem.href}>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="w-full justify-start px-4 py-2 text-sm hover:bg-secondary/10"
                            onClick={() => setIsOpen(false)}
                          >
                            <subItem.icon className="w-3 h-3 mr-3" />
                            {subItem.name}
                          </Button>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
