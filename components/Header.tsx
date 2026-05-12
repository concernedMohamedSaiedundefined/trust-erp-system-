"use client"

import { useAuth } from "@/contexts/AuthContext"
import { useLanguage } from "@/contexts/LanguageContext"
import { useData } from "@/contexts/DataContext"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Bell, User, LogOut, Globe, Wifi, WifiOff, Save, CheckCircle2, AlertCircle, Loader2 } from "lucide-react"
import Link from "next/link"

export default function Header() {
  const { user, logout } = useAuth()
  const { language, toggleLanguage } = useLanguage()
  const { isOnline, lastSync, syncData, isSaving, saveStatus, enableAutoSave, toggleAutoSave } = useData()

  const getSaveStatusIcon = () => {
    switch (saveStatus) {
      case "saving":
        return <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
      case "saved":
        return <CheckCircle2 className="h-4 w-4 text-green-500" />
      case "error":
        return <AlertCircle className="h-4 w-4 text-red-500" />
      default:
        return <Save className="h-4 w-4 text-gray-400" />
    }
  }

  const getSaveStatusText = () => {
    switch (saveStatus) {
      case "saving":
        return language === "ar" ? "جاري الحفظ..." : "Saving..."
      case "saved":
        return language === "ar" ? "تم الحفظ" : "Saved"
      case "error":
        return language === "ar" ? "خطأ في الحفظ" : "Save Error"
      default:
        return language === "ar" ? "محفوظ" : "Saved"
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 text-white font-bold text-xl shadow-lg">
              T
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {language === "ar" ? "نظام الثقة" : "Trust System"}
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          {/* Save Status Indicator */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200">
            {getSaveStatusIcon()}
            <span className="text-sm font-medium text-slate-700">{getSaveStatusText()}</span>
          </div>

          {/* Online/Offline Status */}
          <Badge variant={isOnline ? "default" : "destructive"} className="flex items-center gap-1.5 px-3 py-1.5">
            {isOnline ? (
              <>
                <Wifi className="h-3.5 w-3.5" />
                <span>{language === "ar" ? "متصل" : "Online"}</span>
              </>
            ) : (
              <>
                <WifiOff className="h-3.5 w-3.5" />
                <span>{language === "ar" ? "غير متصل" : "Offline"}</span>
              </>
            )}
          </Badge>

          {/* Auto-Save Toggle */}
          <Button
            variant="outline"
            size="sm"
            onClick={toggleAutoSave}
            className={enableAutoSave ? "bg-green-50 border-green-200" : ""}
          >
            <Save className="h-4 w-4 mr-2" />
            {language === "ar" ? "حفظ تلقائي" : "Auto-Save"}
            {enableAutoSave && <CheckCircle2 className="h-3 w-3 ml-2 text-green-600" />}
          </Button>

          {/* Sync Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={syncData}
            disabled={isSaving}
            className="flex items-center gap-2 bg-transparent"
          >
            {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {language === "ar" ? "مزامنة" : "Sync"}
          </Button>

          {/* Language Toggle */}
          <Button
            variant="outline"
            size="sm"
            onClick={toggleLanguage}
            className="flex items-center gap-2 bg-transparent"
          >
            <Globe className="h-4 w-4" />
            {language === "ar" ? "English" : "العربية"}
          </Button>

          {/* Notifications */}
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1 right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
          </Button>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium">{user?.username}</p>
                  <p className="text-xs text-muted-foreground">{user?.email}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <div className="flex flex-col w-full">
                  <span className="text-xs text-muted-foreground">
                    {language === "ar" ? "آخر مزامنة:" : "Last sync:"}
                  </span>
                  <span className="text-xs font-mono">
                    {new Date(lastSync).toLocaleString(language === "ar" ? "ar-SA" : "en-US")}
                  </span>
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <div className="flex items-center justify-between w-full">
                  <span>{language === "ar" ? "الحفظ التلقائي" : "Auto-Save"}</span>
                  <Badge variant={enableAutoSave ? "default" : "secondary"}>
                    {enableAutoSave ? (language === "ar" ? "مفعل" : "ON") : language === "ar" ? "معطل" : "OFF"}
                  </Badge>
                </div>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={logout} className="text-red-600">
                <LogOut className="h-4 w-4 mr-2" />
                {language === "ar" ? "تسجيل الخروج" : "Logout"}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
