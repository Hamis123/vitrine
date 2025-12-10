"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useAuth } from "@/contexts/auth-context"
import { useCart } from "@/contexts/cart-context"
import { createOrder } from "@/lib/storage"
import type { Article } from "@/lib/types"

export default function PanierPage() {
  const router = useRouter()
  const { user, isLoading } = useAuth()
  const { getCartArticles, updateQuantity, removeItem, clearCart, total, itemCount } = useCart()
  const [cartItems, setCartItems] = useState<(Article & { quantite: number })[]>([])
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [orderConfirmed, setOrderConfirmed] = useState(false)

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "client")) {
      router.push("/connexion")
    }
  }, [user, isLoading, router])

  useEffect(() => {
    setCartItems(getCartArticles())
  }, [getCartArticles, itemCount])

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
    }).format(price)
  }

  const handleConfirmOrder = () => {
    if (user && cartItems.length > 0) {
      createOrder(
        user.id,
        cartItems.map((item) => ({ articleId: item.id, quantite: item.quantite })),
        total,
      )
      setOrderConfirmed(true)
      setShowConfirmDialog(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  if (orderConfirmed) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex flex-1 items-center justify-center px-4 py-12">
          <Card className="w-full max-w-md text-center">
            <CardContent className="pt-6">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent">
                <Check className="h-8 w-8 text-accent-foreground" />
              </div>
              <h2 className="mb-2 text-2xl font-bold">Commande confirmée !</h2>
              <p className="mb-6 text-muted-foreground">
                Merci pour votre commande. Vous recevrez bientôt une confirmation par email.
              </p>
              <div className="flex flex-col gap-2">
                <Link href="/mes-commandes">
                  <Button className="w-full">Voir mes commandes</Button>
                </Link>
                <Link href="/">
                  <Button variant="outline" className="w-full bg-transparent">
                    Continuer mes achats
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          <div className="mb-6 flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold">Mon Panier</h1>
            <span className="text-muted-foreground">
              ({itemCount} article{itemCount > 1 ? "s" : ""})
            </span>
          </div>

          {cartItems.length === 0 ? (
            <Card className="py-12 text-center">
              <CardContent>
                <ShoppingBag className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
                <h2 className="mb-2 text-xl font-semibold">Votre panier est vide</h2>
                <p className="mb-6 text-muted-foreground">Découvrez nos produits et ajoutez-les à votre panier</p>
                <Link href="/#produits">
                  <Button>Voir les produits</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="space-y-4 lg:col-span-2">
                {cartItems.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
                          <Image
                            src={item.imageUrl || "/placeholder.svg"}
                            alt={item.nom}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold">{item.nom}</h3>
                              <p className="text-sm text-muted-foreground">{item.categorie}</p>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-destructive hover:text-destructive"
                              onClick={() => removeItem(item.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <div className="mt-auto flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 bg-transparent"
                                onClick={() => updateQuantity(item.id, item.quantite - 1)}
                              >
                                <Minus className="h-4 w-4" />
                              </Button>
                              <span className="w-8 text-center font-medium">{item.quantite}</span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 bg-transparent"
                                onClick={() => updateQuantity(item.id, item.quantite + 1)}
                                disabled={item.quantite >= item.stock}
                              >
                                <Plus className="h-4 w-4" />
                              </Button>
                            </div>
                            <p className="font-semibold text-primary">{formatPrice(item.prix * item.quantite)}</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="lg:col-span-1">
                <Card className="sticky top-24">
                  <CardHeader>
                    <CardTitle>Récapitulatif</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Sous-total</span>
                      <span>{formatPrice(total)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Livraison</span>
                      <span className="text-accent">Gratuite</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-semibold">
                      <span>Total</span>
                      <span className="text-lg text-primary">{formatPrice(total)}</span>
                    </div>
                  </CardContent>
                  <CardFooter className="flex-col gap-2">
                    <Button className="w-full" size="lg" onClick={() => setShowConfirmDialog(true)}>
                      Confirmer la commande
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent" onClick={clearCart}>
                      Vider le panier
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />

      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmer votre commande</AlertDialogTitle>
            <AlertDialogDescription>
              Vous êtes sur le point de passer une commande de {formatPrice(total)} pour {itemCount} article
              {itemCount > 1 ? "s" : ""}. Voulez-vous continuer ?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmOrder}>Confirmer</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
