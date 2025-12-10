"use client"

import type React from "react"
import { useState, useRef } from "react"
import Image from "next/image"
import { X, Upload, LinkIcon, ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { saveArticle } from "@/lib/storage"
import { CATEGORIES, type Article } from "@/lib/types"

interface AdminArticleFormProps {
  article: Article | null
  onClose: () => void
}

export function AdminArticleForm({ article, onClose }: AdminArticleFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [formData, setFormData] = useState({
    nom: article?.nom || "",
    description: article?.description || "",
    prix: article?.prix?.toString() || "",
    categorie: article?.categorie || CATEGORIES[0],
    stock: article?.stock?.toString() || "10",
    imageUrl: article?.imageUrl || "",
  })
  const [imageTab, setImageTab] = useState<"url" | "upload">("url")
  const [previewImage, setPreviewImage] = useState(article?.imageUrl || "")
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.nom.trim()) {
      newErrors.nom = "Le nom est requis"
    } else if (formData.nom.length > 100) {
      newErrors.nom = "Le nom ne doit pas dépasser 100 caractères"
    }

    if (!formData.description.trim()) {
      newErrors.description = "La description est requise"
    } else if (formData.description.length > 500) {
      newErrors.description = "La description ne doit pas dépasser 500 caractères"
    }

    const prix = Number.parseFloat(formData.prix)
    if (isNaN(prix) || prix <= 0) {
      newErrors.prix = "Le prix doit être un nombre positif"
    }

    const stock = Number.parseInt(formData.stock)
    if (isNaN(stock) || stock < 0) {
      newErrors.stock = "Le stock doit être un nombre positif ou zéro"
    }

    if (!previewImage) {
      newErrors.image = "Une image est requise"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    saveArticle({
      id: article?.id,
      nom: formData.nom.trim(),
      description: formData.description.trim(),
      prix: Number.parseFloat(formData.prix),
      categorie: formData.categorie,
      stock: Number.parseInt(formData.stock),
      imageUrl: previewImage,
    })

    onClose()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors({ ...errors, image: "L'image ne doit pas dépasser 5 Mo" })
        return
      }

      const reader = new FileReader()
      reader.onloadend = () => {
        const base64 = reader.result as string
        setPreviewImage(base64)
        setErrors({ ...errors, image: "" })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleUrlChange = (url: string) => {
    setFormData({ ...formData, imageUrl: url })
    if (url) {
      setPreviewImage(url)
    }
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{article ? "Modifier l'article" : "Nouvel article"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nom">Nom de l'article *</Label>
                <Input
                  id="nom"
                  value={formData.nom}
                  onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                  placeholder="Ex: Casque Bluetooth"
                  className={errors.nom ? "border-destructive" : ""}
                />
                {errors.nom && <p className="text-sm text-destructive">{errors.nom}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="categorie">Catégorie *</Label>
                <Select
                  value={formData.categorie}
                  onValueChange={(value) => setFormData({ ...formData, categorie: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="prix">Prix (€) *</Label>
                  <Input
                    id="prix"
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.prix}
                    onChange={(e) => setFormData({ ...formData, prix: e.target.value })}
                    placeholder="0.00"
                    className={errors.prix ? "border-destructive" : ""}
                  />
                  {errors.prix && <p className="text-sm text-destructive">{errors.prix}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="stock">Stock *</Label>
                  <Input
                    id="stock"
                    type="number"
                    min="0"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    placeholder="0"
                    className={errors.stock ? "border-destructive" : ""}
                  />
                  {errors.stock && <p className="text-sm text-destructive">{errors.stock}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Décrivez votre article..."
                  rows={4}
                  className={errors.description ? "border-destructive" : ""}
                />
                {errors.description && <p className="text-sm text-destructive">{errors.description}</p>}
                <p className="text-xs text-muted-foreground">{formData.description.length}/500 caractères</p>
              </div>
            </div>

            <div className="space-y-4">
              <Label>Image de l'article *</Label>
              <Tabs value={imageTab} onValueChange={(v) => setImageTab(v as "url" | "upload")}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="url" className="gap-2">
                    <LinkIcon className="h-4 w-4" />
                    URL
                  </TabsTrigger>
                  <TabsTrigger value="upload" className="gap-2">
                    <Upload className="h-4 w-4" />
                    Télécharger
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="url" className="space-y-4">
                  <Input
                    placeholder="https://example.com/image.jpg"
                    value={formData.imageUrl}
                    onChange={(e) => handleUrlChange(e.target.value)}
                  />
                </TabsContent>

                <TabsContent value="upload" className="space-y-4">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full gap-2 bg-transparent"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="h-4 w-4" />
                    Choisir une image
                  </Button>
                  <p className="text-xs text-muted-foreground">Formats: JPG, PNG, GIF. Max 5 Mo</p>
                </TabsContent>
              </Tabs>

              {errors.image && <p className="text-sm text-destructive">{errors.image}</p>}

              <div className="relative aspect-square overflow-hidden rounded-lg border bg-muted">
                {previewImage ? (
                  <>
                    <Image src={previewImage || "/placeholder.svg"} alt="Aperçu" fill className="object-cover" />
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      className="absolute right-2 top-2 h-8 w-8"
                      onClick={() => {
                        setPreviewImage("")
                        setFormData({ ...formData, imageUrl: "" })
                      }}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center text-muted-foreground">
                    <ImageIcon className="mb-2 h-12 w-12" />
                    <p className="text-sm">Aperçu de l'image</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={onClose} className="bg-transparent">
              Annuler
            </Button>
            <Button type="submit">{article ? "Enregistrer" : "Créer l'article"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
