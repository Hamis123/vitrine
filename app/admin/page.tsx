"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Plus, Package, Users, ShoppingCart, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useAuth } from "@/contexts/auth-context"
import { getArticles, getOrders, getUsers } from "@/lib/storage"
import { AdminArticleList } from "@/components/admin/admin-article-list"
import { AdminArticleForm } from "@/components/admin/admin-article-form"
import type { Article } from "@/lib/types"

export default function AdminPage() {
  const router = useRouter()
  const { user, isLoading } = useAuth()
  const [articles, setArticles] = useState<Article[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingArticle, setEditingArticle] = useState<Article | null>(null)
  const [stats, setStats] = useState({ articles: 0, orders: 0, clients: 0, revenue: 0 })

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "admin")) {
      router.push("/connexion")
    }
  }, [user, isLoading, router])

  useEffect(() => {
    refreshData()
  }, [])

  const refreshData = () => {
    const articlesData = getArticles()
    const ordersData = getOrders()
    const usersData = getUsers()

    setArticles(articlesData)
    setStats({
      articles: articlesData.length,
      orders: ordersData.length,
      clients: usersData.filter((u) => u.role === "client").length,
      revenue: ordersData.reduce((sum, order) => sum + order.total, 0),
    })
  }

  const handleEdit = (article: Article) => {
    setEditingArticle(article)
    setShowForm(true)
  }

  const handleCloseForm = () => {
    setShowForm(false)
    setEditingArticle(null)
    refreshData()
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
    }).format(price)
  }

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
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Tableau de bord</h1>
              <p className="text-muted-foreground">Gérez vos articles et suivez vos ventes</p>
            </div>
            <Button
              onClick={() => {
                setEditingArticle(null)
                setShowForm(true)
              }}
              className="gap-2"
            >
              <Plus className="h-4 w-4" />
              Nouvel article
            </Button>
          </div>

          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Articles</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.articles}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Commandes</CardTitle>
                <ShoppingCart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.orders}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Clients</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.clients}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Chiffre d'affaires</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatPrice(stats.revenue)}</div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Gestion des articles</CardTitle>
            </CardHeader>
            <CardContent>
              <AdminArticleList articles={articles} onEdit={handleEdit} onRefresh={refreshData} />
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />

      {showForm && <AdminArticleForm article={editingArticle} onClose={handleCloseForm} />}
    </div>
  )
}
