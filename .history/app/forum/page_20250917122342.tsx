"use client"

import { useState } from "react"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Search,
  MessageSquare,
  TrendingUp,
  Pin,
  Clock,
  Eye,
  ThumbsUp,
  Reply,
  Plus,
  Filter,
  Star,
  Award,
  Sprout,
  Fish,
  TreePine,
  Plane,
  Mountain,
  AlertCircle,
  User,
  Mail,
  Lock,
  CheckCircle,
} from "lucide-react"
import Link from "next/link"

export default function ForumPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [isNewTopicOpen, setIsNewTopicOpen] = useState(false)
  const [isAuthRequired, setIsAuthRequired] = useState(false)
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [isRegisterOpen, setIsRegisterOpen] = useState(false)
  const [isSuccessOpen, setIsSuccessOpen] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")
  
  // Simuler l'état d'authentification (false = non connecté)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  
  // États pour les formulaires
  const [loginData, setLoginData] = useState({ email: "", password: "" })
  const [registerData, setRegisterData] = useState({ 
    name: "", 
    email: "", 
    password: "", 
    confirmPassword: "" 
  })
  const [topicData, setTopicData] = useState({
    title: "",
    category: "",
    message: ""
  })

  const forumStats = {
    totalTopics: 1247,
    totalPosts: 8934,
    activeMembers: 456,
    onlineNow: 23,
  }

  const categories = [
    {
      id: "agriculture",
      name: "Agriculture",
      description: "Techniques agricoles, cultures, formations",
      icon: Sprout,
      color: "bg-green-500",
      topics: 342,
      posts: 2156,
      lastPost: {
        title: "Nouvelles techniques de compostage",
        author: "Marie Obame",
        time: "Il y a 2h",
      },
    },
    {
      id: "fishing",
      name: "Pêche & Aquaculture",
      description: "Techniques de pêche, aquaculture, conservation",
      icon: Fish,
      color: "bg-blue-500",
      topics: 198,
      posts: 1432,
      lastPost: {
        title: "Projet aquaculture Oyem - Retours d'expérience",
        author: "Jean-Claude Mba",
        time: "Il y a 4h",
      },
    },
    {
      id: "environment",
      name: "Environnement",
      description: "Conservation, biodiversité, changement climatique",
      icon: TreePine,
      color: "bg-emerald-500",
      topics: 287,
      posts: 1876,
      lastPost: {
        title: "Protection des tortues marines à Mayumba",
        author: "Dr. Sarah Nguema",
        time: "Il y a 1h",
      },
    },
    {
      id: "tourism",
      name: "Tourisme Durable",
      description: "Écotourisme, guides locaux, développement",
      icon: Plane,
      color: "bg-orange-500",
      topics: 124,
      posts: 789,
      lastPost: {
        title: "Formation guides écotouristiques Lopé",
        author: "Rodrigue Mounguengui",
        time: "Il y a 6h",
      },
    },
    {
      id: "mining",
      name: "Secteur Minier",
      description: "Impact environnemental, réhabilitation, communautés",
      icon: Mountain,
      color: "bg-slate-500",
      topics: 89,
      posts: 567,
      lastPost: {
        title: "Réhabilitation sites miniers - Bonnes pratiques",
        author: "Cédric Ndong",
        time: "Il y a 8h",
      },
    },
    {
      id: "general",
      name: "Discussions Générales",
      description: "Échanges libres, actualités, événements",
      icon: MessageSquare,
      color: "bg-primary",
      topics: 207,
      posts: 2114,
      lastPost: {
        title: "Célébration 30 ans World Promus",
        author: "Sylvestre Ndembi",
        time: "Il y a 30min",
      },
    },
  ]

  const recentTopics = [
    {
      id: 1,
      title: "Nouvelles techniques de compostage pour améliorer les rendements",
      category: "Agriculture",
      author: {
        name: "Marie Obame",
        avatar: "/african-woman-farmer-smiling-portrait.jpg",
        role: "Agricultrice experte",
        reputation: 245,
      },
      replies: 23,
      views: 156,
      lastActivity: "Il y a 2h",
      isPinned: false,
      isHot: true,
      excerpt: "J'aimerais partager avec vous une nouvelle technique de compostage que j'ai testée cette saison...",
    },
    {
      id: 2,
      title: "Projet aquaculture Oyem - Retours d'expérience et conseils",
      category: "Pêche & Aquaculture",
      author: {
        name: "Jean-Claude Mba",
        avatar: "/african-man-fisherman-portrait-smiling.jpg",
        role: "Responsable Pêche",
        reputation: 189,
      },
      replies: 18,
      views: 234,
      lastActivity: "Il y a 4h",
      isPinned: true,
      isHot: false,
      excerpt: "Le projet d'aquaculture communautaire à Oyem avance bien. Voici nos premiers retours...",
    },
    {
      id: 3,
      title: "Protection des tortues marines à Mayumba - Bilan 2024",
      category: "Environnement",
      author: {
        name: "Dr. Sarah Nguema",
        avatar: "/african-professional-woman-doctor-portrait.jpg",
        role: "Experte Environnement",
        reputation: 312,
      },
      replies: 31,
      views: 445,
      lastActivity: "Il y a 1h",
      isPinned: false,
      isHot: true,
      excerpt: "Voici le bilan de notre programme de protection des tortues marines pour cette année...",
    },
    {
      id: 4,
      title: "Formation guides écotouristiques Lopé - Inscriptions ouvertes",
      category: "Tourisme Durable",
      author: {
        name: "Rodrigue Mounguengui",
        avatar: "/placeholder.svg?key=guide1",
        role: "Responsable Tourisme",
        reputation: 156,
      },
      replies: 12,
      views: 89,
      lastActivity: "Il y a 6h",
      isPinned: false,
      isHot: false,
      excerpt: "Nous lançons une nouvelle session de formation pour les guides écotouristiques...",
    },
    {
      id: 5,
      title: "Réhabilitation sites miniers - Partage de bonnes pratiques",
      category: "Secteur Minier",
      author: {
        name: "Cédric Ndong",
        avatar: "/placeholder.svg?key=mining1",
        role: "Ingénieur Mines",
        reputation: 198,
      },
      replies: 8,
      views: 67,
      lastActivity: "Il y a 8h",
      isPinned: false,
      isHot: false,
      excerpt: "Retour d'expérience sur les techniques de réhabilitation environnementale...",
    },
  ]

  const topContributors = [
    {
      name: "Dr. Sarah Nguema",
      avatar: "/african-professional-woman-doctor-portrait.jpg",
      posts: 234,
      reputation: 312,
      badge: "Expert Environnement",
    },
    {
      name: "Marie Obame",
      avatar: "/african-woman-farmer-smiling-portrait.jpg",
      posts: 189,
      reputation: 245,
      badge: "Agricultrice Experte",
    },
    {
      name: "Jean-Claude Mba",
      avatar: "/african-man-fisherman-portrait-smiling.jpg",
      posts: 156,
      reputation: 189,
      badge: "Spécialiste Pêche",
    },
  ]

  // Fonction pour gérer le clic sur "Nouveau sujet"
  const handleNewTopicClick = () => {
    if (!isAuthenticated) {
      setIsAuthRequired(true)
    } else {
      setIsNewTopicOpen(true)
    }
  }

  // Fonction pour gérer la connexion
  const handleLogin = (e) => {
    e.preventDefault()
    // Simuler la connexion
    setIsAuthenticated(true)
    setIsLoginOpen(false)
    setIsAuthRequired(false)
    setSuccessMessage("Connexion réussie ! Bienvenue dans notre communauté.")
    setIsSuccessOpen(true)
  }

  // Fonction pour gérer l'inscription
  const handleRegister = (e) => {
    e.preventDefault()
    if (registerData.password !== registerData.confirmPassword) {
      alert("Les mots de passe ne correspondent pas")
      return
    }
    // Simuler l'inscription
    setIsAuthenticated(true)
    setIsRegisterOpen(false)
    setIsAuthRequired(false)
    setSuccessMessage("Inscription réussie ! Bienvenue dans notre communauté.")
    setIsSuccessOpen(true)
  }

  // Fonction pour créer un nouveau sujet
  const handleCreateTopic = (e) => {
    e.preventDefault()
    if (!topicData.title || !topicData.category || !topicData.message) {
      alert("Veuillez remplir tous les champs")
      return
    }
    setIsNewTopicOpen(false)
    setSuccessMessage("Votre sujet a été créé avec succès et sera visible après modération.")
    setIsSuccessOpen(true)
    // Réinitialiser le formulaire
    setTopicData({ title: "", category: "", message: "" })
  }

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section avec image de bannière */}
      <section className="relative py-24 bg-gradient-to-r from-primary to-secondary overflow-hidden">
        {/* Image de bannière en arrière-plan */}
        <div className="absolute inset-0">
          <Image
            src="/organic-farming-gabon-sustainable-agriculture.jpg"
            alt="Agriculture durable au Gabon"
            fill
            className="object-cover object-center"
            priority
          />
          {/* Overlay pour améliorer la lisibilité du texte */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-secondary/90"></div>
        </div>
        
        {/* Contenu de la section */}
        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in text-white">
            <div className="flex items-center justify-center mb-6">
              <MessageSquare className="h-12 w-12 mr-4" />
              <Badge className="bg-white/20 text-white border-white/30">Forum Communautaire</Badge>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Échangeons pour un Gabon durable</h1>
            <p className="text-xl mb-8 text-gray-100 max-w-3xl mx-auto">
              Rejoignez notre communauté d'experts, agriculteurs, pêcheurs et passionnés d'environnement pour partager
              vos expériences et apprendre ensemble.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8" onClick={handleNewTopicClick}>
                <Plus className="mr-2 h-5 w-5" />
                Nouveau sujet
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-primary text-lg px-8 bg-transparent"
                asChild
              >
                <Link href="/membership">Rejoindre la communauté</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Modal d'authentification requise */}
      <Dialog open={isAuthRequired} onOpenChange={setIsAuthRequired}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <User className="h-6 w-6 mr-2 text-primary" />
              Connexion requise
            </DialogTitle>
            <DialogDescription>
              Vous devez être connecté pour créer un nouveau sujet de discussion.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Button 
              className="w-full" 
              onClick={() => {
                setIsAuthRequired(false)
                setIsLoginOpen(true)
              }}
            >
              Se connecter
            </Button>
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => {
                setIsAuthRequired(false)
                setIsRegisterOpen(true)
              }}
            >
              Créer un compte
            </Button>
            <Button 
              variant="ghost" 
              className="w-full"
              onClick={() => setIsAuthRequired(false)}
            >
              Annuler
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal de connexion */}
      <Dialog open={isLoginOpen} onOpenChange={setIsLoginOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <User className="h-6 w-6 mr-2 text-primary" />
              Connexion
            </DialogTitle>
            <DialogDescription>
              Connectez-vous à votre compte pour participer aux discussions
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  type="email" 
                  placeholder="votre@email.com" 
                  className="pl-10"
                  value={loginData.email}
                  onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Mot de passe</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  type="password" 
                  placeholder="••••••••" 
                  className="pl-10"
                  value={loginData.password}
                  onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                  required
                />
              </div>
            </div>
            <div className="flex gap-4">
              <Button type="submit" className="flex-1">Se connecter</Button>
              <Button type="button" variant="outline" onClick={() => setIsLoginOpen(false)}>
                Annuler
              </Button>
            </div>
            <div className="text-center">
              <Button 
                type="button"
                variant="link" 
                className="text-sm"
                onClick={() => {
                  setIsLoginOpen(false)
                  setIsRegisterOpen(true)
                }}
              >
                Pas encore de compte ? S'inscrire
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Modal d'inscription */}
      <Dialog open={isRegisterOpen} onOpenChange={setIsRegisterOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <User className="h-6 w-6 mr-2 text-primary" />
              Créer un compte
            </DialogTitle>
            <DialogDescription>
              Rejoignez notre communauté pour participer aux discussions
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Nom complet</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  type="text" 
                  placeholder="Votre nom complet" 
                  className="pl-10"
                  value={registerData.name}
                  onChange={(e) => setRegisterData({...registerData, name: e.target.value})}
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  type="email" 
                  placeholder="votre@email.com" 
                  className="pl-10"
                  value={registerData.email}
                  onChange={(e) => setRegisterData({...registerData, email: e.target.value})}
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Mot de passe</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  type="password" 
                  placeholder="••••••••" 
                  className="pl-10"
                  value={registerData.password}
                  onChange={(e) => setRegisterData({...registerData, password: e.target.value})}
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Confirmer le mot de passe</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  type="password" 
                  placeholder="••••••••" 
                  className="pl-10"
                  value={registerData.confirmPassword}
                  onChange={(e) => setRegisterData({...registerData, confirmPassword: e.target.value})}
                  required
                />
              </div>
            </div>
            <div className="flex gap-4">
              <Button type="submit" className="flex-1">S'inscrire</Button>
              <Button type="button" variant="outline" onClick={() => setIsRegisterOpen(false)}>
                Annuler
              </Button>
            </div>
            <div className="text-center">
              <Button 
                type="button"
                variant="link" 
                className="text-sm"
                onClick={() => {
                  setIsRegisterOpen(false)
                  setIsLoginOpen(true)
                }}
              >
                Déjà un compte ? Se connecter
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Modal de création de sujet */}
      <Dialog open={isNewTopicOpen} onOpenChange={setIsNewTopicOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Créer un nouveau sujet</DialogTitle>
            <DialogDescription>
              Partagez vos questions, expériences ou idées avec la communauté
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateTopic} className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Titre du sujet *</label>
              <Input 
                placeholder="Décrivez votre sujet en quelques mots..." 
                value={topicData.title}
                onChange={(e) => setTopicData({...topicData, title: e.target.value})}
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Catégorie *</label>
              <select 
                className="w-full p-2 border rounded-md"
                value={topicData.category}
                onChange={(e) => setTopicData({...topicData, category: e.target.value})}
                required
              >
                <option value="">Choisir une catégorie</option>
                <option value="agriculture">Agriculture</option>
                <option value="fishing">Pêche & Aquaculture</option>
                <option value="environment">Environnement</option>
                <option value="tourism">Tourisme Durable</option>
                <option value="mining">Secteur Minier</option>
                <option value="general">Discussions Générales</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Message *</label>
              <Textarea 
                placeholder="Décrivez votre question ou partagez votre expérience..." 
                rows={6}
                value={topicData.message}
                onChange={(e) => setTopicData({...topicData, message: e.target.value})}
                required
              />
            </div>
            <div className="flex gap-4">
              <Button type="submit" className="flex-1">Publier le sujet</Button>
              <Button type="button" variant="outline" onClick={() => setIsNewTopicOpen(false)}>
                Annuler
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Modal de succès */}
      <Dialog open={isSuccessOpen} onOpenChange={setIsSuccessOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center text-green-600">
              <CheckCircle className="h-6 w-6 mr-2" />
              Succès
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-muted-foreground">{successMessage}</p>
            <Button onClick={() => setIsSuccessOpen(false)} className="w-full">
              Continuer
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Forum Stats */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="animate-scale-in">
              <div className="text-3xl font-bold text-primary mb-2">{forumStats.totalTopics.toLocaleString()}</div>
              <p className="text-sm text-muted-foreground">Sujets de discussion</p>
            </div>
            <div className="animate-scale-in" style={{ animationDelay: "0.1s" }}>
              <div className="text-3xl font-bold text-secondary mb-2">{forumStats.totalPosts.toLocaleString()}</div>
              <p className="text-sm text-muted-foreground">Messages postés</p>
            </div>
            <div className="animate-scale-in" style={{ animationDelay: "0.2s" }}>
              <div className="text-3xl font-bold text-accent mb-2">{forumStats.activeMembers}</div>
              <p className="text-sm text-muted-foreground">Membres actifs</p>
            </div>
            <div className="animate-scale-in" style={{ animationDelay: "0.3s" }}>
              <div className="text-3xl font-bold text-primary mb-2">{forumStats.onlineNow}</div>
              <p className="text-sm text-muted-foreground">En ligne maintenant</p>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher dans le forum..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-4">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filtres
              </Button>
              <Button variant="outline" size="sm">
                <TrendingUp className="h-4 w-4 mr-2" />
                Populaires
              </Button>
              <Button variant="outline" size="sm">
                <Clock className="h-4 w-4 mr-2" />
                Récents
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Forum Content */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Categories Sidebar */}
            <div className="lg:col-span-1">
              <Card className="border-0 shadow-lg sticky top-4">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MessageSquare className="h-5 w-5 mr-2" />
                    Catégories
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {categories.map((category) => (
                    <div
                      key={category.id}
                      className="flex items-center p-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                      onClick={() => setSelectedCategory(category.id)}
                    >
                      <div className={`w-10 h-10 ${category.color} rounded-full flex items-center justify-center mr-3`}>
                        <category.icon className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate">{category.name}</h4>
                        <p className="text-xs text-muted-foreground">{category.topics} sujets</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Top Contributors */}
              <Card className="border-0 shadow-lg mt-6">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Award className="h-5 w-5 mr-2" />
                    Top Contributeurs
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {topContributors.map((contributor, index) => (
                    <div key={contributor.name} className="flex items-center space-x-3">
                      <div className="relative">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={contributor.avatar || "/placeholder.svg"} alt={contributor.name} />
                          <AvatarFallback>
                            {contributor.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        {index === 0 && (
                          <div className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center">
                            <Star className="h-3 w-3 text-white" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate">{contributor.name}</h4>
                        <p className="text-xs text-muted-foreground">{contributor.posts} messages</p>
                        <Badge variant="secondary" className="text-xs">
                          {contributor.badge}
                        </Badge>
                      </div>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Star className="h-3 w-3 mr-1 text-yellow-500" />
                        {contributor.reputation}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              <Tabs defaultValue="recent" className="w-full">
                <TabsList className="grid w-full grid-cols-3 mb-6">
                  <TabsTrigger value="recent">Récents</TabsTrigger>
                  <TabsTrigger value="popular">Populaires</TabsTrigger>
                  <TabsTrigger value="categories">Catégories</TabsTrigger>
                </TabsList>

                {/* Recent Topics */}
                <TabsContent value="recent" className="space-y-4">
                  {recentTopics.map((topic, index) => (
                    <Card
                      key={topic.id}
                      className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-up"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={topic.author.avatar || "/placeholder.svg"} alt={topic.author.name} />
                            <AvatarFallback>
                              {topic.author.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2">
                              {topic.isPinned && <Pin className="h-4 w-4 text-primary" />}
                              {topic.isHot && <TrendingUp className="h-4 w-4 text-red-500" />}
                              <Badge variant="outline">{topic.category}</Badge>
                            </div>

                            <h3 className="text-lg font-semibold mb-2 hover:text-primary cursor-pointer transition-colors">
                              {topic.title}
                            </h3>

                            <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{topic.excerpt}</p>

                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                <div className="flex items-center">
                                  <span className="font-medium text-foreground">{topic.author.name}</span>
                                  <Badge variant="secondary" className="ml-2 text-xs">
                                    {topic.author.role}
                                  </Badge>
                                </div>
                                <div className="flex items-center">
                                  <Clock className="h-4 w-4 mr-1" />
                                  {topic.lastActivity}
                                </div>
                              </div>

                              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                <div className="flex items-center">
                                  <Reply className="h-4 w-4 mr-1" />
                                  {topic.replies}
                                </div>
                                <div className="flex items-center">
                                  <Eye className="h-4 w-4 mr-1" />
                                  {topic.views}
                                </div>
                                <Button variant="ghost" size="sm">
                                  <ThumbsUp className="h-4 w-4 mr-1" />
                                  J'aime
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </TabsContent>

                {/* Popular Topics */}
                <TabsContent value="popular" className="space-y-4">
                  <div className="text-center py-12">
                    <TrendingUp className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Sujets populaires</h3>
                    <p className="text-muted-foreground">Les discussions les plus actives de la semaine</p>
                  </div>
                </TabsContent>

                {/* Categories Overview */}
                <TabsContent value="categories" className="space-y-6">
                  {categories.map((category, index) => (
                    <Card
                      key={category.id}
                      className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-up"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-center space-x-4">
                          <div className={`w-16 h-16 ${category.color} rounded-full flex items-center justify-center`}>
                            <category.icon className="h-8 w-8 text-white" />
                          </div>

                          <div className="flex-1">
                            <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
                            <p className="text-muted-foreground mb-3">{category.description}</p>

                            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                              <div className="flex items-center">
                                <MessageSquare className="h-4 w-4 mr-1" />
                                {category.topics} sujets
                              </div>
                              <div className="flex items-center">
                                <Reply className="h-4 w-4 mr-1" />
                                {category.posts} messages
                              </div>
                            </div>
                          </div>

                          <div className="text-right">
                            <p className="text-sm font-medium">{category.lastPost.title}</p>
                            <p className="text-xs text-muted-foreground">
                              par {category.lastPost.author} • {category.lastPost.time}
                            </p>
                            <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                              Voir la catégorie
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </section>

      {/* Forum Rules */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <Card className="border-0 shadow-lg max-w-4xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center">
                <AlertCircle className="h-6 w-6 mr-2 text-primary" />
                Règles du Forum
              </CardTitle>
              <CardDescription>Pour maintenir un environnement respectueux et constructif</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="font-semibold text-primary">Respect et courtoisie</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Respectez tous les membres de la communauté</li>
                    <li>• Utilisez un langage approprié et professionnel</li>
                    <li>• Évitez les débats politiques ou religieux</li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold text-primary">Contenu de qualité</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Partagez des informations vérifiées</li>
                    <li>• Utilisez des titres clairs et descriptifs</li>
                    <li>• Évitez le spam et les doublons</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}