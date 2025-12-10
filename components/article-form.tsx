"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { AlertCircle, X } from "lucide-react"
import type { Article } from "@/lib/types"

interface ArticleFormProps {
  article?: Article | null
  onSave: (article: Omit<Article, "id"> & { id?: string }) => void
  onCancel: () => void
}

interface FormErrors {
  imageUrl?: string
  nom?: string
  description?: string
  prix?: string
}

export function ArticleForm({ article, onSave, onCancel }: ArticleFormProps) {
  const [imageUrl, setImageUrl] = useState("")
  const [nom, setNom] = useState("")
  const [description, setDescription] = useState("")
  const [prix, setPrix] = useState("")
  const [errors, setErrors] = useState<FormErrors>({})

  useEffect(() => {
    if (article) {
      setImageUrl(article.imageUrl)
      setNom(article.nom)
      setDescription(article.description)
      setPrix(article.prix.toString())
    }
  }, [article])

  const validateUrl = (url: string): boolean => {
    if (!url) return true
    try {
      new URL(url)
      return true
    } catch {
      return false
    }
  }

  const validate = (): boolean => {
    const newErrors: FormErrors = {}

    if (!nom.trim()) {
      newErrors.nom = "Le nom est obligatoire"
    }

    if (imageUrl && !validateUrl(imageUrl)) {
      newErrors.imageUrl = "URL invalide"
    }

    if (description.length > 200) {
      newErrors.description = "La description ne doit pas dépasser 200 caractères"
    }

    const prixNum = Number.parseFloat(prix)
    if (!prix || isNaN(prixNum) || prixNum <= 0) {
      newErrors.prix = "Le prix doit être un nombre positif"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) {
      onSave({
        id: article?.id,
        imageUrl: imageUrl.trim(),
        nom: nom.trim(),
        description: description.trim(),
        prix: Number.parseFloat(prix),
      })
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>{article ? "Modifier l'article" : "Ajouter un article"}</CardTitle>
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="nom">
                Nom de l'article <span className="text-destructive">*</span>
              </Label>
              <Input
                id="nom"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                placeholder="Ex: Produit A"
                className={errors.nom ? "border-destructive" : ""}
              />
              {errors.nom && (
                <p className="text-sm text-destructive flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.nom}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="prix">
                Prix (€) <span className="text-destructive">*</span>
              </Label>
              <Input
                id="prix"
                type="number"
                step="0.01"
                min="0"
                value={prix}
                onChange={(e) => setPrix(e.target.value)}
                placeholder="Ex: 49.99"
                className={errors.prix ? "border-destructive" : ""}
              />
              {errors.prix && (
                <p className="text-sm text-destructive flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.prix}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="imageUrl">URL de l'image</Label>
            <Input
              id="imageUrl"
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://exemple.com/image.jpg"
              className={errors.imageUrl ? "border-destructive" : ""}
            />
            {errors.imageUrl && (
              <p className="text-sm text-destructive flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                {errors.imageUrl}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">
              Description <span className="text-muted-foreground text-xs">({description.length}/200)</span>
            </Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description courte de l'article..."
              rows={3}
              maxLength={200}
              className={errors.description ? "border-destructive" : ""}
            />
            {errors.description && (
              <p className="text-sm text-destructive flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                {errors.description}
              </p>
            )}
          </div>

          <div className="flex gap-2 justify-end">
            <Button type="button" variant="outline" onClick={onCancel}>
              Annuler
            </Button>
            <Button type="submit">{article ? "Enregistrer" : "Ajouter"}</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
