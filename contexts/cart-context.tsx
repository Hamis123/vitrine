"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { CartItem, Article } from "@/lib/types"
import {
  getCart,
  addToCart as addToCartStorage,
  updateCartItem as updateCartItemStorage,
  removeFromCart as removeFromCartStorage,
  clearCart as clearCartStorage,
  getArticles,
} from "@/lib/storage"

interface CartContextType {
  items: CartItem[]
  itemCount: number
  total: number
  addToCart: (articleId: string, quantite?: number) => void
  updateQuantity: (articleId: string, quantite: number) => void
  removeItem: (articleId: string) => void
  clearCart: () => void
  getCartArticles: () => (Article & { quantite: number })[]
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  useEffect(() => {
    setItems(getCart())
  }, [])

  const refreshCart = () => {
    setItems(getCart())
  }

  const addToCart = (articleId: string, quantite = 1) => {
    addToCartStorage(articleId, quantite)
    refreshCart()
  }

  const updateQuantity = (articleId: string, quantite: number) => {
    updateCartItemStorage(articleId, quantite)
    refreshCart()
  }

  const removeItem = (articleId: string) => {
    removeFromCartStorage(articleId)
    refreshCart()
  }

  const clearCart = () => {
    clearCartStorage()
    refreshCart()
  }

  const getCartArticles = () => {
    const articles = getArticles()
    return items
      .map((item) => {
        const article = articles.find((a) => a.id === item.articleId)
        if (article) {
          return { ...article, quantite: item.quantite }
        }
        return null
      })
      .filter(Boolean) as (Article & { quantite: number })[]
  }

  const itemCount = items.reduce((sum, item) => sum + item.quantite, 0)

  const total = getCartArticles().reduce((sum, item) => sum + item.prix * item.quantite, 0)

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        total,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        getCartArticles,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
