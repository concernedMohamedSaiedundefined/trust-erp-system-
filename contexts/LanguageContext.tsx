"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type Language = "ar" | "en"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  ar: {
    "company.name": "شركة تراست للتصدير",
    "company.tagline": "نظام المحاسبة والإدارة المتكامل",
    "dashboard.welcome": "مرحباً بك في لوحة التحكم",
    "dashboard.overview": "نظرة شاملة على أداء شركة تراست للتصدير",
    "nav.customers": "إدارة العملاء",
    "nav.suppliers": "إدارة الموردين",
    "nav.products": "إدارة المنتجات",
    "nav.sales": "إدارة المبيعات",
    "nav.finance": "إدارة المالية",
    "common.add": "إضافة",
    "common.edit": "تعديل",
    "common.delete": "حذف",
    "common.view": "عرض",
    "common.save": "حفظ",
    "common.cancel": "إلغاء",
    "common.search": "البحث",
    "common.filter": "تصفية",
    "common.export": "تصدير",
    "common.import": "استيراد",
    "common.print": "طباعة",
    "common.loading": "جاري التحميل...",
    "common.error": "خطأ",
    "common.success": "نجح",
    "common.warning": "تحذير",
    "common.info": "معلومات",
  },
  en: {
    "company.name": "Trust for Export",
    "company.tagline": "Integrated Accounting & Management System",
    "dashboard.welcome": "Welcome to Dashboard",
    "dashboard.overview": "Comprehensive overview of Trust for Export performance",
    "nav.customers": "Customer Management",
    "nav.suppliers": "Supplier Management",
    "nav.products": "Product Management",
    "nav.sales": "Sales Management",
    "nav.finance": "Finance Management",
    "common.add": "Add",
    "common.edit": "Edit",
    "common.delete": "Delete",
    "common.view": "View",
    "common.save": "Save",
    "common.cancel": "Cancel",
    "common.search": "Search",
    "common.filter": "Filter",
    "common.export": "Export",
    "common.import": "Import",
    "common.print": "Print",
    "common.loading": "Loading...",
    "common.error": "Error",
    "common.success": "Success",
    "common.warning": "Warning",
    "common.info": "Info",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("ar")

  useEffect(() => {
    const storedLang = localStorage.getItem("trust_language") as Language
    if (storedLang && (storedLang === "ar" || storedLang === "en")) {
      setLanguage(storedLang)
    }
  }, [])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("trust_language", lang)
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"
    document.documentElement.lang = lang
  }

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)[typeof language]] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
