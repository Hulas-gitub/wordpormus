import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Camera, Video, FileText, Play, Download, Eye } from "lucide-react"

const photos = [
  {
    id: 1,
    title: "Formation Aquaculture Communautaire",
    category: "Aquaculture",
    image: "/gabon-aquaculture-fish-farming-community-project.jpg",
    description: "Formation des communautés locales aux techniques d'aquaculture moderne",
  },
  {
    id: 2,
    title: "Reforestation Woleu-Ntem",
    category: "Environnement",
    image: "/gabon-reforestation-environmental-restoration-proj.jpg",
    description: "Plantation d'arbres dans les zones dégradées",
  },
  {
    id: 3,
    title: "Agriculture Moderne",
    category: "Agriculture",
    image: "/gabon-modern-agriculture-training-farmers.jpg",
    description: "Formation des agriculteurs aux techniques modernes",
  },
  {
    id: 4,
    title: "Écotourisme Lopé",
    category: "Tourisme",
    image: "/gabon-lope-national-park-ecotourism-community-guid.jpg",
    description: "Développement de circuits écotouristiques",
  },
  {
    id: 5,
    title: "Accompagnement Minier",
    category: "Secteur Minier",
    image: "/gabon-mining-community-support-environmental-rehab.jpg",
    description: "Réhabilitation des sites miniers",
  },
  {
    id: 6,
    title: "Pêche Artisanale",
    category: "Pêche",
    image: "/gabon-artisanal-fishing-aquaculture-community-trai.jpg",
    description: "Formation des pêcheurs artisanaux",
  },
]

const videos = [
  {
    id: 1,
    title: "Présentation Institutionnelle World Promus Gabon",
    duration: "3:45",
    views: 2500,
    thumbnail: "/world-promus-gabon-institutional-video-thumbnail-w.jpg",
    description: "Découvrez 30 ans d'engagement pour le développement durable",
  },
  {
    id: 2,
    title: "Projet Aquaculture - Témoignages",
    duration: "2:30",
    views: 1200,
    thumbnail: "/gabon-aquaculture-fish-farming-community-project.jpg",
    description: "Les bénéficiaires témoignent de l'impact du projet",
  },
  {
    id: 3,
    title: "Reforestation en Action",
    duration: "4:15",
    views: 890,
    thumbnail: "/gabon-reforestation-environmental-restoration-proj.jpg",
    description: "Time-lapse de nos actions de reforestation",
  },
]

const documents = [
  {
    id: 1,
    title: "Rapport Annuel 2023",
    type: "PDF",
    size: "2.5 MB",
    downloads: 450,
    description: "Bilan complet de nos activités et réalisations en 2023",
  },
  {
    id: 2,
    title: "Guide Aquaculture Communautaire",
    type: "PDF",
    size: "1.8 MB",
    downloads: 320,
    description: "Manuel pratique pour le développement de l'aquaculture",
  },
  {
    id: 3,
    title: "Étude Impact Environnemental",
    type: "PDF",
    size: "3.2 MB",
    downloads: 180,
    description: "Analyse de l'impact de nos projets sur l'environnement",
  },
]

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-primary via-secondary to-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-slide-in-up">Galerie Multimédia</h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto">
              Découvrez nos actions à travers photos, vidéos et documents
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="photos" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="photos" className="flex items-center space-x-2">
                <Camera className="w-4 h-4" />
                <span>Photos</span>
              </TabsTrigger>
              <TabsTrigger value="videos" className="flex items-center space-x-2">
                <Video className="w-4 h-4" />
                <span>Vidéos</span>
              </TabsTrigger>
              <TabsTrigger value="documents" className="flex items-center space-x-2">
                <FileText className="w-4 h-4" />
                <span>Documents</span>
              </TabsTrigger>
            </TabsList>

            {/* Photos Tab */}
            <TabsContent value="photos">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {photos.map((photo) => (
                  <Card key={photo.id} className="group hover:shadow-lg transition-shadow overflow-hidden">
                    <div className="relative">
                      <img
                        src={photo.image || "/placeholder.svg"}
                        alt={photo.title}
                        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                        <Button size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <Eye className="w-4 h-4 mr-2" />
                          Voir
                        </Button>
                      </div>
                      <Badge className="absolute top-4 left-4">{photo.category}</Badge>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold mb-2">{photo.title}</h3>
                      <p className="text-sm text-muted-foreground">{photo.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Videos Tab */}
            <TabsContent value="videos">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {videos.map((video) => (
                  <Card key={video.id} className="group hover:shadow-lg transition-shadow overflow-hidden">
                    <div className="relative">
                      <img
                        src={video.thumbnail || "/placeholder.svg"}
                        alt={video.title}
                        className="w-full h-64 object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                          <Play className="w-6 h-6 mr-2" />
                          Lire
                        </Button>
                      </div>
                      <Badge className="absolute top-4 left-4 bg-black/60">{video.duration}</Badge>
                      <div className="absolute bottom-4 right-4 flex items-center text-white text-sm">
                        <Eye className="w-4 h-4 mr-1" />
                        {video.views}
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold mb-2">{video.title}</h3>
                      <p className="text-sm text-muted-foreground">{video.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Documents Tab */}
            <TabsContent value="documents">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {documents.map((doc) => (
                  <Card key={doc.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                            <FileText className="w-6 h-6 text-red-600" />
                          </div>
                          <div>
                            <Badge variant="outline">{doc.type}</Badge>
                            <p className="text-sm text-muted-foreground mt-1">{doc.size}</p>
                          </div>
                        </div>
                      </div>
                      <h3 className="font-semibold mb-2">{doc.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{doc.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Download className="w-4 h-4 mr-1" />
                          {doc.downloads} téléchargements
                        </div>
                        <Button size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Télécharger
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer />
    </div>
  )
}
