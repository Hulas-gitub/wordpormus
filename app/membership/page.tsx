"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { Upload, Users, Heart, Briefcase, GraduationCap, CheckCircle, Clock, FileText, Send } from "lucide-react"

export default function MembershipPage() {
  const [formData, setFormData] = useState({
    // Informations personnelles
    prenom: "",
    nom: "",
    email: "",
    telephone: "",
    dateNaissance: "",
    nationalite: "",
    adresse: "",
    ville: "",
    profession: "",

    // Type d'adhésion
    typeCandidature: "",

    // Motivations et compétences
    motivation: "",
    competences: [] as string[],
    experience: "",
    disponibilite: "",

    // Documents
    accepteConditions: false,
    accepteNewsletter: false,
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)

  const typesAdhesion = [
    {
      value: "benevole",
      title: "Bénévole",
      description: "Participez à nos actions sur le terrain",
      icon: Heart,
      color: "bg-red-100 text-red-800",
      benefits: ["Participation aux projets", "Formation gratuite", "Certificats de bénévolat", "Réseau professionnel"],
    },
    {
      value: "expert",
      title: "Expert/Consultant",
      description: "Apportez votre expertise technique",
      icon: GraduationCap,
      color: "bg-blue-100 text-blue-800",
      benefits: [
        "Missions de conseil",
        "Formations spécialisées",
        "Reconnaissance professionnelle",
        "Honoraires possibles",
      ],
    },
    {
      value: "partenaire",
      title: "Partenaire Institutionnel",
      description: "Collaboration organisationnelle",
      icon: Briefcase,
      color: "bg-green-100 text-green-800",
      benefits: [
        "Partenariats stratégiques",
        "Co-financement projets",
        "Visibilité mutuelle",
        "Réseautage international",
      ],
    },
  ]

  const competencesDisponibles = [
    "Agriculture durable",
    "Aquaculture",
    "Gestion environnementale",
    "Développement communautaire",
    "Formation et éducation",
    "Gestion de projet",
    "Communication",
    "Comptabilité/Finance",
    "Technologies de l'information",
    "Recherche scientifique",
    "Tourisme écologique",
    "Géologie/Mines",
    "Autre",
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulation d'envoi
    await new Promise((resolve) => setTimeout(resolve, 3000))

    alert(
      "Votre candidature a été soumise avec succès ! Vous recevrez un email de confirmation et nous examinerons votre dossier dans les 5 jours ouvrables.",
    )
    setIsSubmitting(false)
  }

  const handleInputChange = (field: string, value: string | boolean | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleCompetenceToggle = (competence: string) => {
    const newCompetences = formData.competences.includes(competence)
      ? formData.competences.filter((c) => c !== competence)
      : [...formData.competences, competence]
    handleInputChange("competences", newCompetences)
  }

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <Navigation />

      {/* Hero Section avec image de bannière */}
      <section className="relative py-24 bg-gradient-to-r from-blue-600 via-green-600 to-amber-500 overflow-hidden">
        {/* Image de bannière en arrière-plan */}
        <div className="absolute inset-0">
          <Image
          src="/organic-farming-gabon-sustainable-agriculture.jpg"
            alt="Communauté développement durable Gabon"
            fill
            className="object-cover object-center"
            priority
          />
          
          {/* Overlay pour améliorer la lisibilité du texte */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 via-green-600/90 to-amber-500/90"></div>
        </div>
        
        {/* Contenu de la section */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Rejoignez World Promus Gabon</h1>
            <p className="text-xl text-white/90 mb-8">
              Ensemble, construisons un avenir durable pour le Gabon. Votre engagement peut faire la différence dans la
              vie de milliers de personnes.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-4 py-2">
                <Users className="h-4 w-4 mr-2" />
                1200+ Membres actifs
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-4 py-2">
                <CheckCircle className="h-4 w-4 mr-2" />
                30 ans d'expérience
              </Badge>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* Types d'adhésion */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Choisissez votre type d'engagement</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Plusieurs façons de contribuer à notre mission selon vos compétences et disponibilités
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {typesAdhesion.map((type) => (
              <Card
                key={type.value}
                className={`cursor-pointer transition-all duration-300 hover:shadow-xl border-2 ${
                  formData.typeCandidature === type.value
                    ? "border-blue-500 shadow-lg"
                    : "border-gray-200 hover:border-blue-300"
                }`}
                onClick={() => handleInputChange("typeCandidature", type.value)}
              >
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 p-4 rounded-full bg-gradient-to-br from-blue-100 to-green-100">
                    <type.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl">{type.title}</CardTitle>
                  <CardDescription>{type.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <h4 className="font-medium text-gray-900">Avantages :</h4>
                    <ul className="space-y-1">
                      {type.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Formulaire d'adhésion */}
        <Card className="max-w-4xl mx-auto shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-green-50 rounded-t-lg">
            <CardTitle className="text-2xl text-gray-900">Formulaire d'adhésion</CardTitle>
            <CardDescription className="text-gray-600">
              Remplissez les informations ci-dessous pour soumettre votre candidature
            </CardDescription>

            {/* Progress indicator */}
            <div className="flex items-center space-x-4 mt-6">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      currentStep >= step ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {step}
                  </div>
                  {step < 3 && (
                    <div className={`w-16 h-1 mx-2 ${currentStep > step ? "bg-blue-600" : "bg-gray-200"}`}></div>
                  )}
                </div>
              ))}
            </div>
          </CardHeader>

          <CardContent className="p-8">
            <form onSubmit={handleSubmit}>
              <Tabs value={currentStep.toString()} className="w-full">
                <TabsContent value="1" className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations personnelles</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="prenom">Prénom *</Label>
                      <Input
                        id="prenom"
                        value={formData.prenom}
                        onChange={(e) => handleInputChange("prenom", e.target.value)}
                        placeholder="Votre prénom"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="nom">Nom *</Label>
                      <Input
                        id="nom"
                        value={formData.nom}
                        onChange={(e) => handleInputChange("nom", e.target.value)}
                        placeholder="Votre nom"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="votre@email.com"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="telephone">Téléphone *</Label>
                      <Input
                        id="telephone"
                        value={formData.telephone}
                        onChange={(e) => handleInputChange("telephone", e.target.value)}
                        placeholder="+241 XX XX XX XX"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="dateNaissance">Date de naissance</Label>
                      <Input
                        id="dateNaissance"
                        type="date"
                        value={formData.dateNaissance}
                        onChange={(e) => handleInputChange("dateNaissance", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="nationalite">Nationalité</Label>
                      <Input
                        id="nationalite"
                        value={formData.nationalite}
                        onChange={(e) => handleInputChange("nationalite", e.target.value)}
                        placeholder="Gabonaise"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="profession">Profession</Label>
                      <Input
                        id="profession"
                        value={formData.profession}
                        onChange={(e) => handleInputChange("profession", e.target.value)}
                        placeholder="Votre profession"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="adresse">Adresse complète</Label>
                    <Textarea
                      id="adresse"
                      value={formData.adresse}
                      onChange={(e) => handleInputChange("adresse", e.target.value)}
                      placeholder="Votre adresse complète"
                      rows={3}
                    />
                  </div>
                </TabsContent>

                <TabsContent value="2" className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Motivations et compétences</h3>

                  <div className="space-y-2">
                    <Label htmlFor="motivation">Motivation *</Label>
                    <Textarea
                      id="motivation"
                      value={formData.motivation}
                      onChange={(e) => handleInputChange("motivation", e.target.value)}
                      placeholder="Expliquez pourquoi vous souhaitez rejoindre World Promus Gabon..."
                      rows={4}
                      required
                    />
                  </div>

                  <div className="space-y-4">
                    <Label>Compétences et domaines d'expertise</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {competencesDisponibles.map((competence) => (
                        <div key={competence} className="flex items-center space-x-2">
                          <Checkbox
                            id={competence}
                            checked={formData.competences.includes(competence)}
                            onCheckedChange={() => handleCompetenceToggle(competence)}
                          />
                          <Label htmlFor={competence} className="text-sm">
                            {competence}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="experience">Expérience pertinente</Label>
                    <Textarea
                      id="experience"
                      value={formData.experience}
                      onChange={(e) => handleInputChange("experience", e.target.value)}
                      placeholder="Décrivez votre expérience dans les domaines liés à nos activités..."
                      rows={4}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="disponibilite">Disponibilité</Label>
                    <Select
                      value={formData.disponibilite}
                      onValueChange={(value) => handleInputChange("disponibilite", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez votre disponibilité" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="temps-plein">Temps plein</SelectItem>
                        <SelectItem value="temps-partiel">Temps partiel</SelectItem>
                        <SelectItem value="weekends">Week-ends uniquement</SelectItem>
                        <SelectItem value="ponctuel">Missions ponctuelles</SelectItem>
                        <SelectItem value="flexible">Flexible</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </TabsContent>

                <TabsContent value="3" className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Finalisation</h3>

                  <div className="space-y-6">
                    <div className="p-6 bg-blue-50 rounded-lg">
                      <h4 className="font-medium text-gray-900 mb-2">Documents à fournir</h4>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li className="flex items-center space-x-2">
                          <FileText className="h-4 w-4" />
                          <span>CV à jour (obligatoire)</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <FileText className="h-4 w-4" />
                          <span>Lettre de motivation (recommandée)</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <FileText className="h-4 w-4" />
                          <span>Diplômes et certifications (si applicable)</span>
                        </li>
                      </ul>
                      <Button variant="outline" className="mt-4 bg-transparent">
                        <Upload className="h-4 w-4 mr-2" />
                        Télécharger les documents
                      </Button>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <Checkbox
                          id="conditions"
                          checked={formData.accepteConditions}
                          onCheckedChange={(checked) => handleInputChange("accepteConditions", checked as boolean)}
                          required
                        />
                        <Label htmlFor="conditions" className="text-sm leading-relaxed">
                          J'accepte les{" "}
                          <a href="#" className="text-blue-600 hover:underline">
                            conditions d'adhésion
                          </a>{" "}
                          et la{" "}
                          <a href="#" className="text-blue-600 hover:underline">
                            politique de confidentialité
                          </a>{" "}
                          de World Promus Gabon *
                        </Label>
                      </div>

                      <div className="flex items-start space-x-3">
                        <Checkbox
                          id="newsletter"
                          checked={formData.accepteNewsletter}
                          onCheckedChange={(checked) => handleInputChange("accepteNewsletter", checked as boolean)}
                        />
                        <Label htmlFor="newsletter" className="text-sm leading-relaxed">
                          Je souhaite recevoir la newsletter et les informations sur les activités de l'organisation
                        </Label>
                      </div>
                    </div>

                    <div className="p-6 bg-green-50 rounded-lg">
                      <h4 className="font-medium text-gray-900 mb-2">Processus de validation</h4>
                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4" />
                          <span>Examen du dossier : 3-5 jours ouvrables</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4" />
                          <span>Entretien (si nécessaire) : par téléphone ou visioconférence</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4" />
                          <span>Notification de décision : par email</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              {/* Navigation buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t">
                <Button type="button" variant="outline" onClick={prevStep} disabled={currentStep === 1}>
                  Précédent
                </Button>

                {currentStep < 3 ? (
                  <Button type="button" onClick={nextStep}>
                    Suivant
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
                    disabled={isSubmitting || !formData.accepteConditions}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center space-x-2">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>Envoi en cours...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <Send className="h-5 w-5" />
                        <span>Soumettre ma candidature</span>
                      </div>
                    )}
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  )
}