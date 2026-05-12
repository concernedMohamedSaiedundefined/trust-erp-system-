"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/AuthContext"
import { useLanguage } from "@/contexts/LanguageContext"
import { useData } from "@/contexts/DataContext"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import Header from "@/components/Header"
import {
  Settings,
  Save,
  Database,
  Shield,
  Bell,
  Palette,
  HardDrive,
  Download,
  Upload,
  RefreshCw,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Clock,
  FileText,
  Zap,
} from "lucide-react"
import { useRouter } from "next/navigation"

interface SystemSettings {
  autoSave: {
    enabled: boolean
    interval: number // seconds
    backupInterval: number // minutes
    keepBackups: number // days
  }
  notifications: {
    enabled: boolean
    saveSuccess: boolean
    saveError: boolean
    syncSuccess: boolean
    lowStorage: boolean
  }
  database: {
    autoBackup: boolean
    backupTime: string
    compressionEnabled: boolean
    maxSize: number // MB
  }
  security: {
    sessionTimeout: number // minutes
    passwordExpiry: number // days
    twoFactorAuth: boolean
    loginAttempts: number
  }
  display: {
    theme: "light" | "dark" | "auto"
    language: "ar" | "en"
    dateFormat: string
    currencyFormat: string
    itemsPerPage: number
  }
  performance: {
    cacheEnabled: boolean
    lazyLoading: boolean
    imageOptimization: boolean
    prefetchData: boolean
  }
  export: {
    defaultFormat: string
    includeMetadata: boolean
    compressExports: boolean
  }
}

export default function SettingsPage() {
  const { user } = useAuth()
  const { language, t } = useLanguage()
  const { syncData } = useData()
  const router = useRouter()

  const [settings, setSettings] = useState<SystemSettings>({
    autoSave: {
      enabled: true,
      interval: 2,
      backupInterval: 5,
      keepBackups: 7,
    },
    notifications: {
      enabled: true,
      saveSuccess: true,
      saveError: true,
      syncSuccess: true,
      lowStorage: true,
    },
    database: {
      autoBackup: true,
      backupTime: "00:00",
      compressionEnabled: true,
      maxSize: 100,
    },
    security: {
      sessionTimeout: 30,
      passwordExpiry: 90,
      twoFactorAuth: false,
      loginAttempts: 3,
    },
    display: {
      theme: "light",
      language: language,
      dateFormat: "DD/MM/YYYY",
      currencyFormat: "SAR",
      itemsPerPage: 10,
    },
    performance: {
      cacheEnabled: true,
      lazyLoading: true,
      imageOptimization: true,
      prefetchData: false,
    },
    export: {
      defaultFormat: "pdf",
      includeMetadata: true,
      compressExports: false,
    },
  })

  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const [storageInfo, setStorageInfo] = useState({ used: 0, total: 0 })

  useEffect(() => {
    // Check if user is admin
    if (user?.role !== "admin") {
      router.push("/")
      return
    }

    // Load settings from localStorage
    const savedSettings = localStorage.getItem("trust_system_settings")
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings))
    }

    // Calculate storage usage
    calculateStorage()
  }, [user, router])

  const calculateStorage = () => {
    let totalSize = 0
    for (const key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        totalSize += localStorage[key].length + key.length
      }
    }
    // Convert to MB and estimate total available (5MB typical for localStorage)
    setStorageInfo({
      used: Math.round((totalSize / 1024 / 1024) * 100) / 100,
      total: 5,
    })
  }

  const handleSaveSettings = async () => {
    setIsSaving(true)
    setSaveMessage(null)

    try {
      // Save to localStorage
      localStorage.setItem("trust_system_settings", JSON.stringify(settings))

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setSaveMessage({
        type: "success",
        text: language === "ar" ? "تم حفظ الإعدادات بنجاح" : "Settings saved successfully",
      })

      // Apply settings immediately
      applySettings()
    } catch (error) {
      setSaveMessage({
        type: "error",
        text: language === "ar" ? "حدث خطأ أثناء حفظ الإعدادات" : "Error saving settings",
      })
    } finally {
      setIsSaving(false)
      setTimeout(() => setSaveMessage(null), 3000)
    }
  }

  const applySettings = () => {
    // Apply language
    if (settings.display.language !== language) {
      // Language change would be handled by LanguageContext
    }

    // Apply auto-save settings
    localStorage.setItem("trust_auto_save", settings.autoSave.enabled.toString())
    localStorage.setItem("trust_auto_save_interval", settings.autoSave.interval.toString())

    // Request notification permission if enabled
    if (settings.notifications.enabled && "Notification" in window && Notification.permission === "default") {
      Notification.requestPermission()
    }
  }

  const handleResetSettings = () => {
    if (
      confirm(
        language === "ar"
          ? "هل أنت متأكد من إعادة تعيين جميع الإعدادات؟"
          : "Are you sure you want to reset all settings?",
      )
    ) {
      setSettings({
        autoSave: {
          enabled: true,
          interval: 2,
          backupInterval: 5,
          keepBackups: 7,
        },
        notifications: {
          enabled: true,
          saveSuccess: true,
          saveError: true,
          syncSuccess: true,
          lowStorage: true,
        },
        database: {
          autoBackup: true,
          backupTime: "00:00",
          compressionEnabled: true,
          maxSize: 100,
        },
        security: {
          sessionTimeout: 30,
          passwordExpiry: 90,
          twoFactorAuth: false,
          loginAttempts: 3,
        },
        display: {
          theme: "light",
          language: language,
          dateFormat: "DD/MM/YYYY",
          currencyFormat: "SAR",
          itemsPerPage: 10,
        },
        performance: {
          cacheEnabled: true,
          lazyLoading: true,
          imageOptimization: true,
          prefetchData: false,
        },
        export: {
          defaultFormat: "pdf",
          includeMetadata: true,
          compressExports: false,
        },
      })
      localStorage.removeItem("trust_system_settings")
    }
  }

  const handleExportSettings = () => {
    const dataStr = JSON.stringify(settings, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `trust-settings-${new Date().toISOString().split("T")[0]}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const handleImportSettings = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const imported = JSON.parse(e.target?.result as string)
          setSettings(imported)
          setSaveMessage({
            type: "success",
            text: language === "ar" ? "تم استيراد الإعدادات بنجاح" : "Settings imported successfully",
          })
        } catch (error) {
          setSaveMessage({
            type: "error",
            text: language === "ar" ? "فشل استيراد الإعدادات" : "Failed to import settings",
          })
        }
      }
      reader.readAsText(file)
    }
  }

  const handleClearCache = async () => {
    if (
      confirm(
        language === "ar"
          ? "هل أنت متأكد من حذف جميع البيانات المؤقتة؟"
          : "Are you sure you want to clear all cached data?",
      )
    ) {
      // Clear specific cache items but keep important data
      const keysToKeep = ["trust_user", "trust_data", "trust_system_settings"]
      for (const key in localStorage) {
        if (localStorage.hasOwnProperty(key) && !keysToKeep.some((k) => key.includes(k))) {
          localStorage.removeItem(key)
        }
      }

      calculateStorage()
      setSaveMessage({
        type: "success",
        text: language === "ar" ? "تم حذف البيانات المؤقتة" : "Cache cleared successfully",
      })
    }
  }

  const handleBackupNow = async () => {
    try {
      await syncData()
      const backupKey = `trust_manual_backup_${new Date().toISOString()}`
      const allData = localStorage.getItem("trust_data")
      if (allData) {
        localStorage.setItem(backupKey, allData)
        setSaveMessage({
          type: "success",
          text: language === "ar" ? "تم إنشاء نسخة احتياطية" : "Backup created successfully",
        })
      }
    } catch (error) {
      setSaveMessage({
        type: "error",
        text: language === "ar" ? "فشل إنشاء النسخة الاحتياطية" : "Backup failed",
      })
    }
  }

  if (user?.role !== "admin") {
    return null
  }

  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 ${language === "ar" ? "rtl" : "ltr"}`}
    >
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-800 mb-2 flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl">
                <Settings className="h-6 w-6 text-white" />
              </div>
              {language === "ar" ? "إعدادات النظام" : "System Settings"}
            </h1>
            <p className="text-slate-600">
              {language === "ar" ? "إدارة جميع إعدادات وتفضيلات النظام" : "Manage all system settings and preferences"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleExportSettings}>
              <Download className="h-4 w-4 mr-2" />
              {language === "ar" ? "تصدير" : "Export"}
            </Button>
            <Button variant="outline" size="sm" onClick={() => document.getElementById("import-settings")?.click()}>
              <Upload className="h-4 w-4 mr-2" />
              {language === "ar" ? "استيراد" : "Import"}
            </Button>
            <input id="import-settings" type="file" accept=".json" className="hidden" onChange={handleImportSettings} />
            <Button variant="outline" size="sm" onClick={handleResetSettings}>
              <RefreshCw className="h-4 w-4 mr-2" />
              {language === "ar" ? "إعادة تعيين" : "Reset"}
            </Button>
            <Button
              onClick={handleSaveSettings}
              disabled={isSaving}
              className="bg-gradient-to-r from-blue-600 to-purple-600"
            >
              <Save className="h-4 w-4 mr-2" />
              {isSaving
                ? language === "ar"
                  ? "جاري الحفظ..."
                  : "Saving..."
                : language === "ar"
                  ? "حفظ التغييرات"
                  : "Save Changes"}
            </Button>
          </div>
        </div>

        {saveMessage && (
          <Alert
            className={`mb-6 ${saveMessage.type === "success" ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"}`}
          >
            {saveMessage.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 text-green-600" />
            ) : (
              <AlertCircle className="h-4 w-4 text-red-600" />
            )}
            <AlertDescription className={saveMessage.type === "success" ? "text-green-800" : "text-red-800"}>
              {saveMessage.text}
            </AlertDescription>
          </Alert>
        )}

        {/* Storage Info */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 rounded-xl">
                  <HardDrive className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800">
                    {language === "ar" ? "استخدام التخزين" : "Storage Usage"}
                  </h3>
                  <p className="text-sm text-slate-600">
                    {storageInfo.used} MB {language === "ar" ? "من" : "of"} {storageInfo.total} MB
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-48 h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      (storageInfo.used / storageInfo.total) * 100 > 80
                        ? "bg-red-500"
                        : (storageInfo.used / storageInfo.total) * 100 > 50
                          ? "bg-yellow-500"
                          : "bg-green-500"
                    }`}
                    style={{ width: `${(storageInfo.used / storageInfo.total) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-semibold text-slate-700">
                  {Math.round((storageInfo.used / storageInfo.total) * 100)}%
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="general" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 gap-2">
            <TabsTrigger value="general" className="flex items-center gap-2">
              <Zap className="h-4 w-4" />
              {language === "ar" ? "عام" : "General"}
            </TabsTrigger>
            <TabsTrigger value="database" className="flex items-center gap-2">
              <Database className="h-4 w-4" />
              {language === "ar" ? "قاعدة البيانات" : "Database"}
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              {language === "ar" ? "الأمان" : "Security"}
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              {language === "ar" ? "الإشعارات" : "Notifications"}
            </TabsTrigger>
            <TabsTrigger value="display" className="flex items-center gap-2">
              <Palette className="h-4 w-4" />
              {language === "ar" ? "العرض" : "Display"}
            </TabsTrigger>
            <TabsTrigger value="performance" className="flex items-center gap-2">
              <Zap className="h-4 w-4" />
              {language === "ar" ? "الأداء" : "Performance"}
            </TabsTrigger>
            <TabsTrigger value="export" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              {language === "ar" ? "التصدير" : "Export"}
            </TabsTrigger>
            <TabsTrigger value="backup" className="flex items-center gap-2">
              <HardDrive className="h-4 w-4" />
              {language === "ar" ? "النسخ الاحتياطي" : "Backup"}
            </TabsTrigger>
          </TabsList>

          {/* General Settings */}
          <TabsContent value="general">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-blue-600" />
                  {language === "ar" ? "الإعدادات العامة" : "General Settings"}
                </CardTitle>
                <CardDescription>
                  {language === "ar" ? "إعدادات الحفظ التلقائي والنسخ الاحتياطي" : "Auto-save and backup settings"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">
                      {language === "ar" ? "تفعيل الحفظ التلقائي" : "Enable Auto-Save"}
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      {language === "ar" ? "حفظ البيانات تلقائياً عند التعديل" : "Automatically save data when modified"}
                    </p>
                  </div>
                  <Switch
                    checked={settings.autoSave.enabled}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, autoSave: { ...settings.autoSave, enabled: checked } })
                    }
                  />
                </div>

                <Separator />

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>{language === "ar" ? "فترة الحفظ التلقائي (ثانية)" : "Auto-Save Interval (seconds)"}</Label>
                    <div className="flex items-center gap-4">
                      <Slider
                        value={[settings.autoSave.interval]}
                        onValueChange={([value]) =>
                          setSettings({ ...settings, autoSave: { ...settings.autoSave, interval: value } })
                        }
                        min={1}
                        max={30}
                        step={1}
                        className="flex-1"
                      />
                      <Badge variant="secondary" className="min-w-[60px] justify-center">
                        {settings.autoSave.interval}s
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>{language === "ar" ? "فترة النسخ الاحتياطي (دقيقة)" : "Backup Interval (minutes)"}</Label>
                    <div className="flex items-center gap-4">
                      <Slider
                        value={[settings.autoSave.backupInterval]}
                        onValueChange={([value]) =>
                          setSettings({ ...settings, autoSave: { ...settings.autoSave, backupInterval: value } })
                        }
                        min={1}
                        max={60}
                        step={5}
                        className="flex-1"
                      />
                      <Badge variant="secondary" className="min-w-[60px] justify-center">
                        {settings.autoSave.backupInterval}m
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>{language === "ar" ? "الاحتفاظ بالنسخ (أيام)" : "Keep Backups (days)"}</Label>
                    <div className="flex items-center gap-4">
                      <Slider
                        value={[settings.autoSave.keepBackups]}
                        onValueChange={([value]) =>
                          setSettings({ ...settings, autoSave: { ...settings.autoSave, keepBackups: value } })
                        }
                        min={1}
                        max={30}
                        step={1}
                        className="flex-1"
                      />
                      <Badge variant="secondary" className="min-w-[60px] justify-center">
                        {settings.autoSave.keepBackups}d
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Database Settings */}
          <TabsContent value="database">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-green-600" />
                  {language === "ar" ? "إعدادات قاعدة البيانات" : "Database Settings"}
                </CardTitle>
                <CardDescription>
                  {language === "ar" ? "إدارة النسخ الاحتياطي وضغط البيانات" : "Manage backups and data compression"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">
                      {language === "ar" ? "النسخ الاحتياطي التلقائي" : "Auto Backup"}
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      {language === "ar" ? "نسخ احتياطي تلقائي يومي" : "Daily automatic backup"}
                    </p>
                  </div>
                  <Switch
                    checked={settings.database.autoBackup}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, database: { ...settings.database, autoBackup: checked } })
                    }
                  />
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label>{language === "ar" ? "وقت النسخ الاحتياطي" : "Backup Time"}</Label>
                  <Input
                    type="time"
                    value={settings.database.backupTime}
                    onChange={(e) =>
                      setSettings({ ...settings, database: { ...settings.database, backupTime: e.target.value } })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">{language === "ar" ? "ضغط البيانات" : "Data Compression"}</Label>
                    <p className="text-sm text-muted-foreground">
                      {language === "ar" ? "ضغط البيانات لتوفير المساحة" : "Compress data to save space"}
                    </p>
                  </div>
                  <Switch
                    checked={settings.database.compressionEnabled}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, database: { ...settings.database, compressionEnabled: checked } })
                    }
                  />
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label>{language === "ar" ? "الحد الأقصى لحجم قاعدة البيانات (MB)" : "Max Database Size (MB)"}</Label>
                  <div className="flex items-center gap-4">
                    <Slider
                      value={[settings.database.maxSize]}
                      onValueChange={([value]) =>
                        setSettings({ ...settings, database: { ...settings.database, maxSize: value } })
                      }
                      min={10}
                      max={500}
                      step={10}
                      className="flex-1"
                    />
                    <Badge variant="secondary" className="min-w-[80px] justify-center">
                      {settings.database.maxSize} MB
                    </Badge>
                  </div>
                </div>

                <Separator />

                <div className="flex gap-2">
                  <Button onClick={handleBackupNow} variant="outline" className="flex-1 bg-transparent">
                    <Download className="h-4 w-4 mr-2" />
                    {language === "ar" ? "نسخ احتياطي الآن" : "Backup Now"}
                  </Button>
                  <Button onClick={handleClearCache} variant="outline" className="flex-1 bg-transparent">
                    <Trash2 className="h-4 w-4 mr-2" />
                    {language === "ar" ? "حذف البيانات المؤقتة" : "Clear Cache"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Settings */}
          <TabsContent value="security">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-red-600" />
                  {language === "ar" ? "إعدادات الأمان" : "Security Settings"}
                </CardTitle>
                <CardDescription>
                  {language === "ar" ? "إدارة الأمان والصلاحيات" : "Manage security and permissions"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>{language === "ar" ? "مهلة الجلسة (دقيقة)" : "Session Timeout (minutes)"}</Label>
                  <div className="flex items-center gap-4">
                    <Slider
                      value={[settings.security.sessionTimeout]}
                      onValueChange={([value]) =>
                        setSettings({ ...settings, security: { ...settings.security, sessionTimeout: value } })
                      }
                      min={5}
                      max={120}
                      step={5}
                      className="flex-1"
                    />
                    <Badge variant="secondary" className="min-w-[60px] justify-center">
                      {settings.security.sessionTimeout}m
                    </Badge>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>{language === "ar" ? "انتهاء صلاحية كلمة المرور (يوم)" : "Password Expiry (days)"}</Label>
                  <div className="flex items-center gap-4">
                    <Slider
                      value={[settings.security.passwordExpiry]}
                      onValueChange={([value]) =>
                        setSettings({ ...settings, security: { ...settings.security, passwordExpiry: value } })
                      }
                      min={30}
                      max={365}
                      step={30}
                      className="flex-1"
                    />
                    <Badge variant="secondary" className="min-w-[60px] justify-center">
                      {settings.security.passwordExpiry}d
                    </Badge>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>{language === "ar" ? "محاولات تسجيل الدخول المسموحة" : "Allowed Login Attempts"}</Label>
                  <div className="flex items-center gap-4">
                    <Slider
                      value={[settings.security.loginAttempts]}
                      onValueChange={([value]) =>
                        setSettings({ ...settings, security: { ...settings.security, loginAttempts: value } })
                      }
                      min={1}
                      max={10}
                      step={1}
                      className="flex-1"
                    />
                    <Badge variant="secondary" className="min-w-[60px] justify-center">
                      {settings.security.loginAttempts}
                    </Badge>
                  </div>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">
                      {language === "ar" ? "المصادقة الثنائية" : "Two-Factor Authentication"}
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      {language === "ar" ? "طبقة أمان إضافية" : "Additional security layer"}
                    </p>
                  </div>
                  <Switch
                    checked={settings.security.twoFactorAuth}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, security: { ...settings.security, twoFactorAuth: checked } })
                    }
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Settings */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-yellow-600" />
                  {language === "ar" ? "إعدادات الإشعارات" : "Notification Settings"}
                </CardTitle>
                <CardDescription>
                  {language === "ar" ? "إدارة الإشعارات والتنبيهات" : "Manage notifications and alerts"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">
                      {language === "ar" ? "تفعيل الإشعارات" : "Enable Notifications"}
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      {language === "ar" ? "إشعارات النظام" : "System notifications"}
                    </p>
                  </div>
                  <Switch
                    checked={settings.notifications.enabled}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, notifications: { ...settings.notifications, enabled: checked } })
                    }
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <Label>{language === "ar" ? "إشعار الحفظ الناجح" : "Save Success Notification"}</Label>
                  <Switch
                    checked={settings.notifications.saveSuccess}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, notifications: { ...settings.notifications, saveSuccess: checked } })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label>{language === "ar" ? "إشعار خطأ الحفظ" : "Save Error Notification"}</Label>
                  <Switch
                    checked={settings.notifications.saveError}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, notifications: { ...settings.notifications, saveError: checked } })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label>{language === "ar" ? "إشعار المزامنة الناجحة" : "Sync Success Notification"}</Label>
                  <Switch
                    checked={settings.notifications.syncSuccess}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, notifications: { ...settings.notifications, syncSuccess: checked } })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label>{language === "ar" ? "تنبيه المساحة المنخفضة" : "Low Storage Alert"}</Label>
                  <Switch
                    checked={settings.notifications.lowStorage}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, notifications: { ...settings.notifications, lowStorage: checked } })
                    }
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Display Settings */}
          <TabsContent value="display">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="h-5 w-5 text-purple-600" />
                  {language === "ar" ? "إعدادات العرض" : "Display Settings"}
                </CardTitle>
                <CardDescription>
                  {language === "ar" ? "إدارة المظهر واللغة" : "Manage appearance and language"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>{language === "ar" ? "المظهر" : "Theme"}</Label>
                  <Select
                    value={settings.display.theme}
                    onValueChange={(value: "light" | "dark" | "auto") =>
                      setSettings({ ...settings, display: { ...settings.display, theme: value } })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">{language === "ar" ? "فاتح" : "Light"}</SelectItem>
                      <SelectItem value="dark">{language === "ar" ? "داكن" : "Dark"}</SelectItem>
                      <SelectItem value="auto">{language === "ar" ? "تلقائي" : "Auto"}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>{language === "ar" ? "اللغة" : "Language"}</Label>
                  <Select
                    value={settings.display.language}
                    onValueChange={(value: "ar" | "en") =>
                      setSettings({ ...settings, display: { ...settings.display, language: value } })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ar">العربية</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>{language === "ar" ? "تنسيق التاريخ" : "Date Format"}</Label>
                  <Select
                    value={settings.display.dateFormat}
                    onValueChange={(value) =>
                      setSettings({ ...settings, display: { ...settings.display, dateFormat: value } })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                      <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                      <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>{language === "ar" ? "العملة" : "Currency"}</Label>
                  <Select
                    value={settings.display.currencyFormat}
                    onValueChange={(value) =>
                      setSettings({ ...settings, display: { ...settings.display, currencyFormat: value } })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="SAR">SAR - ريال سعودي</SelectItem>
                      <SelectItem value="USD">USD - دولار أمريكي</SelectItem>
                      <SelectItem value="EUR">EUR - يورو</SelectItem>
                      <SelectItem value="GBP">GBP - جنيه إسترليني</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>{language === "ar" ? "عدد العناصر في الصفحة" : "Items Per Page"}</Label>
                  <div className="flex items-center gap-4">
                    <Slider
                      value={[settings.display.itemsPerPage]}
                      onValueChange={([value]) =>
                        setSettings({ ...settings, display: { ...settings.display, itemsPerPage: value } })
                      }
                      min={5}
                      max={100}
                      step={5}
                      className="flex-1"
                    />
                    <Badge variant="secondary" className="min-w-[60px] justify-center">
                      {settings.display.itemsPerPage}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Performance Settings */}
          <TabsContent value="performance">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-orange-600" />
                  {language === "ar" ? "إعدادات الأداء" : "Performance Settings"}
                </CardTitle>
                <CardDescription>
                  {language === "ar" ? "تحسين سرعة وأداء النظام" : "Optimize system speed and performance"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">{language === "ar" ? "تفعيل التخزين المؤقت" : "Enable Cache"}</Label>
                    <p className="text-sm text-muted-foreground">
                      {language === "ar" ? "تحسين السرعة بالتخزين المؤقت" : "Improve speed with caching"}
                    </p>
                  </div>
                  <Switch
                    checked={settings.performance.cacheEnabled}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, performance: { ...settings.performance, cacheEnabled: checked } })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">{language === "ar" ? "التحميل الكسول" : "Lazy Loading"}</Label>
                    <p className="text-sm text-muted-foreground">
                      {language === "ar" ? "تحميل المحتوى عند الحاجة" : "Load content when needed"}
                    </p>
                  </div>
                  <Switch
                    checked={settings.performance.lazyLoading}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, performance: { ...settings.performance, lazyLoading: checked } })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">{language === "ar" ? "تحسين الصور" : "Image Optimization"}</Label>
                    <p className="text-sm text-muted-foreground">
                      {language === "ar" ? "ضغط وتحسين الصور تلقائياً" : "Compress and optimize images automatically"}
                    </p>
                  </div>
                  <Switch
                    checked={settings.performance.imageOptimization}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, performance: { ...settings.performance, imageOptimization: checked } })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">{language === "ar" ? "التحميل المسبق" : "Prefetch Data"}</Label>
                    <p className="text-sm text-muted-foreground">
                      {language === "ar"
                        ? "تحميل البيانات مسبقاً للوصول السريع"
                        : "Load data in advance for quick access"}
                    </p>
                  </div>
                  <Switch
                    checked={settings.performance.prefetchData}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, performance: { ...settings.performance, prefetchData: checked } })
                    }
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Export Settings */}
          <TabsContent value="export">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-indigo-600" />
                  {language === "ar" ? "إعدادات التصدير" : "Export Settings"}
                </CardTitle>
                <CardDescription>
                  {language === "ar" ? "إدارة خيارات التصدير والطباعة" : "Manage export and print options"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>{language === "ar" ? "الصيغة الافتراضية للتصدير" : "Default Export Format"}</Label>
                  <Select
                    value={settings.export.defaultFormat}
                    onValueChange={(value) =>
                      setSettings({ ...settings, export: { ...settings.export, defaultFormat: value } })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pdf">PDF</SelectItem>
                      <SelectItem value="excel">Excel</SelectItem>
                      <SelectItem value="csv">CSV</SelectItem>
                      <SelectItem value="json">JSON</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">
                      {language === "ar" ? "تضمين البيانات الوصفية" : "Include Metadata"}
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      {language === "ar"
                        ? "إضافة معلومات إضافية للملفات المصدرة"
                        : "Add additional information to exported files"}
                    </p>
                  </div>
                  <Switch
                    checked={settings.export.includeMetadata}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, export: { ...settings.export, includeMetadata: checked } })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">
                      {language === "ar" ? "ضغط الملفات المصدرة" : "Compress Exports"}
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      {language === "ar" ? "ضغط الملفات لتقليل الحجم" : "Compress files to reduce size"}
                    </p>
                  </div>
                  <Switch
                    checked={settings.export.compressExports}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, export: { ...settings.export, compressExports: checked } })
                    }
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Backup Settings */}
          <TabsContent value="backup">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HardDrive className="h-5 w-5 text-cyan-600" />
                  {language === "ar" ? "إدارة النسخ الاحتياطي" : "Backup Management"}
                </CardTitle>
                <CardDescription>
                  {language === "ar" ? "عرض وإدارة النسخ الاحتياطية" : "View and manage backups"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Alert>
                  <Clock className="h-4 w-4" />
                  <AlertDescription>
                    {language === "ar"
                      ? "يتم إنشاء نسخ احتياطية تلقائية كل يوم وتخزينها محلياً في المتصفح"
                      : "Automatic backups are created daily and stored locally in the browser"}
                  </AlertDescription>
                </Alert>

                <div className="grid grid-cols-2 gap-4">
                  <Button onClick={handleBackupNow} className="flex items-center gap-2">
                    <Download className="h-4 w-4" />
                    {language === "ar" ? "إنشاء نسخة احتياطية" : "Create Backup"}
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                    <Upload className="h-4 w-4" />
                    {language === "ar" ? "استعادة نسخة احتياطية" : "Restore Backup"}
                  </Button>
                </div>

                <Separator />

                <div>
                  <h4 className="font-semibold mb-2">
                    {language === "ar" ? "النسخ الاحتياطية المتاحة" : "Available Backups"}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {language === "ar" ? "قريباً - قائمة النسخ الاحتياطية" : "Coming soon - Backup list"}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
