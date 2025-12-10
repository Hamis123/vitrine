"use client"

import { useState, useEffect } from "react"
import { ArticleGrid } from "./article-grid"
import { ArticleForm } from "./article-form"
import { SearchBar } from "./search-bar"
import { Button } from "@/components/ui/button"
import { Plus, Package } from "lucide-react"
import type { Article } from "@/lib/types"
import { getArticles, saveArticle, deleteArticle as removeArticle } from "@/lib/storage"

export function ArticleManager() {
  const [articles, setArticles] = useState<Article[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingArticle, setEditingArticle] = useState<Article | null>(null)

  useEffect(() => {
    setArticles(getArticles())
  }, [])

  const filteredArticles = articles.filter(
    (article) =>
      article.nom.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleSave = (article: Omit<Article, "id"> & { id?: string }) => {
    const savedArticle = saveArticle(article)
    if (editingArticle) {
      setArticles((prev) => prev.map((a) => (a.id === savedArticle.id ? savedArticle : a)))
    } else {
      setArticles((prev) => [...prev, savedArticle])
    }
    setIsFormOpen(false)
    setEditingArticle(null)
  }

  const handleEdit = (article: Article) => {
    setEditingArticle(article)
    setIsFormOpen(true)
  }

  const handleDelete = (id: string) => {
    removeArticle(id)
    setArticles((prev) => prev.filter((a) => a.id !== id))
  }

  const handleCancel = () => {
    setIsFormOpen(false)
    setEditingArticle(null)
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Package className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold text-foreground">Ma Vitrine</h1>
        </div>
        <p className="text-muted-foreground">Gérez vos articles exposés facilement</p>
      </header>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
        <Button onClick={() => setIsFormOpen(true)} className="shrink-0">
          <Plus className="h-4 w-4 mr-2" />
          Ajouter un article
        </Button>
      </div>

      {isFormOpen && (
        <div className="mb-8">
          <ArticleForm article={editingArticle} onSave={handleSave} onCancel={handleCancel} />
        </div>
      )}

      {filteredArticles.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          <Package className="h-16 w-16 mx-auto mb-4 opacity-50" />
          <p className="text-lg">
            {searchQuery ? "Aucun article trouvé pour cette recherche" : "Aucun article dans votre vitrine"}
          </p>
          {!searchQuery && <p className="text-sm mt-2">Cliquez sur "Ajouter un article" pour commencer</p>}
        </div>
      ) : (
        <ArticleGrid articles={filteredArticles} onEdit={handleEdit} onDelete={handleDelete} />
      )}
    </div>
  )
}
