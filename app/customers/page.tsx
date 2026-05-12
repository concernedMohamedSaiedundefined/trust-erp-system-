"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/contexts/AuthContext"
import { useLanguage } from "@/contexts/LanguageContext"
import { useData } from "@/contexts/DataContext"
import Header from "@/components/Header"
import FileUpload from "@/components/FileUpload"
import ExportDialog from "@/components/ExportDialog"
import MultiCurrencyAccount from "@/components/MultiCurrencyAccount"
import {
  Users,
  Plus,
  Search,
  Filter,
  Phone,
  Mail,
  MapPin,
  DollarSign,
  TrendingUp,
  ArrowLeft,
  Edit,
  Trash2,
  Eye,
  Globe,
} from "lucide-react"
import Link from "next/link"

interface Customer {
  id: string
  name: string
  phone: string
  email: string
  country: string
  city: string
  address: string
  businessType: string
  commercialRecord: string
  taxNumber: string
  totalInvoices: number
  paid: number
  remaining: number
  invoiceCount: number
  paymentType: "cash" | "credit"
  lastTransaction: string
  status: "active" | "inactive"
  primaryCurrency: "SAR" | "USD" | "EGP"
  secondaryCurrency?: "SAR" | "USD" | "EGP"
  exchangeRatePreference: "current" | "fixed" | "floating"
  notes: string
  attachments: any[]
  createdBy: string
  createdAt: string
  updatedAt: string
}

const sampleCustomers: Customer[] = [
  {
    id: "1",
    name: "أحمد محمد الأحمد",
    phone: "+966501234567",
    email: "ahmed@example.com",
    country: "السعودية",
    city: "الرياض",
    address: "حي الملك فهد، شارع الأمير محمد بن عبدالعزيز",
    businessType: "تجارة التجزئة",
    commercialRecord: "1010123456",
    taxNumber: "300123456789003",
    totalInvoices: 125000,
    paid: 100000,
    remaining: 25000,
    invoiceCount: 15,
    paymentType: "credit",
    lastTransaction: "2024-01-15",
    status: "active",
    primaryCurrency: "SAR",
    exchangeRatePreference: "current",
    notes: "عميل مميز، دفع منتظم",
    attachments: [],
    createdBy: "admin",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "2",
    name: "شركة الخليج للتجارة",
    phone: "+971501234567",
    email: "gulf@trading.com",
    country: "الإمارات",
    city: "دبي",
    address: "منطقة جبل علي الحرة",
    businessType: "استيراد وتصدير",
    commercialRecord: "1010234567",
    taxNumber: "300234567890003",
    totalInvoices: 250000,
    paid: 250000,
    remaining: 0,
    invoiceCount: 8,
    paymentType: "cash",
    lastTransaction: "2024-01-20",
    status: "active",
    primaryCurrency: "USD",
    secondaryCurrency: "SAR",
    exchangeRatePreference: "fixed",
    notes: "شركة كبيرة، طلبات منتظمة، تفضل التعامل بالدولار",
    attachments: [],
    createdBy: "manager",
    createdAt: "2024-01-05T00:00:00Z",
    updatedAt: "2024-01-20T14:20:00Z",
  },
  {
    id: "3",
    name: "شركة النيل للاستيراد",
    phone: "+201234567890",
    email: "nile@import.com",
    country: "مصر",
    city: "القاهرة",
    address: "مدينة نصر، شارع عباس العقاد",
    businessType: "استيراد المواد الغذائية",
    commercialRecord: "2020345678",
    taxNumber: "400345678901004",
    totalInvoices: 180000,
    paid: 150000,
    remaining: 30000,
    invoiceCount: 12,
    paymentType: "credit",
    lastTransaction: "2024-01-22",
    status: "active",
    primaryCurrency: "EGP",
    secondaryCurrency: "USD",
    exchangeRatePreference: "floating",
    notes: "عميل مصري، يفضل التعامل بالجنيه المصري",
    attachments: [],
    createdBy: "admin",
    createdAt: "2024-01-08T00:00:00Z",
    updatedAt: "2024-01-22T16:45:00Z",
  },
]

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(sampleCustomers)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [filterCurrency, setFilterCurrency] = useState<string>("all")
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  const { user, hasPermission } = useAuth()
  const { language, toggleLanguage } = useLanguage()
  const { updateData } = useData()

  const [newCustomer, setNewCustomer] = useState({
    name: "",
    phone: "",
    email: "",
    country: "",
    city: "",
    address: "",
    businessType: "",
    commercialRecord: "",
    taxNumber: "",
    primaryCurrency: "SAR" as const,
    secondaryCurrency: "" as const,
    exchangeRatePreference: "current" as const,
    notes: "",
    attachments: [],
  })

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm) ||
      customer.businessType.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = filterStatus === "all" || customer.status === filterStatus
    const matchesCurrency = filterCurrency === "all" || customer.primaryCurrency === filterCurrency

    return matchesSearch && matchesStatus && matchesCurrency
  })

  const handleAddCustomer = () => {
    if (!newCustomer.name || !newCustomer.phone || !newCustomer.email) {
      alert(language === "ar" ? "يرجى ملء جميع الحقول المطلوبة" : "Please fill all required fields")
      return
    }

    const customer: Customer = {
      id: Date.now().toString(),
      ...newCustomer,
      totalInvoices: 0,
      paid: 0,
      remaining: 0,
      invoiceCount: 0,
      paymentType: "cash",
      lastTransaction: new Date().toISOString().split("T")[0],
      status: "active",
      createdBy: user?.username || "unknown",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    const updatedCustomers = [...customers, customer]
    setCustomers(updatedCustomers)
    updateData("customers", updatedCustomers)

    setNewCustomer({
      name: "",
      phone: "",
      email: "",
      country: "",
      city: "",
      address: "",
      businessType: "",
      commercialRecord: "",
      taxNumber: "",
      primaryCurrency: "SAR",
      secondaryCurrency: "",
      exchangeRatePreference: "current",
      notes: "",
      attachments: [],
    })
    setIsAddDialogOpen(false)
  }

  const handleEditCustomer = () => {
    if (!selectedCustomer) return

    const updatedCustomers = customers.map((c) =>
      c.id === selectedCustomer.id ? { ...selectedCustomer, updatedAt: new Date().toISOString() } : c,
    )
    setCustomers(updatedCustomers)
    updateData("customers", updatedCustomers)
    setIsEditDialogOpen(false)
    setSelectedCustomer(null)
  }

  const handleDeleteCustomer = (customerId: string) => {
    if (!hasPermission("delete")) {
      alert(language === "ar" ? "ليس لديك صلاحية للحذف" : "You don't have permission to delete")
      return
    }

    if (
      confirm(language === "ar" ? "هل أنت متأكد من حذف هذا العميل؟" : "Are you sure you want to delete this customer?")
    ) {
      const updatedCustomers = customers.filter((c) => c.id !== customerId)
      setCustomers(updatedCustomers)
      updateData("customers", updatedCustomers)
    }
  }

  const totalCustomers = customers.length
  const activeCustomers = customers.filter((c) => c.status === "active").length
  const totalReceivables = customers.reduce((sum, c) => sum + c.remaining, 0)
  const totalRevenue = customers.reduce((sum, c) => sum + c.totalInvoices, 0)

  const getCurrencyBadge = (currency: string) => {
    const colors = {
      SAR: "bg-green-100 text-green-800",
      USD: "bg-blue-100 text-blue-800",
      EGP: "bg-yellow-100 text-yellow-800",
    }
    return <Badge className={colors[currency as keyof typeof colors] || "bg-gray-100 text-gray-800"}>{currency}</Badge>
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 ${language === "ar" ? "rtl" : "ltr"}`}>
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="outline" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
                <Users className="h-8 w-8 text-blue-600" />
                {language === "ar" ? "إدارة العملاء" : "Customer Management"}
              </h1>
              <p className="text-slate-600 mt-1">
                {language === "ar"
                  ? "إدارة شاملة لبيانات وحسابات العملاء متعددة العملات"
                  : "Comprehensive customer data and multi-currency account management"}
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
            <ExportDialog data={filteredCustomers} filename="customers" />
            {hasPermission("write") && (
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <Plus className="h-4 w-4 mr-2" />
                    {language === "ar" ? "إضافة عميل جديد" : "Add New Customer"}
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{language === "ar" ? "إضافة عميل جديد" : "Add New Customer"}</DialogTitle>
                    <DialogDescription>
                      {language === "ar" ? "أدخل بيانات العميل الجديد" : "Enter new customer details"}
                    </DialogDescription>
                  </DialogHeader>

                  <Tabs defaultValue="basic" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="basic">{language === "ar" ? "البيانات الأساسية" : "Basic Info"}</TabsTrigger>
                      <TabsTrigger value="business">
                        {language === "ar" ? "البيانات التجارية" : "Business Info"}
                      </TabsTrigger>
                      <TabsTrigger value="currency">
                        {language === "ar" ? "إعدادات العملة" : "Currency Settings"}
                      </TabsTrigger>
                      <TabsTrigger value="attachments">{language === "ar" ? "المرفقات" : "Attachments"}</TabsTrigger>
                    </TabsList>

                    <TabsContent value="basic" className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">{language === "ar" ? "الاسم بالكامل *" : "Full Name *"}</Label>
                          <Input
                            id="name"
                            value={newCustomer.name}
                            onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                            placeholder={language === "ar" ? "أدخل اسم العميل" : "Enter customer name"}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">{language === "ar" ? "رقم الهاتف *" : "Phone Number *"}</Label>
                          <Input
                            id="phone"
                            value={newCustomer.phone}
                            onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                            placeholder="+966501234567"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">{language === "ar" ? "البريد الإلكتروني *" : "Email Address *"}</Label>
                          <Input
                            id="email"
                            type="email"
                            value={newCustomer.email}
                            onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
                            placeholder="example@email.com"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="country">{language === "ar" ? "الدولة" : "Country"}</Label>
                          <Select onValueChange={(value) => setNewCustomer({ ...newCustomer, country: value })}>
                            <SelectTrigger>
                              <SelectValue placeholder={language === "ar" ? "اختر الدولة" : "Select Country"} />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="السعودية">السعودية / Saudi Arabia</SelectItem>
                              <SelectItem value="الإمارات">الإمارات / UAE</SelectItem>
                              <SelectItem value="الكويت">الكويت / Kuwait</SelectItem>
                              <SelectItem value="قطر">قطر / Qatar</SelectItem>
                              <SelectItem value="البحرين">البحرين / Bahrain</SelectItem>
                              <SelectItem value="عمان">عمان / Oman</SelectItem>
                              <SelectItem value="مصر">مصر / Egypt</SelectItem>
                              <SelectItem value="الأردن">الأردن / Jordan</SelectItem>
                              <SelectItem value="لبنان">لبنان / Lebanon</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="city">{language === "ar" ? "المدينة" : "City"}</Label>
                          <Input
                            id="city"
                            value={newCustomer.city}
                            onChange={(e) => setNewCustomer({ ...newCustomer, city: e.target.value })}
                            placeholder={language === "ar" ? "أدخل المدينة" : "Enter city"}
                          />
                        </div>
                        <div className="col-span-2 space-y-2">
                          <Label htmlFor="address">{language === "ar" ? "العنوان الكامل" : "Full Address"}</Label>
                          <Textarea
                            id="address"
                            value={newCustomer.address}
                            onChange={(e) => setNewCustomer({ ...newCustomer, address: e.target.value })}
                            placeholder={language === "ar" ? "أدخل العنوان الكامل" : "Enter full address"}
                            rows={3}
                          />
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="business" className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="businessType">{language === "ar" ? "النشاط التجاري" : "Business Type"}</Label>
                          <Input
                            id="businessType"
                            value={newCustomer.businessType}
                            onChange={(e) => setNewCustomer({ ...newCustomer, businessType: e.target.value })}
                            placeholder={language === "ar" ? "نوع النشاط التجاري" : "Type of business"}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="commercialRecord">
                            {language === "ar" ? "السجل التجاري" : "Commercial Record"}
                          </Label>
                          <Input
                            id="commercialRecord"
                            value={newCustomer.commercialRecord}
                            onChange={(e) => setNewCustomer({ ...newCustomer, commercialRecord: e.target.value })}
                            placeholder="1010123456"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="taxNumber">{language === "ar" ? "الرقم الضريبي" : "Tax Number"}</Label>
                          <Input
                            id="taxNumber"
                            value={newCustomer.taxNumber}
                            onChange={(e) => setNewCustomer({ ...newCustomer, taxNumber: e.target.value })}
                            placeholder="300123456789003"
                          />
                        </div>
                        <div className="col-span-2 space-y-2">
                          <Label htmlFor="notes">{language === "ar" ? "ملاحظات" : "Notes"}</Label>
                          <Textarea
                            id="notes"
                            value={newCustomer.notes}
                            onChange={(e) => setNewCustomer({ ...newCustomer, notes: e.target.value })}
                            placeholder={language === "ar" ? "ملاحظات إضافية" : "Additional notes"}
                            rows={3}
                          />
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="currency" className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="primaryCurrency">
                            {language === "ar" ? "العملة الأساسية *" : "Primary Currency *"}
                          </Label>
                          <Select
                            onValueChange={(value: any) => setNewCustomer({ ...newCustomer, primaryCurrency: value })}
                            defaultValue="SAR"
                          >
                            <SelectTrigger>
                              <SelectValue
                                placeholder={language === "ar" ? "اختر العملة الأساسية" : "Select primary currency"}
                              />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="SAR">ريال سعودي (SAR)</SelectItem>
                              <SelectItem value="USD">دولار أمريكي (USD)</SelectItem>
                              <SelectItem value="EGP">جنيه مصري (EGP)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="secondaryCurrency">
                            {language === "ar" ? "العملة الثانوية" : "Secondary Currency"}
                          </Label>
                          <Select
                            onValueChange={(value: any) =>
                              setNewCustomer({ ...newCustomer, secondaryCurrency: value === "none" ? "" : value })
                            }
                          >
                            <SelectTrigger>
                              <SelectValue
                                placeholder={
                                  language === "ar"
                                    ? "اختر العملة الثانوية (اختياري)"
                                    : "Select secondary currency (optional)"
                                }
                              />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="none">{language === "ar" ? "بدون" : "None"}</SelectItem>
                              <SelectItem value="SAR">ريال سعودي (SAR)</SelectItem>
                              <SelectItem value="USD">دولار أمريكي (USD)</SelectItem>
                              <SelectItem value="EGP">جنيه مصري (EGP)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="exchangeRatePreference">
                            {language === "ar" ? "تفضيل سعر الصرف" : "Exchange Rate Preference"}
                          </Label>
                          <Select
                            onValueChange={(value: any) =>
                              setNewCustomer({ ...newCustomer, exchangeRatePreference: value })
                            }
                            defaultValue="current"
                          >
                            <SelectTrigger>
                              <SelectValue
                                placeholder={
                                  language === "ar" ? "اختر تفضيل سعر الصرف" : "Select exchange rate preference"
                                }
                              />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="current">
                                {language === "ar" ? "السعر الحالي" : "Current Rate"}
                              </SelectItem>
                              <SelectItem value="fixed">{language === "ar" ? "سعر ثابت" : "Fixed Rate"}</SelectItem>
                              <SelectItem value="floating">
                                {language === "ar" ? "سعر متغير" : "Floating Rate"}
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <h4 className="font-medium text-blue-900 mb-2">
                          {language === "ar" ? "معلومات العملات:" : "Currency Information:"}
                        </h4>
                        <ul className="text-sm text-blue-800 space-y-1">
                          <li>
                            •{" "}
                            {language === "ar"
                              ? "العملة الأساسية: العملة الرئيسية للتعامل مع العميل"
                              : "Primary Currency: Main currency for customer transactions"}
                          </li>
                          <li>
                            •{" "}
                            {language === "ar"
                              ? "العملة الثانوية: عملة إضافية للمرونة في التعامل"
                              : "Secondary Currency: Additional currency for transaction flexibility"}
                          </li>
                          <li>
                            •{" "}
                            {language === "ar"
                              ? "السعر الحالي: استخدام سعر الصرف الحالي"
                              : "Current Rate: Use current exchange rate"}
                          </li>
                          <li>
                            •{" "}
                            {language === "ar"
                              ? "السعر الثابت: سعر صرف ثابت متفق عليه"
                              : "Fixed Rate: Agreed fixed exchange rate"}
                          </li>
                          <li>
                            •{" "}
                            {language === "ar"
                              ? "السعر المتغير: سعر صرف يتغير حسب السوق"
                              : "Floating Rate: Market-based exchange rate"}
                          </li>
                        </ul>
                      </div>
                    </TabsContent>

                    <TabsContent value="attachments">
                      <FileUpload
                        onFilesChange={(files) => setNewCustomer({ ...newCustomer, attachments: files })}
                        maxFiles={5}
                        maxSize={10}
                      />
                    </TabsContent>
                  </Tabs>

                  <div className="flex justify-end gap-2 mt-6">
                    <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                      {language === "ar" ? "إلغاء" : "Cancel"}
                    </Button>
                    <Button onClick={handleAddCustomer} className="bg-blue-600 hover:bg-blue-700">
                      {language === "ar" ? "إضافة العميل" : "Add Customer"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-100">
                    {language === "ar" ? "إجمالي العملاء" : "Total Customers"}
                  </p>
                  <p className="text-2xl font-bold">{totalCustomers}</p>
                </div>
                <Users className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-100">
                    {language === "ar" ? "العملاء النشطين" : "Active Customers"}
                  </p>
                  <p className="text-2xl font-bold">{activeCustomers}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-orange-100">
                    {language === "ar" ? "المبالغ المستحقة" : "Outstanding Amount"}
                  </p>
                  <p className="text-2xl font-bold">
                    {totalReceivables.toLocaleString()} {language === "ar" ? "ر.س" : "SAR"}
                  </p>
                </div>
                <DollarSign className="h-8 w-8 text-orange-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-purple-100">
                    {language === "ar" ? "إجمالي الإيرادات" : "Total Revenue"}
                  </p>
                  <p className="text-2xl font-bold">
                    {totalRevenue.toLocaleString()} {language === "ar" ? "ر.س" : "SAR"}
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                <Input
                  placeholder={
                    language === "ar"
                      ? "البحث في العملاء (الاسم، البريد الإلكتروني، رقم الهاتف)"
                      : "Search customers (name, email, phone)"
                  }
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{language === "ar" ? "جميع العملاء" : "All Customers"}</SelectItem>
                  <SelectItem value="active">{language === "ar" ? "نشط" : "Active"}</SelectItem>
                  <SelectItem value="inactive">{language === "ar" ? "غير نشط" : "Inactive"}</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterCurrency} onValueChange={setFilterCurrency}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{language === "ar" ? "جميع العملات" : "All Currencies"}</SelectItem>
                  <SelectItem value="SAR">ريال سعودي (SAR)</SelectItem>
                  <SelectItem value="USD">دولار أمريكي (USD)</SelectItem>
                  <SelectItem value="EGP">جنيه مصري (EGP)</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                {language === "ar" ? "تصفية متقدمة" : "Advanced Filter"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Customers Table */}
        <Card>
          <CardHeader>
            <CardTitle>{language === "ar" ? "قائمة العملاء" : "Customer List"}</CardTitle>
            <CardDescription>
              {language === "ar"
                ? "عرض جميع العملاء مع تفاصيل الحسابات والمعاملات"
                : "View all customers with account details and transactions"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{language === "ar" ? "اسم العميل" : "Customer Name"}</TableHead>
                    <TableHead>{language === "ar" ? "معلومات الاتصال" : "Contact Info"}</TableHead>
                    <TableHead>{language === "ar" ? "الموقع" : "Location"}</TableHead>
                    <TableHead>{language === "ar" ? "النشاط التجاري" : "Business Type"}</TableHead>
                    <TableHead>{language === "ar" ? "العملة الأساسية" : "Primary Currency"}</TableHead>
                    <TableHead>{language === "ar" ? "إجمالي الفواتير" : "Total Invoices"}</TableHead>
                    <TableHead>{language === "ar" ? "المدفوع" : "Paid"}</TableHead>
                    <TableHead>{language === "ar" ? "المتبقي" : "Remaining"}</TableHead>
                    <TableHead>{language === "ar" ? "نوع الدفع" : "Payment Type"}</TableHead>
                    <TableHead>{language === "ar" ? "الحالة" : "Status"}</TableHead>
                    <TableHead>{language === "ar" ? "الإجراءات" : "Actions"}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCustomers.map((customer) => (
                    <TableRow key={customer.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{customer.name}</p>
                          <p className="text-sm text-slate-500">
                            {language === "ar" ? "س.ت:" : "CR:"} {customer.commercialRecord}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-1 text-sm">
                            <Phone className="h-3 w-3" />
                            {customer.phone}
                          </div>
                          <div className="flex items-center gap-1 text-sm">
                            <Mail className="h-3 w-3" />
                            {customer.email}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm">
                          <MapPin className="h-3 w-3" />
                          {customer.city}, {customer.country}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{customer.businessType}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getCurrencyBadge(customer.primaryCurrency)}
                          {customer.secondaryCurrency && (
                            <span className="text-xs text-slate-500">+ {customer.secondaryCurrency}</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">
                        {customer.totalInvoices.toLocaleString()} {language === "ar" ? "ر.س" : "SAR"}
                      </TableCell>
                      <TableCell className="text-green-600 font-medium">
                        {customer.paid.toLocaleString()} {language === "ar" ? "ر.س" : "SAR"}
                      </TableCell>
                      <TableCell className="text-orange-600 font-medium">
                        {customer.remaining.toLocaleString()} {language === "ar" ? "ر.س" : "SAR"}
                      </TableCell>
                      <TableCell>
                        <Badge variant={customer.paymentType === "cash" ? "default" : "secondary"}>
                          {customer.paymentType === "cash"
                            ? language === "ar"
                              ? "نقدي"
                              : "Cash"
                            : language === "ar"
                              ? "آجل"
                              : "Credit"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={customer.status === "active" ? "default" : "secondary"}>
                          {customer.status === "active"
                            ? language === "ar"
                              ? "نشط"
                              : "Active"
                            : language === "ar"
                              ? "غير نشط"
                              : "Inactive"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setSelectedCustomer(customer)
                              setIsViewDialogOpen(true)
                            }}
                          >
                            <Eye className="h-3 w-3" />
                          </Button>
                          {hasPermission("write") && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setSelectedCustomer(customer)
                                setIsEditDialogOpen(true)
                              }}
                            >
                              <Edit className="h-3 w-3" />
                            </Button>
                          )}
                          {hasPermission("delete") && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleDeleteCustomer(customer.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* View Customer Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{language === "ar" ? "تفاصيل العميل" : "Customer Details"}</DialogTitle>
            </DialogHeader>
            {selectedCustomer && (
              <Tabs defaultValue="info" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="info">{language === "ar" ? "معلومات العميل" : "Customer Info"}</TabsTrigger>
                  <TabsTrigger value="accounts">{language === "ar" ? "الحسابات" : "Accounts"}</TabsTrigger>
                </TabsList>

                <TabsContent value="info" className="space-y-6">
                  <div className="flex items-center gap-4">
                    <Users className="h-8 w-8 text-blue-600" />
                    <div>
                      <h3 className="font-semibold text-lg">{selectedCustomer.name}</h3>
                      <p className="text-sm text-slate-500">{selectedCustomer.businessType}</p>
                    </div>
                    <div className="ml-auto flex gap-2">
                      {getCurrencyBadge(selectedCustomer.primaryCurrency)}
                      {selectedCustomer.secondaryCurrency && getCurrencyBadge(selectedCustomer.secondaryCurrency)}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-lg mb-3">
                        {language === "ar" ? "معلومات الاتصال" : "Contact Information"}
                      </h4>
                      <div className="space-y-2">
                        <div>
                          <Label className="text-sm font-medium text-slate-600">
                            {language === "ar" ? "الهاتف" : "Phone"}
                          </Label>
                          <p className="text-sm flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            {selectedCustomer.phone}
                          </p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-slate-600">
                            {language === "ar" ? "البريد الإلكتروني" : "Email"}
                          </Label>
                          <p className="text-sm flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {selectedCustomer.email}
                          </p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-slate-600">
                            {language === "ar" ? "الموقع" : "Location"}
                          </Label>
                          <p className="text-sm flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {selectedCustomer.city}, {selectedCustomer.country}
                          </p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-slate-600">
                            {language === "ar" ? "العنوان" : "Address"}
                          </Label>
                          <p className="text-sm">{selectedCustomer.address}</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-lg mb-3">
                        {language === "ar" ? "المعلومات التجارية" : "Business Information"}
                      </h4>
                      <div className="space-y-2">
                        <div>
                          <Label className="text-sm font-medium text-slate-600">
                            {language === "ar" ? "النشاط التجاري" : "Business Type"}
                          </Label>
                          <p className="text-sm">{selectedCustomer.businessType}</p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-slate-600">
                            {language === "ar" ? "السجل التجاري" : "Commercial Record"}
                          </Label>
                          <p className="text-sm font-mono">{selectedCustomer.commercialRecord}</p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-slate-600">
                            {language === "ar" ? "الرقم الضريبي" : "Tax Number"}
                          </Label>
                          <p className="text-sm font-mono">{selectedCustomer.taxNumber}</p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-slate-600">
                            {language === "ar" ? "تفضيل سعر الصرف" : "Exchange Rate Preference"}
                          </Label>
                          <Badge variant="outline">
                            {selectedCustomer.exchangeRatePreference === "current"
                              ? language === "ar"
                                ? "السعر الحالي"
                                : "Current Rate"
                              : selectedCustomer.exchangeRatePreference === "fixed"
                                ? language === "ar"
                                  ? "سعر ثابت"
                                  : "Fixed Rate"
                                : language === "ar"
                                  ? "سعر متغير"
                                  : "Floating Rate"}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-4">
                    <Card>
                      <CardContent className="p-4">
                        <div className="text-center">
                          <p className="text-sm text-slate-600">
                            {language === "ar" ? "إجمالي الفواتير" : "Total Invoices"}
                          </p>
                          <p className="text-xl font-bold text-blue-600">
                            {selectedCustomer.totalInvoices.toLocaleString()}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4">
                        <div className="text-center">
                          <p className="text-sm text-slate-600">{language === "ar" ? "المدفوع" : "Paid"}</p>
                          <p className="text-xl font-bold text-green-600">{selectedCustomer.paid.toLocaleString()}</p>
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4">
                        <div className="text-center">
                          <p className="text-sm text-slate-600">{language === "ar" ? "المتبقي" : "Remaining"}</p>
                          <p className="text-xl font-bold text-orange-600">
                            {selectedCustomer.remaining.toLocaleString()}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4">
                        <div className="text-center">
                          <p className="text-sm text-slate-600">
                            {language === "ar" ? "عدد الفواتير" : "Invoice Count"}
                          </p>
                          <p className="text-xl font-bold text-purple-600">{selectedCustomer.invoiceCount}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {selectedCustomer.notes && (
                    <div>
                      <Label className="text-sm font-medium text-slate-600">
                        {language === "ar" ? "ملاحظات" : "Notes"}
                      </Label>
                      <p className="text-sm mt-1">{selectedCustomer.notes}</p>
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="accounts">
                  <MultiCurrencyAccount
                    entityType="customer"
                    entityId={selectedCustomer.id}
                    entityName={selectedCustomer.name}
                  />
                </TabsContent>
              </Tabs>
            )}
          </DialogContent>
        </Dialog>
      </main>
    </div>
  )
}
