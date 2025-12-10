"use client"

import { useState, useEffect, useMemo } from "react"
import { ProductCard } from "./product-card"
import { ProductFilters } from "./product-filters"
import { getArticles } from "@/lib/storage"
import type { Article } from "@/lib/types"

export function ProductGrid() {
  const [articles, setArticles] = useState<Article[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  useEffect(() => {
    setArticles(getArticles())
  }, [])

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesSearch =
        article.nom.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = selectedCategory === null || article.categorie === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [articles, searchQuery, selectedCategory])

  return (
    <section id="produits" className="py-16">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h2 className="mb-2 text-3xl font-bold">Nos Produits</h2>
          <p className="text-muted-foreground">Découvrez notre sélection de {articles.length} articles</p>
        </div>

        <ProductFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        {filteredArticles.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-lg text-muted-foreground">Aucun produit trouvé</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredArticles.map((article) => (
              <ProductCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
