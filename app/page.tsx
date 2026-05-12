"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/contexts/AuthContext"
import { useLanguage } from "@/contexts/LanguageContext"
import { useData } from "@/contexts/DataContext"
import LoginForm from "@/components/LoginForm"
import Header from "@/components/Header"
import {
  Users,
  Truck,
  Package,
  ShoppingCart,
  DollarSign,
  FileText,
  BarChart3,
  Shield,
  Warehouse,
  UserCheck,
  Scale,
  Heart,
  FolderOpen,
  TrendingUp,
  Monitor,
  Megaphone,
  ShoppingBag,
  Banknote,
  Activity,
  ArrowUp,
  ArrowDown,
} from "lucide-react"
import Link from "next/link"

const departments = [
  {
    id: "customers",
    nameAr: "إدارة العملاء",
    nameEn: "Customer Management",
    icon: Users,
    color: "from-blue-500 to-blue-600",
    count: 245,
    growth: "+12%",
  },
  {
    id: "suppliers",
    nameAr: "إدارة الموردين",
    nameEn: "Supplier Management",
    icon: Truck,
    color: "from-green-500 to-green-600",
    count: 89,
    growth: "+8%",
  },
  {
    id: "products",
    nameAr: "إدارة المنتجات والمحاصيل",
    nameEn: "Product & Crop Management",
    icon: Package,
    color: "from-orange-500 to-orange-600",
    count: 156,
    growth: "+15%",
  },
  {
    id: "sales",
    nameAr: "إدارة المبيعات",
    nameEn: "Sales Management",
    icon: TrendingUp,
    color: "from-lime-500 to-lime-600",
    count: 234,
    growth: "+22%",
  },
  {
    id: "shipping",
    nameAr: "إدارة الشحنات والتصدير",
    nameEn: "Shipping & Export Management",
    icon: ShoppingCart,
    color: "from-purple-500 to-purple-600",
    count: 78,
    growth: "+5%",
  },
  {
    id: "customs",
    nameAr: "إدارة التخليص الجمركي",
    nameEn: "Customs Clearance Management",
    icon: Shield,
    color: "from-red-500 to-red-600",
    count: 34,
    growth: "-2%",
  },
  {
    id: "accounts",
    nameAr: "إدارة الحسابات العامة",
    nameEn: "General Accounts Management",
    icon: DollarSign,
    color: "from-yellow-500 to-yellow-600",
    count: 0,
    growth: "0%",
  },
  {
    id: "warehouses",
    nameAr: "إدارة المخازن",
    nameEn: "Warehouse Management",
    icon: Warehouse,
    color: "from-indigo-500 to-indigo-600",
    count: 12,
    growth: "+3%",
  },
  {
    id: "hr",
    nameAr: "إدارة الموارد البشرية",
    nameEn: "Human Resources Management",
    icon: UserCheck,
    color: "from-pink-500 to-pink-600",
    count: 45,
    growth: "+7%",
  },
  {
    id: "legal",
    nameAr: "إدارة الشؤون القانونية",
    nameEn: "Legal Affairs Management",
    icon: Scale,
    color: "from-gray-500 to-gray-600",
    count: 8,
    growth: "+1%",
  },
  {
    id: "food-safety",
    nameAr: "إدارة سلامة الغذاء",
    nameEn: "Food Safety Management",
    icon: Heart,
    color: "from-red-400 to-red-500",
    count: 23,
    growth: "+4%",
  },
  {
    id: "procurement",
    nameAr: "إدارة المشتريات",
    nameEn: "Procurement Management",
    icon: ShoppingBag,
    color: "from-teal-500 to-teal-600",
    count: 123,
    growth: "+18%",
  },
  {
    id: "it",
    nameAr: "إدارة تقنية المعلومات",
    nameEn: "IT Management",
    icon: Monitor,
    color: "from-blue-600 to-blue-700",
    count: 89,
    growth: "+25%",
  },
  {
    id: "marketing",
    nameAr: "إدارة التسويق",
    nameEn: "Marketing Management",
    icon: Megaphone,
    color: "from-orange-600 to-orange-700",
    count: 67,
    growth: "+30%",
  },
  {
    id: "finance",
    nameAr: "إدارة المالية",
    nameEn: "Finance Management",
    icon: Banknote,
    color: "from-emerald-500 to-emerald-600",
    count: 156,
    growth: "+14%",
  },
  {
    id: "files",
    nameAr: "إدارة الملفات والمرفقات",
    nameEn: "File & Document Management",
    icon: FolderOpen,
    color: "from-slate-500 to-slate-600",
    count: 456,
    growth: "+9%",
  },
  {
    id: "reports",
    nameAr: "التقارير والتحليلات",
    nameEn: "Reports & Analytics",
    icon: BarChart3,
    color: "from-rose-500 to-rose-600",
    count: 0,
    growth: "0%",
  },
]

const quickStats = [
  {
    titleAr: "إجمالي المبيعات اليوم",
    titleEn: "Today's Total Sales",
    value: "125,430",
    currency: "SAR",
    change: "+12.5%",
    positive: true,
    icon: TrendingUp,
  },
  {
    titleAr: "الشحنات المعلقة",
    titleEn: "Pending Shipments",
    value: "23",
    currency: "",
    change: "-5",
    positive: true,
    icon: Package,
  },
  {
    titleAr: "المخزون الحالي",
    titleEn: "Current Inventory",
    value: "1,245",
    currency: "tons",
    change: "+2.3%",
    positive: true,
    icon: Warehouse,
  },
  {
    titleAr: "العملاء النشطين",
    titleEn: "Active Customers",
    value: "189",
    currency: "",
    change: "+8",
    positive: true,
    icon: Users,
  },
]

export default function Dashboard() {
  const { isAuthenticated } = useAuth()
  const { language, t } = useLanguage()
  const { isOnline } = useData()

  if (!isAuthenticated) {
    return <LoginForm />
  }

  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 ${language === "ar" ? "rtl" : "ltr"}`}
    >
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-slate-800 mb-2">
                {language === "ar" ? "مرحباً بك في لوحة التحكم" : "Welcome to Dashboard"}
              </h1>
              <p className="text-slate-600">
                {language === "ar"
                  ? "نظرة شاملة على أداء شركة تراست للتصدير"
                  : "Comprehensive overview of Trust for Export performance"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${isOnline ? "bg-green-500" : "bg-red-500"}`}></div>
              <span className="text-sm text-slate-600">
                {isOnline ? (language === "ar" ? "متصل" : "Online") : language === "ar" ? "غير متصل" : "Offline"}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {quickStats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <Card key={index} className="relative overflow-hidden hover:shadow-lg transition-all duration-300 group">
                <div className="absolute inset-0 bg-gradient-to-br from-white to-slate-50 group-hover:from-slate-50 group-hover:to-slate-100 transition-all duration-300"></div>
                <CardContent className="relative p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <Badge variant={stat.positive ? "default" : "destructive"} className="text-xs font-semibold">
                      {stat.positive ? <ArrowUp className="h-3 w-3 mr-1" /> : <ArrowDown className="h-3 w-3 mr-1" />}
                      {stat.change}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-600 mb-1">
                      {language === "ar" ? stat.titleAr : stat.titleEn}
                    </p>
                    <p className="text-2xl font-bold text-slate-900">
                      {stat.value}{" "}
                      {stat.currency &&
                        (language === "ar"
                          ? stat.currency === "SAR"
                            ? "ر.س"
                            : stat.currency === "tons"
                              ? "طن"
                              : stat.currency
                          : stat.currency)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Departments Grid */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">
            {language === "ar" ? "الإدارات والأقسام" : "Departments & Sections"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {departments.map((dept) => {
              const IconComponent = dept.icon
              const isPositiveGrowth = !dept.growth.startsWith("-")

              return (
                <Link key={dept.id} href={`/${dept.id}`}>
                  <Card className="group hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer relative overflow-hidden">
                    {/* Background Gradient */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${dept.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                    ></div>

                    <CardHeader className="pb-3 relative">
                      <div className="flex items-center justify-between mb-3">
                        <div
                          className={`p-3 rounded-xl bg-gradient-to-br ${dept.color} text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}
                        >
                          <IconComponent className="h-6 w-6" />
                        </div>
                        {dept.count > 0 && (
                          <div className="text-right">
                            <Badge variant="secondary" className="text-xs font-semibold mb-1">
                              {dept.count}
                            </Badge>
                            <div className="flex items-center gap-1">
                              {isPositiveGrowth ? (
                                <ArrowUp className="h-3 w-3 text-green-600" />
                              ) : (
                                <ArrowDown className="h-3 w-3 text-red-600" />
                              )}
                              <span
                                className={`text-xs font-medium ${isPositiveGrowth ? "text-green-600" : "text-red-600"}`}
                              >
                                {dept.growth}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    </CardHeader>

                    <CardContent className="pt-0 relative">
                      <CardTitle className="text-lg mb-2 text-slate-800 group-hover:text-slate-900 transition-colors">
                        {language === "ar" ? dept.nameAr : dept.nameEn}
                      </CardTitle>
                      <CardDescription className="text-sm text-slate-600">
                        {language === "ar" ? "إدارة شاملة ومتكاملة" : "Comprehensive Management"}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <Card className="bg-gradient-to-r from-white to-slate-50 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-blue-600" />
              {language === "ar" ? "الإجراءات السريعة" : "Quick Actions"}
            </CardTitle>
            <CardDescription>
              {language === "ar" ? "الوصول السريع للمهام الأكثر استخداماً" : "Quick access to most used tasks"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Link href="/customers">
                <Button className="h-16 w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-lg">
                  <div className="flex flex-col items-center gap-2">
                    <Users className="h-5 w-5" />
                    <span className="text-xs">{language === "ar" ? "عميل جديد" : "New Customer"}</span>
                  </div>
                </Button>
              </Link>
              <Link href="/products">
                <Button variant="outline" className="h-16 w-full hover:bg-slate-50 bg-transparent">
                  <div className="flex flex-col items-center gap-2">
                    <Package className="h-5 w-5" />
                    <span className="text-xs">{language === "ar" ? "منتج جديد" : "New Product"}</span>
                  </div>
                </Button>
              </Link>
              <Link href="/sales">
                <Button variant="outline" className="h-16 w-full hover:bg-slate-50 bg-transparent">
                  <div className="flex flex-col items-center gap-2">
                    <FileText className="h-5 w-5" />
                    <span className="text-xs">{language === "ar" ? "فاتورة جديدة" : "New Invoice"}</span>
                  </div>
                </Button>
              </Link>
              <Link href="/reports">
                <Button variant="outline" className="h-16 w-full hover:bg-slate-50 bg-transparent">
                  <div className="flex flex-col items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    <span className="text-xs">{language === "ar" ? "التقارير" : "Reports"}</span>
                  </div>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
