"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { User } from "@/lib/types"
import { getCurrentUser, loginUser, logoutUser, registerUser } from "@/lib/storage"

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => User | null
  logout: () => void
  register: (user: Omit<User, "id">) => User | null
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const currentUser = getCurrentUser()
    setUser(currentUser)
    setIsLoading(false)
  }, [])

  const login = (email: string, password: string) => {
    const loggedInUser = loginUser(email, password)
    setUser(loggedInUser)
    return loggedInUser
  }

  const logout = () => {
    logoutUser()
    setUser(null)
  }

  const register = (userData: Omit<User, "id">) => {
    const newUser = registerUser(userData)
    if (newUser) {
      setUser(newUser)
    }
    return newUser
  }

  return <AuthContext.Provider value={{ user, isLoading, login, logout, register }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
