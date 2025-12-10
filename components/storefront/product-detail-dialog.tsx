"use client"

import Image from "next/image"
import { ShoppingCart, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import type { Article } from "@/lib/types"
import { useAuth } from "@/contexts/auth-context"
import { useCart } from "@/contexts/cart-context"
import { useRouter } from "next/navigation"

interface ProductDetailDialogProps {
  article: Article
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ProductDetailDialog({ article, open, onOpenChange }: ProductDetailDialogProps) {
  const { user } = useAuth()
  const { addToCart } = useCart()
  const router = useRouter()

  const handleAddToCart = () => {
    if (!user) {
      router.push("/connexion")
      onOpenChange(false)
      return
    }
    if (user.role === "client") {
      addToCart(article.id)
      onOpenChange(false)
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
    }).format(price)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{article.nom}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
            <Image src={article.imageUrl || "/placeholder.svg"} alt={article.nom} fill className="object-cover" />
          </div>
          <div className="flex flex-col">
            <Badge variant="secondary" className="mb-3 w-fit">
              {article.categorie}
            </Badge>
            <p className="mb-4 flex-1 text-muted-foreground">{article.description}</p>
            <div className="mb-4 flex items-center gap-2 text-sm">
              <Package className="h-4 w-4 text-muted-foreground" />
              <span className={article.stock > 0 ? "text-accent" : "text-destructive"}>
                {article.stock > 0 ? `${article.stock} en stock` : "Rupture de stock"}
              </span>
            </div>
            <p className="mb-4 text-2xl font-bold text-primary">{formatPrice(article.prix)}</p>
            <Button
              className="w-full gap-2"
              onClick={handleAddToCart}
              disabled={article.stock === 0 || user?.role === "admin"}
            >
              <ShoppingCart className="h-4 w-4" />
              {!user ? "Connectez-vous pour acheter" : user.role === "admin" ? "Mode Admin" : "Ajouter au panier"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
