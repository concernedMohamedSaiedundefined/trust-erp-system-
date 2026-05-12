"use client"

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react"

interface DataContextType {
  isOnline: boolean
  lastSync: string
  isSaving: boolean
  saveStatus: "idle" | "saving" | "saved" | "error"
  updateData: (collection: string, data: any) => void
  getData: (collection: string) => any
  syncData: () => Promise<void>
  enableAutoSave: boolean
  toggleAutoSave: () => void
}

const DataContext = createContext<DataContextType | undefined>(undefined)

export function DataProvider({ children }: { children: ReactNode }) {
  const [isOnline, setIsOnline] = useState(true)
  const [lastSync, setLastSync] = useState(new Date().toISOString())
  const [dataStore, setDataStore] = useState<Record<string, any>>({})
  const [isSaving, setIsSaving] = useState(false)
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle")
  const [enableAutoSave, setEnableAutoSave] = useState(true)
  const [pendingSave, setPendingSave] = useState(false)

  useEffect(() => {
    // Check online status
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    // Load data from localStorage
    try {
      const storedData = localStorage.getItem("trust_data")
      const storedLastSync = localStorage.getItem("trust_last_sync")

      if (storedData) {
        setDataStore(JSON.parse(storedData))
      }

      if (storedLastSync) {
        setLastSync(storedLastSync)
      }
    } catch (error) {
      console.error("Error loading data from localStorage:", error)
      setSaveStatus("error")
    }

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [])

  // Auto-save functionality with debouncing
  useEffect(() => {
    if (!enableAutoSave || !pendingSave) return

    const timer = setTimeout(() => {
      saveToLocalStorage()
      setPendingSave(false)
    }, 2000) // Save after 2 seconds of no changes

    return () => clearTimeout(timer)
  }, [dataStore, pendingSave, enableAutoSave])

  // Periodic backup every 5 minutes
  useEffect(() => {
    if (!enableAutoSave) return

    const interval = setInterval(
      () => {
        saveToLocalStorage()
      },
      5 * 60 * 1000,
    ) // 5 minutes

    return () => clearInterval(interval)
  }, [enableAutoSave])

  const saveToLocalStorage = useCallback(() => {
    try {
      setIsSaving(true)
      setSaveStatus("saving")

      // Save main data
      localStorage.setItem("trust_data", JSON.stringify(dataStore))

      // Save timestamp
      const now = new Date().toISOString()
      localStorage.setItem("trust_last_sync", now)
      setLastSync(now)

      // Create backup every hour
      const lastBackup = localStorage.getItem("trust_last_backup")
      const lastBackupTime = lastBackup ? new Date(lastBackup).getTime() : 0
      const now_ms = new Date().getTime()

      if (now_ms - lastBackupTime > 60 * 60 * 1000) {
        // 1 hour
        const backupKey = `trust_backup_${new Date().toISOString().split("T")[0]}`
        localStorage.setItem(backupKey, JSON.stringify(dataStore))
        localStorage.setItem("trust_last_backup", now)

        // Clean old backups (keep last 7 days)
        cleanOldBackups()
      }

      setTimeout(() => {
        setIsSaving(false)
        setSaveStatus("saved")

        // Reset status after 2 seconds
        setTimeout(() => {
          setSaveStatus("idle")
        }, 2000)
      }, 500)
    } catch (error) {
      console.error("Error saving to localStorage:", error)
      setIsSaving(false)
      setSaveStatus("error")

      // Show error notification
      if (typeof window !== "undefined" && "Notification" in window && Notification.permission === "granted") {
        new Notification("خطأ في الحفظ", {
          body: "حدث خطأ أثناء حفظ البيانات. يرجى المحاولة مرة أخرى.",
          icon: "/icon-192x192.png",
        })
      }
    }
  }, [dataStore])

  const cleanOldBackups = () => {
    try {
      const keys = Object.keys(localStorage)
      const backupKeys = keys.filter((key) => key.startsWith("trust_backup_"))

      // Sort by date (newest first)
      backupKeys.sort().reverse()

      // Keep only last 7 backups
      backupKeys.slice(7).forEach((key) => {
        localStorage.removeItem(key)
      })
    } catch (error) {
      console.error("Error cleaning old backups:", error)
    }
  }

  const updateData = useCallback(
    (collection: string, data: any) => {
      setDataStore((prev) => {
        const newDataStore = { ...prev, [collection]: data }
        return newDataStore
      })

      if (enableAutoSave) {
        setPendingSave(true)
      } else {
        // Manual save if auto-save is disabled
        saveToLocalStorage()
      }
    },
    [enableAutoSave, saveToLocalStorage],
  )

  const getData = useCallback(
    (collection: string) => {
      return dataStore[collection] || []
    },
    [dataStore],
  )

  const syncData = async () => {
    try {
      setIsSaving(true)
      setSaveStatus("saving")

      // Simulate sync with server
      await new Promise((resolve) => setTimeout(resolve, 1000))

      await saveToLocalStorage()

      setIsSaving(false)
      setSaveStatus("saved")

      // Show success notification
      if (typeof window !== "undefined" && "Notification" in window && Notification.permission === "granted") {
        new Notification("تم المزامنة", {
          body: "تم مزامنة البيانات بنجاح",
          icon: "/icon-192x192.png",
        })
      }
    } catch (error) {
      console.error("Error syncing data:", error)
      setIsSaving(false)
      setSaveStatus("error")
    }
  }

  const toggleAutoSave = () => {
    setEnableAutoSave((prev) => !prev)
    localStorage.setItem("trust_auto_save", (!enableAutoSave).toString())
  }

  // Request notification permission on mount
  useEffect(() => {
    if (typeof window !== "undefined" && "Notification" in window && Notification.permission === "default") {
      Notification.requestPermission()
    }
  }, [])

  return (
    <DataContext.Provider
      value={{
        isOnline,
        lastSync,
        isSaving,
        saveStatus,
        updateData,
        getData,
        syncData,
        enableAutoSave,
        toggleAutoSave,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export const useData = () => {
  const context = useContext(DataContext)
  if (context === undefined) {
    throw new Error("useData must be used within a DataProvider")
  }
  return context
}
