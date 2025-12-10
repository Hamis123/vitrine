export interface Article {
  id: string
  imageUrl: string
  nom: string
  description: string
  prix: number
  categorie: string
  stock: number
}

export interface User {
  id: string
  email: string
  password: string
  nom: string
  role: "admin" | "client"
}

export interface CartItem {
  articleId: string
  quantite: number
}

export interface Order {
  id: string
  userId: string
  items: CartItem[]
  total: number
  date: string
  status: "en_attente" | "confirmee" | "livree"
}

export const CATEGORIES = ["Électronique", "Vêtements", "Maison", "Sport", "Beauté", "Alimentation"] as const

export type Category = (typeof CATEGORIES)[number]
