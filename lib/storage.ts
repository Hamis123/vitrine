import type { Article, User, CartItem, Order } from "./types"

const STORAGE_KEYS = {
  articles: "vitrine_articles",
  users: "vitrine_users",
  currentUser: "vitrine_current_user",
  cart: "vitrine_cart",
  orders: "vitrine_orders",
}

const SAMPLE_ARTICLES: Article[] = [
  {
    id: "1",
    nom: "Casque Bluetooth Premium",
    description: "Casque audio sans fil avec réduction de bruit active et autonomie de 30h",
    prix: 149.99,
    imageUrl: "/bluetooth-headphones-premium-black.jpg",
    categorie: "Électronique",
    stock: 25,
  },
  {
    id: "2",
    nom: "Veste en Cuir Élégante",
    description: "Veste en cuir véritable, coupe moderne et confortable",
    prix: 299.99,
    imageUrl: "/leather-jacket-elegant-brown.jpg",
    categorie: "Vêtements",
    stock: 12,
  },
  {
    id: "3",
    nom: "Lampe de Bureau LED",
    description: "Lampe design avec variateur d'intensité et port USB intégré",
    prix: 59.99,
    imageUrl: "/modern-led-desk-lamp-white.jpg",
    categorie: "Maison",
    stock: 40,
  },
  {
    id: "4",
    nom: "Montre Connectée Sport",
    description: "Montre GPS avec suivi cardiaque et 50+ modes sportifs",
    prix: 199.99,
    imageUrl: "/smart-watch-sport-black.jpg",
    categorie: "Sport",
    stock: 18,
  },
  {
    id: "5",
    nom: "Coffret Soins Visage",
    description: "Ensemble complet de soins pour une peau éclatante",
    prix: 79.99,
    imageUrl: "/skincare-gift-set-luxury.jpg",
    categorie: "Beauté",
    stock: 30,
  },
  {
    id: "6",
    nom: "Machine à Café Automatique",
    description: "Expresso automatique avec broyeur intégré et mousseur à lait",
    prix: 449.99,
    imageUrl: "/automatic-coffee-machine-silver.jpg",
    categorie: "Maison",
    stock: 8,
  },
  {
    id: "7",
    nom: "Sneakers Running Pro",
    description: "Chaussures de course légères avec amorti premium",
    prix: 129.99,
    imageUrl: "/running-shoes-sneakers-blue.jpg",
    categorie: "Sport",
    stock: 35,
  },
  {
    id: "8",
    nom: "Tablette Graphique",
    description: "Tablette de dessin professionnelle avec stylet sensible à la pression",
    prix: 249.99,
    imageUrl: "/graphics-tablet-drawing-pen.jpg",
    categorie: "Électronique",
    stock: 15,
  },
]

const DEFAULT_ADMIN: User = {
  id: "admin_1",
  email: "admin@vitrine.com",
  password: "admin123",
  nom: "Administrateur",
  role: "admin",
}

// Articles
export function getArticles(): Article[] {
  if (typeof window === "undefined") return []

  const stored = localStorage.getItem(STORAGE_KEYS.articles)
  if (!stored) {
    localStorage.setItem(STORAGE_KEYS.articles, JSON.stringify(SAMPLE_ARTICLES))
    return SAMPLE_ARTICLES
  }

  try {
    return JSON.parse(stored)
  } catch {
    return SAMPLE_ARTICLES
  }
}

export function saveArticle(article: Omit<Article, "id"> & { id?: string }): Article {
  const articles = getArticles()

  if (article.id) {
    const index = articles.findIndex((a) => a.id === article.id)
    if (index !== -1) {
      articles[index] = article as Article
    }
  } else {
    const newArticle: Article = {
      ...article,
      id: `article_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    }
    articles.push(newArticle)
    localStorage.setItem(STORAGE_KEYS.articles, JSON.stringify(articles))
    return newArticle
  }

  localStorage.setItem(STORAGE_KEYS.articles, JSON.stringify(articles))
  return article as Article
}

export function deleteArticle(id: string): void {
  const articles = getArticles()
  const filtered = articles.filter((a) => a.id !== id)
  localStorage.setItem(STORAGE_KEYS.articles, JSON.stringify(filtered))
}

export function getUsers(): User[] {
  if (typeof window === "undefined") return []

  const stored = localStorage.getItem(STORAGE_KEYS.users)
  if (!stored) {
    localStorage.setItem(STORAGE_KEYS.users, JSON.stringify([DEFAULT_ADMIN]))
    return [DEFAULT_ADMIN]
  }

  try {
    return JSON.parse(stored)
  } catch {
    return [DEFAULT_ADMIN]
  }
}

export function registerUser(user: Omit<User, "id">): User | null {
  const users = getUsers()

  if (users.some((u) => u.email === user.email)) {
    return null
  }

  const newUser: User = {
    ...user,
    id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
  }
  users.push(newUser)
  localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users))
  return newUser
}

export function loginUser(email: string, password: string): User | null {
  const users = getUsers()
  const user = users.find((u) => u.email === email && u.password === password)

  if (user) {
    localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(user))
    return user
  }
  return null
}

export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null

  const stored = localStorage.getItem(STORAGE_KEYS.currentUser)
  if (!stored) return null

  try {
    return JSON.parse(stored)
  } catch {
    return null
  }
}

export function logoutUser(): void {
  localStorage.removeItem(STORAGE_KEYS.currentUser)
  localStorage.removeItem(STORAGE_KEYS.cart)
}

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return []

  const stored = localStorage.getItem(STORAGE_KEYS.cart)
  if (!stored) return []

  try {
    return JSON.parse(stored)
  } catch {
    return []
  }
}

export function addToCart(articleId: string, quantite = 1): void {
  const cart = getCart()
  const existingIndex = cart.findIndex((item) => item.articleId === articleId)

  if (existingIndex !== -1) {
    cart[existingIndex].quantite += quantite
  } else {
    cart.push({ articleId, quantite })
  }

  localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart))
}

export function updateCartItem(articleId: string, quantite: number): void {
  const cart = getCart()
  const index = cart.findIndex((item) => item.articleId === articleId)

  if (index !== -1) {
    if (quantite <= 0) {
      cart.splice(index, 1)
    } else {
      cart[index].quantite = quantite
    }
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart))
  }
}

export function removeFromCart(articleId: string): void {
  const cart = getCart()
  const filtered = cart.filter((item) => item.articleId !== articleId)
  localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(filtered))
}

export function clearCart(): void {
  localStorage.removeItem(STORAGE_KEYS.cart)
}

export function getOrders(): Order[] {
  if (typeof window === "undefined") return []

  const stored = localStorage.getItem(STORAGE_KEYS.orders)
  if (!stored) return []

  try {
    return JSON.parse(stored)
  } catch {
    return []
  }
}

export function createOrder(userId: string, items: CartItem[], total: number): Order {
  const orders = getOrders()
  const newOrder: Order = {
    id: `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    userId,
    items,
    total,
    date: new Date().toISOString(),
    status: "en_attente",
  }
  orders.push(newOrder)
  localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders))
  clearCart()
  return newOrder
}

export function getUserOrders(userId: string): Order[] {
  return getOrders().filter((order) => order.userId === userId)
}
