"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Package, Clock, CheckCircle, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useAuth } from "@/contexts/auth-context"
import { getUserOrders, getArticles } from "@/lib/storage"
import type { Order, Article } from "@/lib/types"

export default function MesCommandesPage() {
  const router = useRouter()
  const { user, isLoading } = useAuth()
  const [orders, setOrders] = useState<Order[]>([])
  const [articles, setArticles] = useState<Article[]>([])

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "client")) {
      router.push("/connexion")
    }
  }, [user, isLoading, router])

  useEffect(() => {
    if (user) {
      setOrders(getUserOrders(user.id).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()))
      setArticles(getArticles())
    }
  }, [user])

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
    }).format(price)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getStatusIcon = (status: Order["status"]) => {
    switch (status) {
      case "en_attente":
        return <Clock className="h-4 w-4" />
      case "confirmee":
        return <CheckCircle className="h-4 w-4" />
      case "livree":
        return <Truck className="h-4 w-4" />
    }
  }

  const getStatusLabel = (status: Order["status"]) => {
    switch (status) {
      case "en_attente":
        return "En attente"
      case "confirmee":
        return "Confirmée"
      case "livree":
        return "Livrée"
    }
  }

  const getStatusVariant = (status: Order["status"]) => {
    switch (status) {
      case "en_attente":
        return "secondary"
      case "confirmee":
        return "default"
      case "livree":
        return "outline"
    }
  }

  const getArticleById = (id: string) => articles.find((a) => a.id === id)

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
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
            <h1 className="text-2xl font-bold">Mes Commandes</h1>
          </div>

          {orders.length === 0 ? (
            <Card className="py-12 text-center">
              <CardContent>
                <Package className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
                <h2 className="mb-2 text-xl font-semibold">Aucune commande</h2>
                <p className="mb-6 text-muted-foreground">Vous n'avez pas encore passé de commande</p>
                <Link href="/#produits">
                  <Button>Découvrir nos produits</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <Card key={order.id}>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">Commande #{order.id.slice(-8).toUpperCase()}</CardTitle>
                      <p className="text-sm text-muted-foreground">{formatDate(order.date)}</p>
                    </div>
                    <Badge variant={getStatusVariant(order.status)} className="gap-1">
                      {getStatusIcon(order.status)}
                      {getStatusLabel(order.status)}
                    </Badge>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {order.items.map((item) => {
                        const article = getArticleById(item.articleId)
                        if (!article) return null
                        return (
                          <div key={item.articleId} className="flex items-center gap-4">
                            <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
                              <Image
                                src={article.imageUrl || "/placeholder.svg"}
                                alt={article.nom}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <p className="font-medium">{article.nom}</p>
                              <p className="text-sm text-muted-foreground">Quantité: {item.quantite}</p>
                            </div>
                            <p className="font-medium">{formatPrice(article.prix * item.quantite)}</p>
                          </div>
                        )
                      })}
                      <div className="flex justify-between border-t pt-4">
                        <span className="font-semibold">Total</span>
                        <span className="text-lg font-bold text-primary">{formatPrice(order.total)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
