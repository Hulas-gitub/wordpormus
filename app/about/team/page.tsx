"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone } from "lucide-react"
import Image from "next/image"

const teamMembers = [
  {
    id: 1,
    name: "Sylvestre NDEMBI MAKANGA",
    position: "Président Fondateur",
    bio: "Visionnaire et leader depuis 1995, Sylvestre a consacré sa vie au développement durable au Gabon. Expert en agriculture et protection environnementale.",
    image: "/sylvestre-ndembi-makanga-founder-president-world-p.jpg",
    expertise: ["Agriculture", "Environnement", "Leadership", "Développement Rural"],
    email: "president@worldpromus.ga",
    phone: "+241 XX XX XX XX",
  },
  {
    id: 2,
    name: "Dr. Marie OBIANG",
    position: "Directrice Technique Agriculture",
    bio: "Docteur en agronomie, spécialisée dans l'agriculture durable et les techniques de formation communautaire.",
    image: "/african-woman-agricultural-expert-professional-por.jpg",
    expertise: ["Agronomie", "Formation", "Recherche", "Innovation"],
    email: "marie.obiang@worldpromus.ga",
    phone: "+241 XX XX XX XX",
  },
  {
    id: 3,
    name: "Jean-Claude MBOUMBA",
    position: "Responsable Pêche & Aquaculture",
    bio: "Expert en pêche artisanale avec 15 ans d'expérience dans l'accompagnement des communautés côtières.",
    image: "/african-man-fishing-expert-professional-portrait.jpg",
    expertise: ["Pêche Artisanale", "Aquaculture", "Formation", "Communautés"],
    email: "jc.mboumba@worldpromus.ga",
    phone: "+241 XX XX XX XX",
  },
  {
    id: 4,
    name: "Fatima NDONG",
    position: "Coordinatrice Environnement",
    bio: "Biologiste spécialisée dans la conservation de la biodiversité et l'éducation environnementale.",
    image: "/african-woman-environmental-biologist-professional.jpg",
    expertise: ["Biodiversité", "Conservation", "Éducation", "Recherche"],
    email: "fatima.ndong@worldpromus.ga",
    phone: "+241 XX XX XX XX",
  },
]

const boardMembers = [
  { name: "Prof. Albert KOUMBA", position: "Président du Conseil", expertise: "Économie du Développement" },
  { name: "Dr. Sylvie MOUSSOUNDA", position: "Vice-Présidente", expertise: "Sciences Environnementales" },
  { name: "Me. Paul NZIGOU", position: "Secrétaire Général", expertise: "Droit de l'Environnement" },
  { name: "Mme. Grace BIKORO", position: "Trésorière", expertise: "Gestion Financière" },
]

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <section className="relative py-20 bg-gradient-to-r from-primary via-primary/90 to-secondary overflow-hidden">
        <div className="absolute inset-0 bg-[url('/team-collaboration-african-professionals.jpg')] bg-cover bg-center opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <h1 className="text-5xl font-bold mb-6">Notre Équipe</h1>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed">
              Une équipe passionnée et expérimentée au service du développement durable au Gabon
            </p>
          </motion.div>
        </div>
      </section>

      {/* Équipe Dirigeante */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-primary mb-4">Équipe Dirigeante</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Des leaders expérimentés guidant notre mission depuis plus de 30 ans
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-16">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="group hover:shadow-2xl transition-all duration-500 border-0 bg-gradient-to-br from-card to-card/50 overflow-hidden">
                  <CardContent className="p-8">
                    <div className="flex flex-col items-center text-center">
                      <div className="relative mb-6 group-hover:scale-105 transition-transform duration-300">
                        <Image
                          src={member.image || "/placeholder.svg"}
                          alt={member.name}
                          width={200}
                          height={200}
                          className="rounded-full object-cover border-4 border-primary/20"
                        />
                        <div className="absolute inset-0 rounded-full bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>

                      <h3 className="text-2xl font-bold text-primary mb-2">{member.name}</h3>
                      <Badge variant="secondary" className="mb-4 text-sm">
                        {member.position}
                      </Badge>

                      <p className="text-muted-foreground mb-6 leading-relaxed">{member.bio}</p>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {member.expertise.map((skill) => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex gap-4">
                        <motion.a
                          href={`mailto:${member.email}`}
                          whileHover={{ scale: 1.1 }}
                          className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors"
                        >
                          <Mail className="w-4 h-4" />
                        </motion.a>
                        <motion.a
                          href={`tel:${member.phone}`}
                          whileHover={{ scale: 1.1 }}
                          className="p-2 rounded-full bg-secondary/10 text-secondary hover:bg-secondary hover:text-white transition-colors"
                        >
                          <Phone className="w-4 h-4" />
                        </motion.a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Conseil d'Administration */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h3 className="text-3xl font-bold text-primary mb-4">Conseil d'Administration</h3>
            <p className="text-muted-foreground">
              Un conseil expérimenté pour une gouvernance transparente et efficace
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {boardMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="text-center p-6 hover:shadow-lg transition-shadow duration-300">
                  <h4 className="font-semibold text-primary mb-2">{member.name}</h4>
                  <p className="text-sm text-secondary mb-2">{member.position}</p>
                  <Badge variant="outline" className="text-xs">
                    {member.expertise}
                  </Badge>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
