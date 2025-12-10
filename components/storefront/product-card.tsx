"use client"

import Image from "next/image"
import { ShoppingCart, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Article } from "@/lib/types"
import { useAuth } from "@/contexts/auth-context"
import { useCart } from "@/contexts/cart-context"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { ProductDetailDialog } from "./product-detail-dialog"

interface ProductCardProps {
  article: Article
}

export function ProductCard({ article }: ProductCardProps) {
  const { user } = useAuth()
  const { addToCart } = useCart()
  const router = useRouter()
  const [showDetail, setShowDetail] = useState(false)

  const handleAddToCart = () => {
    if (!user) {
      router.push("/connexion")
      return
    }
    if (user.role === "client") {
      addToCart(article.id)
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
    }).format(price)
  }

  return (
    <>
      <Card className="group overflow-hidden transition-all hover:shadow-lg">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={article.imageUrl || "/placeholder.svg"}
            alt={article.nom}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
            <Button size="sm" variant="secondary" className="flex-1 gap-1" onClick={() => setShowDetail(true)}>
              <Eye className="h-4 w-4" />
              Détails
            </Button>
          </div>
          {article.stock <= 5 && article.stock > 0 && (
            <Badge className="absolute right-2 top-2 bg-orange-500 text-white">Stock limité</Badge>
          )}
          {article.stock === 0 && <Badge className="absolute right-2 top-2 bg-destructive text-white">Rupture</Badge>}
        </div>
        <CardContent className="p-4">
          <Badge variant="secondary" className="mb-2">
            {article.categorie}
          </Badge>
          <h3 className="mb-1 line-clamp-1 font-semibold">{article.nom}</h3>
          <p className="mb-2 line-clamp-2 text-sm text-muted-foreground">{article.description}</p>
          <p className="text-lg font-bold text-primary">{formatPrice(article.prix)}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <Button
            className="w-full gap-2"
            onClick={handleAddToCart}
            disabled={article.stock === 0}
            variant={user?.role === "admin" ? "outline" : "default"}
          >
            <ShoppingCart className="h-4 w-4" />
            {!user ? "Connectez-vous" : user.role === "admin" ? "Mode Admin" : "Ajouter au panier"}
          </Button>
        </CardFooter>
      </Card>

      <ProductDetailDialog article={article} open={showDetail} onOpenChange={setShowDetail} />
    </>
  )
}
