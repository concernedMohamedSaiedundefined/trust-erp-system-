"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BarChart3,
  TrendingUp,
  Download,
  DollarSign,
  Users,
  Package,
  Truck,
  ArrowLeft,
  PieChart,
  Globe,
} from "lucide-react"
import Link from "next/link"

export default function ReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("monthly")
  const [selectedYear, setSelectedYear] = useState("2024")
  const [language, setLanguage] = useState<"ar" | "en">("ar")

  // Sample data for charts
  const salesData = [
    { month: language === "ar" ? "يناير" : "January", sales: 125000, profit: 25000 },
    { month: language === "ar" ? "فبراير" : "February", sales: 145000, profit: 32000 },
    { month: language === "ar" ? "مارس" : "March", sales: 165000, profit: 38000 },
    { month: language === "ar" ? "أبريل" : "April", sales: 135000, profit: 28000 },
    { month: language === "ar" ? "مايو" : "May", sales: 175000, profit: 42000 },
    { month: language === "ar" ? "يونيو" : "June", sales: 195000, profit: 48000 },
  ]

  const topCustomers = [
    { name: "شركة الخليج للتجارة", amount: 250000, orders: 15 },
    { name: "أحمد محمد الأحمد", amount: 125000, orders: 8 },
    { name: "متجر الفواكه الطازجة", amount: 95000, orders: 12 },
    { name: "شركة النور للاستيراد", amount: 85000, orders: 6 },
    { name: "مؤسسة الأمل التجارية", amount: 75000, orders: 9 },
  ]

  const topProducts = [
    { name: "تمر المجهول", quantity: 5000, revenue: 225000 },
    { name: "برتقال أبو صرة", quantity: 8000, revenue: 64000 },
    { name: "لوز كاليفورنيا", quantity: 2000, revenue: 170000 },
    { name: "تمر السكري", quantity: 3500, revenue: 140000 },
    { name: "جوز عين الجمل", quantity: 1200, revenue: 96000 },
  ]

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "ar" ? "en" : "ar"))
  }

  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6 ${language === "ar" ? "rtl" : "ltr"}`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="outline" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
                <BarChart3 className="h-8 w-8 text-rose-600" />
                {language === "ar" ? "التقارير والتحليلات" : "Reports & Analytics"}
              </h1>
              <p className="text-slate-600 mt-1">
                {language === "ar"
                  ? "تقارير شاملة وتحليلات متقدمة للأعمال"
                  : "Comprehensive reports and advanced business analytics"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              onClick={toggleLanguage}
              variant="outline"
              size="sm"
              className="flex items-center gap-2 bg-transparent"
            >
              <Globe className="h-4 w-4" />
              {language === "ar" ? "English" : "العربية"}
            </Button>
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily">{language === "ar" ? "يومي" : "Daily"}</SelectItem>
                <SelectItem value="weekly">{language === "ar" ? "أسبوعي" : "Weekly"}</SelectItem>
                <SelectItem value="monthly">{language === "ar" ? "شهري" : "Monthly"}</SelectItem>
                <SelectItem value="yearly">{language === "ar" ? "سنوي" : "Yearly"}</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="w-24">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2024">2024</SelectItem>
                <SelectItem value="2023">2023</SelectItem>
                <SelectItem value="2022">2022</SelectItem>
              </SelectContent>
            </Select>
            <Button className="bg-rose-600 hover:bg-rose-700">
              <Download className="h-4 w-4 mr-2" />
              {language === "ar" ? "تصدير التقارير" : "Export Reports"}
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-100">
                    {language === "ar" ? "إجمالي المبيعات" : "Total Sales"}
                  </p>
                  <p className="text-2xl font-bold">1,040,000 {language === "ar" ? "ر.س" : "SAR"}</p>
                  <p className="text-sm text-green-200 mt-1">
                    +12.5% {language === "ar" ? "من الشهر الماضي" : "from last month"}
                  </p>
                </div>
                <DollarSign className="h-8 w-8 text-green-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-100">
                    {language === "ar" ? "عدد العملاء" : "Number of Customers"}
                  </p>
                  <p className="text-2xl font-bold">245</p>
                  <p className="text-sm text-blue-200 mt-1">+8 {language === "ar" ? "عملاء جدد" : "new customers"}</p>
                </div>
                <Users className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-orange-100">
                    {language === "ar" ? "المنتجات المباعة" : "Products Sold"}
                  </p>
                  <p className="text-2xl font-bold">19,700</p>
                  <p className="text-sm text-orange-200 mt-1">
                    +5.2% {language === "ar" ? "من الشهر الماضي" : "from last month"}
                  </p>
                </div>
                <Package className="h-8 w-8 text-orange-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-purple-100">{language === "ar" ? "الشحنات" : "Shipments"}</p>
                  <p className="text-2xl font-bold">78</p>
                  <p className="text-sm text-purple-200 mt-1">
                    +3 {language === "ar" ? "شحنات جديدة" : "new shipments"}
                  </p>
                </div>
                <Truck className="h-8 w-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Reports Tabs */}
        <Tabs defaultValue="sales" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="sales">{language === "ar" ? "تقارير المبيعات" : "Sales Reports"}</TabsTrigger>
            <TabsTrigger value="customers">{language === "ar" ? "تقارير العملاء" : "Customer Reports"}</TabsTrigger>
            <TabsTrigger value="products">{language === "ar" ? "تقارير المنتجات" : "Product Reports"}</TabsTrigger>
            <TabsTrigger value="financial">{language === "ar" ? "التقارير المالية" : "Financial Reports"}</TabsTrigger>
            <TabsTrigger value="operations">
              {language === "ar" ? "التقارير التشغيلية" : "Operations Reports"}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="sales" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Sales Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    {language === "ar" ? "مبيعات الأشهر الستة الماضية" : "Sales for the Last Six Months"}
                  </CardTitle>
                  <CardDescription>
                    {language === "ar" ? "مقارنة المبيعات والأرباح شهرياً" : "Monthly sales and profit comparison"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-80 flex items-end justify-between gap-2 p-4">
                    {salesData.map((data, index) => (
                      <div key={index} className="flex flex-col items-center gap-2 flex-1">
                        <div className="flex flex-col items-center gap-1 w-full">
                          <div
                            className="bg-blue-500 w-full rounded-t"
                            style={{ height: `${(data.sales / 200000) * 200}px` }}
                          />
                          <div className="bg-green-500 w-full" style={{ height: `${(data.profit / 50000) * 100}px` }} />
                        </div>
                        <span className="text-xs text-slate-600 text-center">{data.month}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-center gap-4 mt-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-blue-500 rounded"></div>
                      <span className="text-sm">{language === "ar" ? "المبيعات" : "Sales"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded"></div>
                      <span className="text-sm">{language === "ar" ? "الأرباح" : "Profits"}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Top Products */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    {language === "ar" ? "أفضل المنتجات مبيعاً" : "Top Selling Products"}
                  </CardTitle>
                  <CardDescription>
                    {language === "ar" ? "المنتجات الأكثر مبيعاً وإيراداً" : "Best selling products by revenue"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topProducts.map((product, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <div>
                          <p className="font-medium">{product.name}</p>
                          <p className="text-sm text-slate-600">
                            {product.quantity.toLocaleString()} {language === "ar" ? "وحدة" : "units"}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-green-600">
                            {product.revenue.toLocaleString()} {language === "ar" ? "ر.س" : "SAR"}
                          </p>
                          <p className="text-xs text-slate-500">#{index + 1}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="customers" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Top Customers */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    {language === "ar" ? "أفضل العملاء" : "Top Customers"}
                  </CardTitle>
                  <CardDescription>
                    {language === "ar"
                      ? "العملاء الأكثر شراءً وإنفاقاً"
                      : "Customers with highest purchases and spending"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topCustomers.map((customer, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <div>
                          <p className="font-medium">{customer.name}</p>
                          <p className="text-sm text-slate-600">
                            {customer.orders} {language === "ar" ? "طلبات" : "orders"}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-blue-600">
                            {customer.amount.toLocaleString()} {language === "ar" ? "ر.س" : "SAR"}
                          </p>
                          <p className="text-xs text-slate-500">#{index + 1}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Customer Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="h-5 w-5" />
                    {language === "ar" ? "توزيع العملاء حسب المنطقة" : "Customer Distribution by Region"}
                  </CardTitle>
                  <CardDescription>
                    {language === "ar" ? "التوزيع الجغرافي للعملاء" : "Geographic distribution of customers"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>{language === "ar" ? "السعودية" : "Saudi Arabia"}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-slate-200 rounded-full">
                          <div className="w-16 h-2 bg-blue-500 rounded-full"></div>
                        </div>
                        <span className="text-sm font-medium">65%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>{language === "ar" ? "الإمارات" : "UAE"}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-slate-200 rounded-full">
                          <div className="w-8 h-2 bg-green-500 rounded-full"></div>
                        </div>
                        <span className="text-sm font-medium">20%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>{language === "ar" ? "الكويت" : "Kuwait"}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-slate-200 rounded-full">
                          <div className="w-4 h-2 bg-orange-500 rounded-full"></div>
                        </div>
                        <span className="text-sm font-medium">10%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>{language === "ar" ? "أخرى" : "Others"}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-slate-200 rounded-full">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        </div>
                        <span className="text-sm font-medium">5%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="products" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>
                  {language === "ar" ? "تقارير المنتجات والمخزون" : "Product and Inventory Reports"}
                </CardTitle>
                <CardDescription>
                  {language === "ar"
                    ? "تحليل شامل لأداء المنتجات وحالة المخزون"
                    : "Comprehensive analysis of product performance and inventory status"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Package className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-600">
                    {language === "ar" ? "تقارير المنتجات قيد التطوير" : "Product reports under development"}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="financial" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{language === "ar" ? "التقارير المالية" : "Financial Reports"}</CardTitle>
                <CardDescription>
                  {language === "ar"
                    ? "الميزانية العمومية وقائمة الدخل والتدفقات النقدية"
                    : "Balance sheet, income statement and cash flows"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <DollarSign className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-600">
                    {language === "ar" ? "التقارير المالية قيد التطوير" : "Financial reports under development"}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="operations" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{language === "ar" ? "التقارير التشغيلية" : "Operations Reports"}</CardTitle>
                <CardDescription>
                  {language === "ar"
                    ? "تقارير الشحنات والتخليص الجمركي والعمليات اليومية"
                    : "Shipping, customs clearance and daily operations reports"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Truck className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-600">
                    {language === "ar" ? "التقارير التشغيلية قيد التطوير" : "Operations reports under development"}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
