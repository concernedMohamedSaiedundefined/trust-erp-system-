"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface User {
  id: string
  username: string
  email: string
  fullName: string
  role: "admin" | "manager" | "editor" | "viewer"
  permissions: {
    customers: { read: boolean; write: boolean; delete: boolean }
    suppliers: { read: boolean; write: boolean; delete: boolean }
    products: { read: boolean; write: boolean; delete: boolean }
    sales: { read: boolean; write: boolean; delete: boolean }
    purchases: { read: boolean; write: boolean; delete: boolean }
    warehouses: { read: boolean; write: boolean; delete: boolean }
    finance: { read: boolean; write: boolean; delete: boolean }
    reports: { read: boolean; write: boolean; delete: boolean }
    settings: { read: boolean; write: boolean; delete: boolean }
  }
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
    // Check for stored auth
    const storedUser = localStorage.getItem("trust_user")
    if (storedUser) {
      const userData = JSON.parse(storedUser)
      setUser(userData)
      setIsAuthenticated(true)

      // Update user online status
      updateUserStatus(userData.id, true)
    }

    // Load all users
    loadUsers()

    // Update activity every 30 seconds
    const interval = setInterval(() => {
      if (storedUser) {
        const userData = JSON.parse(storedUser)
        updateUserActivity()
      }
    }, 30000)

    // Update activity on user interaction
    const handleUserActivity = () => {
      if (storedUser) {
        updateUserActivity()
      }
    }

    window.addEventListener("click", handleUserActivity)
    window.addEventListener("keypress", handleUserActivity)

    return () => {
      clearInterval(interval)
      window.removeEventListener("click", handleUserActivity)
      window.removeEventListener("keypress", handleUserActivity)
    }
  }, [])

  const loadUsers = () => {
    const savedUsers = localStorage.getItem("trust_users")
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers))
    }
  }

  const updateUserStatus = (userId: string, isOnline: boolean) => {
    const savedUsers = localStorage.getItem("trust_users")
    if (savedUsers) {
      const usersData = JSON.parse(savedUsers)
      const updatedUsers = usersData.map((u: User) =>
        u.id === userId ? { ...u, isOnline, lastSeen: new Date().toISOString() } : u,
      )
      localStorage.setItem("trust_users", JSON.stringify(updatedUsers))
      setUsers(updatedUsers)
    }
  }

  const updateUserActivity = () => {
    const storedUser = localStorage.getItem("trust_user")
    if (storedUser) {
      const userData = JSON.parse(storedUser)
      updateUserStatus(userData.id, true)
    }
  }

  const login = async (username: string, password: string): Promise<boolean> => {
    // Load users from localStorage
    const savedUsers = localStorage.getItem("trust_users")
    if (!savedUsers) return false

    const usersData = JSON.parse(savedUsers)
    const foundUser = usersData.find((u: any) => u.username === username && u.password === password)

    if (foundUser && foundUser.isActive) {
      const userToLogin: User = {
        id: foundUser.id,
        username: foundUser.username,
        email: foundUser.email,
        fullName: foundUser.fullName,
        role: foundUser.role,
        permissions: foundUser.permissions,
        isOnline: true,
        lastSeen: new Date().toISOString(),
      }

      setUser(userToLogin)
      setIsAuthenticated(true)
      localStorage.setItem("trust_user", JSON.stringify(userToLogin))

      // Update user status in users list
      updateUserStatus(foundUser.id, true)

      // Update last login
      const updatedUsers = usersData.map((u: any) =>
        u.id === foundUser.id ? { ...u, lastLogin: new Date().toISOString() } : u,
      )
      localStorage.setItem("trust_users", JSON.stringify(updatedUsers))

      return true
    }

    return false
  }

  const logout = () => {
    if (user) {
      // Update user offline status
      updateUserStatus(user.id, false)
    }

    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem("trust_user")
  }

  const hasPermission = (module: string, action: "read" | "write" | "delete"): boolean => {
    if (!user) return false
    if (user.role === "admin") return true

    const modulePermissions = user.permissions[module as keyof typeof user.permissions]
    return modulePermissions ? modulePermissions[action] : false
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
