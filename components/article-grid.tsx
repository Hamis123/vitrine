"use client"

import { ArticleCard } from "./article-card"
import type { Article } from "@/lib/types"

interface ArticleGridProps {
  articles: Article[]
  onEdit: (article: Article) => void
  onDelete: (id: string) => void
}

export function ArticleGrid({ articles, onEdit, onDelete }: ArticleGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {articles.map((article) => (
        <ArticleCard
          key={article.id}
          article={article}
          onEdit={() => onEdit(article)}
          onDelete={() => onDelete(article.id)}
        />
      ))}
    </div>
  )
}
