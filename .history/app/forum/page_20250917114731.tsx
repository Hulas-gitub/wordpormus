"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input, Textarea } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { MessageSquare, Eye, Clock, Plus, Search, Filter, Pin, Lock, LogIn } from "lucide-react"
import Image from "next/image"

const categories = [
  {
    id: "agriculture",
    name: "Agriculture",
    description: "Techniques agricoles, cultures, formations",
    icon: "🌱",
    topics: 45,
    posts: 234,
    color: "bg-green-500",
  },
  {
    id: "peche",
    name: "Pêche & Aquaculture",
    description: "Pêche artisanale, aquaculture, formations",
    icon: "🐟",
    topics: 28,
    posts: 156,
    color: "bg-blue-500",
  },
  {
    id: "environnement",
    name: "Environnement",
    description: "Conservation, biodiversité, éducation",
    icon: "🌍",
    topics: 32,
    posts: 189,
    color: "bg-emerald-500",
  },
  {
    id: "tourisme",
    name: "Tourisme Durable",
    description: "Écotourisme, guides locaux, sites",
    icon: "🏞️",
    topics: 18,
    posts: 87,
    color: "bg-teal-500",
  },
  {
    id: "minier",
    name: "Secteur Minier",
    description: "Exploitation responsable, communautés",
    icon: "⛏️",
    topics: 12,
    posts: 64,
    color: "bg-orange-500",
  },
  {
    id: "general",
    name: "Discussions Générales",
    description: "Échanges libres, actualités, événements",
    icon: "💬",
    topics: 67,
    posts: 312,
    color: "bg-purple-500",
  },
]

const recentTopics = [
  {
    id: 1,
    title: "Nouvelles techniques de compostage pour l'agriculture urbaine",
    category: "Agriculture",
    author: "Marie NZIGOU",
    avatar: "/placeholder.svg?height=40&width=40",
    replies: 12,
    views: 234,
    lastActivity: "Il y a 2 heures",
    isPinned: true,
    isLocked: false,
  },
  {
    id: 2,
    title: "Formation aquaculture - Retour d'expérience Province Estuaire",
    category: "Pêche & Aquaculture",
    author: "Jean MBOUMBA",
    avatar: "/placeholder.svg?height=40&width=40",
    replies: 8,
    views: 156,
    lastActivity: "Il y a 4 heures",
    isPinned: false,
    isLocked: false,
  },
  {
    id: 3,
    title: "Conservation des tortues marines - Projet Mayumba",
    category: "Environnement",
    author: "Dr. Fatima NDONG",
    avatar: "/placeholder.svg?height=40&width=40",
    replies: 15,
    views: 289,
    lastActivity: "Il y a 6 heures",
    isPinned: false,
    isLocked: false,
  },
  {
    id: 4,
    title: "Développement écotourisme - Sites potentiels Ogooué-Ivindo",
    category: "Tourisme Durable",
    author: "Paul BIKORO",
    avatar: "/placeholder.svg?height=40&width=40",
    replies: 6,
    views: 98,
    lastActivity: "Il y a 1 jour",
    isPinned: false,
    isLocked: false,
  },
  {
    id: 5,
    title: "Impact exploitation minière - Accompagnement communautés",
    category: "Secteur Minier",
    author: "Sylvestre NDEMBI",
    avatar: "/sylvestre-ndembi-makanga-founder-president-world-p.jpg",
    replies: 23,
    views: 445,
    lastActivity: "Il y a 1 jour",
    isPinned: true,
    isLocked: false,
  },
]

const activeUsers = [
  {
    name: "Marie NZIGOU",
    avatar: "/placeholder.svg?height=32&width=32",
    role: "Experte Agriculture",
    posts: 156,
    reputation: 892,
  },
  {
    name: "Jean MBOUMBA",
    avatar: "/placeholder.svg?height=32&width=32",
    role: "Spécialiste Pêche",
    posts: 134,
    reputation: 756,
  },
  {
    name: "Dr. Fatima NDONG",
    avatar: "/placeholder.svg?height=32&width=32",
    role: "Biologiste",
    posts: 189,
    reputation: 1024,
  },
]

export default function ForumPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showLoginDialog, setShowLoginDialog] = useState(false)
  const [showNewTopicDialog, setShowNewTopicDialog] = useState(false)
  const [selectedTopic, setSelectedTopic] = useState<any>(null)

  const handleNewTopic = () => {
    if (!isLoggedIn) {
      setShowLoginDialog(true)
    } else {
      setShowNewTopicDialog(true)
    }
  }

  const handleReply = (topic: any) => {
    if (!isLoggedIn) {
      setShowLoginDialog(true)
    } else {
      setSelectedTopic(topic)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <section className="relative py-20 bg-gradient-to-r from-primary via-primary/90 to-secondary overflow-hidden">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=600&width=1200')] bg-cover bg-center opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <div className="flex justify-center mb-6">
              <MessageSquare className="w-16 h-16 text-white" />
            </div>
            <h1 className="text-5xl font-bold mb-6">Forum Communautaire</h1>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed">
              Espace d'échanges et de partage d'expériences entre membres, experts et bénéficiaires
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Search and Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input placeholder="Rechercher dans le forum..." className="pl-10" />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filtrer
                </Button>
                <Button size="sm" onClick={handleNewTopic}>
                  <Plus className="w-4 h-4 mr-2" />
                  Nouveau Sujet
                </Button>
              </div>
            </div>

            <Tabs defaultValue="categories" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="categories">Catégories</TabsTrigger>
                <TabsTrigger value="recent">Discussions Récentes</TabsTrigger>
              </TabsList>

              <TabsContent value="categories" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {categories.map((category, index) => (
                    <motion.div
                      key={category.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <Card className="hover:shadow-lg transition-all duration-300 group cursor-pointer">
                        <CardHeader className="pb-3">
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-12 h-12 rounded-lg ${category.color} flex items-center justify-center text-white text-xl`}
                            >
                              {category.icon}
                            </div>
                            <div className="flex-1">
                              <CardTitle className="text-lg group-hover:text-primary transition-colors">
                                {category.name}
                              </CardTitle>
                              <p className="text-sm text-muted-foreground mt-1">{category.description}</p>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <div className="flex justify-between text-sm text-muted-foreground">
                            <span>{category.topics} sujets</span>
                            <span>{category.posts} messages</span>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="recent" className="space-y-4">
                {recentTopics.map((topic, index) => (
                  <motion.div
                    key={topic.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="hover:shadow-md transition-shadow duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <Image
                            src={topic.avatar || "/placeholder.svg"}
                            alt={topic.author}
                            width={48}
                            height={48}
                            className="rounded-full object-cover"
                          />

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2">
                              {topic.isPinned && <Pin className="w-4 h-4 text-primary" />}
                              {topic.isLocked && <Lock className="w-4 h-4 text-muted-foreground" />}
                              <h3 className="font-semibold text-foreground hover:text-primary transition-colors truncate cursor-pointer">
                                {topic.title}
                              </h3>
                            </div>

                            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                              <span>Par {topic.author}</span>
                              <Badge variant="secondary" className="text-xs">
                                {topic.category}
                              </Badge>
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                                <div className="flex items-center gap-1">
                                  <MessageSquare className="w-4 h-4" />
                                  <span>{topic.replies}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Eye className="w-4 h-4" />
                                  <span>{topic.views}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  <span>{topic.lastActivity}</span>
                                </div>
                              </div>
                              <Button size="sm" variant="outline" onClick={() => handleReply(topic)}>
                                Répondre
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Forum Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Statistiques du Forum</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sujets totaux</span>
                  <span className="font-semibold">202</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Messages totaux</span>
                  <span className="font-semibold">1,042</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Membres actifs</span>
                  <span className="font-semibold">156</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">En ligne maintenant</span>
                  <span className="font-semibold text-green-600">23</span>
                </div>
              </CardContent>
            </Card>

            {/* Active Users */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Membres Actifs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {activeUsers.map((user, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Image
                      src={user.avatar || "/placeholder.svg"}
                      alt={user.name}
                      width={32}
                      height={32}
                      className="rounded-full object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm truncate">{user.name}</div>
                      <div className="text-xs text-muted-foreground">{user.role}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-medium">{user.posts}</div>
                      <div className="text-xs text-muted-foreground">posts</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Forum Rules */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Règles du Forum</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>• Respectez les autres membres</p>
                <p>• Restez dans le sujet de discussion</p>
                <p>• Pas de spam ou de publicité</p>
                <p>• Utilisez un langage approprié</p>
                <p>• Partagez vos expériences constructives</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Login Dialog */}
      <Dialog open={showLoginDialog} onOpenChange={setShowLoginDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <LogIn className="w-5 h-5" />
              Connexion Requise
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-muted-foreground">Vous devez être connecté pour participer aux discussions du forum.</p>
            <div className="space-y-3">
              <Input placeholder="Email" type="email" />
              <Input placeholder="Mot de passe" type="password" />
            </div>
            <div className="flex gap-2">
              <Button
                className="flex-1"
                onClick={() => {
                  setIsLoggedIn(true)
                  setShowLoginDialog(false)
                }}
              >
                Se connecter
              </Button>
              <Button variant="outline" className="flex-1 bg-transparent">
                S'inscrire
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* New Topic Dialog */}
      <Dialog open={showNewTopicDialog} onOpenChange={setShowNewTopicDialog}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Créer un Nouveau Sujet</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Catégorie</label>
              <select className="w-full p-2 border rounded-md">
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Titre du sujet</label>
              <Input placeholder="Entrez le titre de votre sujet..." />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Message</label>
              <Textarea placeholder="Décrivez votre sujet en détail..." rows={6} />
            </div>
            <div className="flex gap-2">
              <Button className="flex-1">Publier le Sujet</Button>
              <Button variant="outline" onClick={() => setShowNewTopicDialog(false)}>
                Annuler
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Reply Dialog */}
      {selectedTopic && (
        <Dialog open={!!selectedTopic} onOpenChange={() => setSelectedTopic(null)}>
          <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>Répondre à: {selectedTopic.title}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="bg-muted p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Image
                    src={selectedTopic.avatar || "/placeholder.svg"}
                    alt={selectedTopic.author}
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                  <span className="font-medium">{selectedTopic.author}</span>
                  <span className="text-sm text-muted-foreground">{selectedTopic.lastActivity}</span>
                </div>
                <p className="text-sm">Message original du sujet...</p>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Votre réponse</label>
                <Textarea placeholder="Écrivez votre réponse..." rows={4} />
              </div>
              <div className="flex gap-2">
                <Button className="flex-1">Publier la Réponse</Button>
                <Button variant="outline" onClick={() => setSelectedTopic(null)}>
                  Annuler
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
