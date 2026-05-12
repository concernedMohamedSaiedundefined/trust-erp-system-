"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useAuth } from "@/contexts/AuthContext"
import { useLanguage } from "@/contexts/LanguageContext"
import { Building2, User, Lock, Globe, AlertCircle } from "lucide-react"

export default function LoginForm() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const { login } = useAuth()
  const { language, setLanguage, t } = useLanguage()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      const success = await login(username, password)
      if (!success) {
        setError(language === "ar" ? "اسم المستخدم أو كلمة المرور غير صحيحة" : "Invalid username or password")
      }
    } catch (err) {
      setError(language === "ar" ? "حدث خطأ أثناء تسجيل الدخول" : "An error occurred during login")
    } finally {
      setIsLoading(false)
    }
  }

  const toggleLanguage = () => {
    setLanguage(language === "ar" ? "en" : "ar")
  }

  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex items-center justify-center p-4 ${language === "ar" ? "rtl" : "ltr"}`}
    >
      <div className="w-full max-w-md">
        {/* Language Toggle */}
        <div className="flex justify-end mb-4">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleLanguage}
            className="flex items-center gap-2 bg-transparent"
          >
            <Globe className="h-4 w-4" />
            {language === "ar" ? "English" : "العربية"}
          </Button>
        </div>

        <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center pb-8">
            <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg mb-4">
              <Building2 className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              {t("company.name")}
            </CardTitle>
            <CardDescription className="text-slate-600">{t("company.tagline")}</CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="username" className="text-slate-700">
                  {language === "ar" ? "اسم المستخدم" : "Username"}
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                  <Input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder={language === "ar" ? "أدخل اسم المستخدم" : "Enter username"}
                    className="pl-10 h-12"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-slate-700">
                  {language === "ar" ? "كلمة المرور" : "Password"}
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={language === "ar" ? "أدخل كلمة المرور" : "Enter password"}
                    className="pl-10 h-12"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-12 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold shadow-lg"
                disabled={isLoading}
              >
                {isLoading
                  ? language === "ar"
                    ? "جاري تسجيل الدخول..."
                    : "Signing in..."
                  : language === "ar"
                    ? "تسجيل الدخول"
                    : "Sign In"}
              </Button>
            </form>

            <div className="mt-8 p-4 bg-slate-50 rounded-lg">
              <h4 className="font-semibold text-slate-700 mb-2">
                {language === "ar" ? "حسابات تجريبية:" : "Demo Accounts:"}
              </h4>
              <div className="space-y-1 text-sm text-slate-600">
                <p>
                  <strong>admin</strong> - {language === "ar" ? "مدير النظام" : "System Admin"}
                </p>
                <p>
                  <strong>manager</strong> - {language === "ar" ? "مدير" : "Manager"}
                </p>
                <p>
                  <strong>editor</strong> - {language === "ar" ? "محرر" : "Editor"}
                </p>
                <p className="text-xs mt-2">
                  {language === "ar" ? "كلمة المرور لجميع الحسابات: 123456" : "Password for all accounts: 123456"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
