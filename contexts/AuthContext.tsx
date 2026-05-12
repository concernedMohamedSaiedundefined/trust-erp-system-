"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface User {
  id: string
  username: string
  email: string
  fullName: string
  role: "admin" | "manager" | "editor" | "viewer"
  permissions: any
  isOnline: boolean
  lastSeen: string
}

interface AuthContextType {
  user: User | null
  users: User[]
  isAuthenticated: boolean
  login: (username: string, password: string) => Promise<boolean>
  logout: () => void
  hasPermission: (module: string, action: "read" | "write" | "delete") => boolean
  updateUserActivity: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [users, setUsers] = useState<User[]>([])
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const storedUser = localStorage.getItem("trust_user")

    if (storedUser) {
      const userData = JSON.parse(storedUser)
      setUser(userData)
      setIsAuthenticated(true)
    }
  }, [])

  const updateUserActivity = () => {
    console.log("User activity updated")
  }

  const login = async (
    username: string,
    password: string
  ): Promise<boolean> => {
    const demoUsers = [
      {
        id: "1",
        username: "admin",
        password: "123456",
        email: "admin@trust.com",
        fullName: "System Admin",
        role: "admin",
      },
      {
        id: "2",
        username: "manager",
        password: "123456",
        email: "manager@trust.com",
        fullName: "Manager",
        role: "manager",
      },
      {
        id: "3",
        username: "editor",
        password: "123456",
        email: "editor@trust.com",
        fullName: "Editor",
        role: "editor",
      },
    ]

    const foundUser = demoUsers.find(
      (u) => u.username === username && u.password === password
    )

    if (foundUser) {
      const userToLogin: User = {
        id: foundUser.id,
        username: foundUser.username,
        email: foundUser.email,
        fullName: foundUser.fullName,
        role: foundUser.role as any,
        permissions: {},
        isOnline: true,
        lastSeen: new Date().toISOString(),
      }

      setUser(userToLogin)
      setIsAuthenticated(true)

      localStorage.setItem("trust_user", JSON.stringify(userToLogin))

      return true
    }

    return false
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem("trust_user")
  }

  const hasPermission = () => {
    return true
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        users,
        isAuthenticated,
        login,
        logout,
        hasPermission,
        updateUserActivity,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)

  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }

  return context
}