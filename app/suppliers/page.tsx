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
  Truck,
  Plus,
  Search,
  Filter,
  Phone,
  Mail,
  FileText,
  DollarSign,
  Package,
  ArrowLeft,
  Trash2,
  Globe,
} from "lucide-react"
import Link from "next/link"

interface Supplier {
  id: string
  name: string
  supplierType: string
  phone: string
  email: string
  address: string
  taxNumber: string
  commercialRecord: string
  totalSupplies: number
  paid: number
  remaining: number
  paymentType: "cash" | "credit"
  discounts: number
  bonuses: number
  status: "active" | "inactive"
  lastTransaction: string
  primaryCurrency: "SAR" | "USD" | "EGP"
  secondaryCurrency?: "SAR" | "USD" | "EGP"
  exchangeRatePreference: "current" | "fixed" | "floating"
  notes: string
  attachments: any[]
  createdBy: string
  createdAt: string
  updatedAt: string
}

const sampleSuppliers: Supplier[] = [
  {
    id: "1",
    name: "مزارع الخير للمنتجات الزراعية",
    supplierType: "منتجات زراعية",
    phone: "+966501234567",
    email: "alkheir@farms.com",
    address: "منطقة القصيم، بريدة",
    taxNumber: "300123456789003",
    commercialRecord: "1010123456",
    totalSupplies: 450000,
    paid: 400000,
    remaining: 50000,
    paymentType: "credit",
    discounts: 15000,
    bonuses: 5000,
    status: "active",
    lastTransaction: "2024-01-18",
    primaryCurrency: "SAR",
    exchangeRatePreference: "current",
    notes: "مورد موثوق، جودة عالية",
    attachments: [],
    createdBy: "admin",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-18T10:30:00Z",
  },
  {
    id: "2",
    name: "شركة النخيل للتمور",
    supplierType: "تمور ومنتجات النخيل",
    phone: "+966502345678",
    email: "dates@nakheel.com",
    address: "المدينة المنورة، العلا",
    taxNumber: "300234567890003",
    commercialRecord: "1010234567",
    totalSupplies: 320000,
    paid: 320000,
    remaining: 0,
    paymentType: "cash",
    discounts: 8000,
    bonuses: 12000,
    status: "active",
    lastTransaction: "2024-01-22",
    primaryCurrency: "SAR",
    exchangeRatePreference: "current",
    notes: "أفضل تمور في المملكة",
    attachments: [],
    createdBy: "manager",
    createdAt: "2024-01-05T00:00:00Z",
    updatedAt: "2024-01-22T14:20:00Z",
  },
  {
    id: "3",
    name: "شركة دلتا للاستيراد - مصر",
    supplierType: "استيراد وتصدير",
    phone: "+201234567890",
    email: "delta@import.eg",
    address: "الإسكندرية، منطقة الميناء",
    taxNumber: "400345678901004",
    commercialRecord: "2020345678",
    totalSupplies: 280000,
    paid: 250000,
    remaining: 30000,
    paymentType: "credit",
    discounts: 5000,
    bonuses: 8000,
    status: "active",
    lastTransaction: "2024-01-20",
    primaryCurrency: "EGP",
    secondaryCurrency: "USD",
    exchangeRatePreference: "floating",
    notes: "مورد مصري متخصص في الحمضيات والخضروات",
    attachments: [],
    createdBy: "admin",
    createdAt: "2024-01-08T00:00:00Z",
    updatedAt: "2024-01-20T16:45:00Z",
  },
]

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>(sampleSuppliers)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [filterCurrency, setFilterCurrency] = useState<string>("all")
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  const { user, hasPermission } = useAuth()
  const { language, toggleLanguage } = useLanguage()
  const { updateData } = useData()

  const [newSupplier, setNewSupplier] = useState({
    name: "",
    supplierType: "",
    phone: "",
    email: "",
    address: "",
    taxNumber: "",
    commercialRecord: "",
    primaryCurrency: "SAR" as const,
    secondaryCurrency: "" as const,
    exchangeRatePreference: "current" as const,
    notes: "",
    attachments: [],
  })

  const filteredSuppliers = suppliers.filter((supplier) => {
    const matchesSearch =
      supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      supplier.supplierType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      supplier.email.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = filterStatus === "all" || supplier.status === filterStatus
    const matchesCurrency = filterCurrency === "all" || supplier.primaryCurrency === filterCurrency

    return matchesSearch && matchesStatus && matchesCurrency
  })

  const handleAddSupplier = () => {
    if (!newSupplier.name || !newSupplier.phone || !newSupplier.email) {
      alert(language === "ar" ? "يرجى ملء جميع الحقول المطلوبة" : "Please fill all required fields")
      return
    }

    const supplier: Supplier = {
      id: Date.now().toString(),
      ...newSupplier,
      totalSupplies: 0,
      paid: 0,
      remaining: 0,
      paymentType: "cash",
      discounts: 0,
      bonuses: 0,
      status: "active",
      lastTransaction: new Date().toISOString().split("T")[0],
      createdBy: user?.username || "unknown",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    const updatedSuppliers = [...suppliers, supplier]
    setSuppliers(updatedSuppliers)
    updateData("suppliers", updatedSuppliers)

    setNewSupplier({
      name: "",
      supplierType: "",
      phone: "",
      email: "",
      address: "",
      taxNumber: "",
      commercialRecord: "",
      primaryCurrency: "SAR",
      secondaryCurrency: "",
      exchangeRatePreference: "current",
      notes: "",
      attachments: [],
    })
    setIsAddDialogOpen(false)
  }

  const handleDeleteSupplier = (supplierId: string) => {
    if (!hasPermission("delete")) {
      alert(language === "ar" ? "ليس لديك صلاحية للحذف" : "You don't have permission to delete")
      return
    }

    if (
      confirm(language === "ar" ? "هل أنت متأكد من حذف هذا المورد؟" : "Are you sure you want to delete this supplier?")
    ) {
      const updatedSuppliers = suppliers.filter((s) => s.id !== supplierId)
      setSuppliers(updatedSuppliers)
      updateData("suppliers", updatedSuppliers)
    }
  }

  const totalSuppliers = suppliers.length
  const activeSuppliers = suppliers.filter((s) => s.status === "active").length
  const totalPayables = suppliers.reduce((sum, s) => sum + s.remaining, 0)
  const totalPurchases = suppliers.reduce((sum, s) => sum + s.totalSupplies, 0)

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
                <Truck className="h-8 w-8 text-green-600" />
                {language === "ar" ? "إدارة الموردين" : "Supplier Management"}
              </h1>
              <p className="text-slate-600 mt-1">
                {language === "ar"
                  ? "إدارة شاملة لبيانات وحسابات الموردين متعددة العملات"
                  : "Comprehensive supplier data and multi-currency account management"}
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
            <ExportDialog data={filteredSuppliers} filename="suppliers" />
            {hasPermission("write") && (
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-green-600 hover:bg-green-700">
                    <Plus className="h-4 w-4 mr-2" />
                    {language === "ar" ? "إضافة مورد جديد" : "Add New Supplier"}
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{language === "ar" ? "إضافة مورد جديد" : "Add New Supplier"}</DialogTitle>
                    <DialogDescription>
                      {language === "ar" ? "أدخل بيانات المورد الجديد" : "Enter new supplier details"}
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
                          <Label htmlFor="name">{language === "ar" ? "اسم المورد *" : "Supplier Name *"}</Label>
                          <Input
                            id="name"
                            value={newSupplier.name}
                            onChange={(e) => setNewSupplier({ ...newSupplier, name: e.target.value })}
                            placeholder={language === "ar" ? "أدخل اسم المورد" : "Enter supplier name"}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="supplierType">{language === "ar" ? "نوع التوريد" : "Supply Type"}</Label>
                          <Select onValueChange={(value) => setNewSupplier({ ...newSupplier, supplierType: value })}>
                            <SelectTrigger>
                              <SelectValue
                                placeholder={language === "ar" ? "اختر نوع التوريد" : "Select supply type"}
                              />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Agricultural Products">
                                منتجات زراعية / Agricultural Products
                              </SelectItem>
                              <SelectItem value="Dates & Palm Products">
                                تمور ومنتجات النخيل / Dates & Palm Products
                              </SelectItem>
                              <SelectItem value="Vegetables & Fruits">خضروات وفواكه / Vegetables & Fruits</SelectItem>
                              <SelectItem value="Grains & Nuts">حبوب ومكسرات / Grains & Nuts</SelectItem>
                              <SelectItem value="Import & Export">استيراد وتصدير / Import & Export</SelectItem>
                              <SelectItem value="Other Products">منتجات أخرى / Other Products</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">{language === "ar" ? "رقم الهاتف *" : "Phone Number *"}</Label>
                          <Input
                            id="phone"
                            value={newSupplier.phone}
                            onChange={(e) => setNewSupplier({ ...newSupplier, phone: e.target.value })}
                            placeholder="+966501234567"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">{language === "ar" ? "البريد الإلكتروني *" : "Email Address *"}</Label>
                          <Input
                            id="email"
                            type="email"
                            value={newSupplier.email}
                            onChange={(e) => setNewSupplier({ ...newSupplier, email: e.target.value })}
                            placeholder="example@email.com"
                            required
                          />
                        </div>
                        <div className="col-span-2 space-y-2">
                          <Label htmlFor="address">{language === "ar" ? "العنوان الكامل" : "Full Address"}</Label>
                          <Textarea
                            id="address"
                            value={newSupplier.address}
                            onChange={(e) => setNewSupplier({ ...newSupplier, address: e.target.value })}
                            placeholder={language === "ar" ? "أدخل العنوان الكامل" : "Enter full address"}
                            rows={3}
                          />
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="business" className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="taxNumber">{language === "ar" ? "الرقم الضريبي" : "Tax Number"}</Label>
                          <Input
                            id="taxNumber"
                            value={newSupplier.taxNumber}
                            onChange={(e) => setNewSupplier({ ...newSupplier, taxNumber: e.target.value })}
                            placeholder="300123456789003"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="commercialRecord">
                            {language === "ar" ? "السجل التجاري" : "Commercial Record"}
                          </Label>
                          <Input
                            id="commercialRecord"
                            value={newSupplier.commercialRecord}
                            onChange={(e) => setNewSupplier({ ...newSupplier, commercialRecord: e.target.value })}
                            placeholder="1010123456"
                          />
                        </div>
                        <div className="col-span-2 space-y-2">
                          <Label htmlFor="notes">{language === "ar" ? "ملاحظات" : "Notes"}</Label>
                          <Textarea
                            id="notes"
                            value={newSupplier.notes}
                            onChange={(e) => setNewSupplier({ ...newSupplier, notes: e.target.value })}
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
                            onValueChange={(value: any) => setNewSupplier({ ...newSupplier, primaryCurrency: value })}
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
                            onValueChange={(value: any) => setNewSupplier({ ...newSupplier, secondaryCurrency: value })}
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
                              <SelectItem value="None">{language === "ar" ? "بدون" : "None"}</SelectItem>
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
                              setNewSupplier({ ...newSupplier, exchangeRatePreference: value })
                            }
                          >
                            <SelectTrigger>
                              <SelectValue
                                placeholder={
                                  language === "ar" ? "اختر تفضيل سعر الصرف" : "Select exchange rate preference"
                                }
                              />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Current Rate">
                                {language === "ar" ? "السعر الحالي" : "Current Rate"}
                              </SelectItem>
                              <SelectItem value="Fixed Rate">
                                {language === "ar" ? "سعر ثابت" : "Fixed Rate"}
                              </SelectItem>
                              <SelectItem value="Floating Rate">
                                {language === "ar" ? "سعر متغير" : "Floating Rate"}
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="p-4 bg-green-50 rounded-lg">
                        <h4 className="font-medium text-green-900 mb-2">
                          {language === "ar" ? "معلومات العملات للموردين:" : "Supplier Currency Information:"}
                        </h4>
                        <ul className="text-sm text-green-800 space-y-1">
                          <li>
                            •{" "}
                            {language === "ar"
                              ? "العملة الأساسية: العملة الرئيسية للتعامل مع المورد"
                              : "Primary Currency: Main currency for supplier transactions"}
                          </li>
                          <li>
                            •{" "}
                            {language === "ar"
                              ? "الموردين المصريين: يفضل استخدام الجنيه المصري (EGP)"
                              : "Egyptian Suppliers: Prefer Egyptian Pound (EGP)"}
                          </li>
                          <li>
                            •{" "}
                            {language === "ar"
                              ? "الموردين الدوليين: يمكن استخدام الدولار الأمريكي (USD)"
                              : "International Suppliers: Can use US Dollar (USD)"}
                          </li>
                        </ul>
                      </div>
                    </TabsContent>

                    <TabsContent value="attachments">
                      <FileUpload
                        onFilesChange={(files) => setNewSupplier({ ...newSupplier, attachments: files })}
                        maxFiles={5}
                        maxSize={10}
                      />
                    </TabsContent>
                  </Tabs>

                  <div className="flex justify-end gap-2 mt-6">
                    <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                      {language === "ar" ? "إلغاء" : "Cancel"}
                    </Button>
                    <Button onClick={handleAddSupplier} className="bg-green-600 hover:bg-green-700">
                      {language === "ar" ? "إضافة المورد" : "Add Supplier"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-100">
                    {language === "ar" ? "إجمالي الموردين" : "Total Suppliers"}
                  </p>
                  <p className="text-2xl font-bold">{totalSuppliers}</p>
                </div>
                <Truck className="h-8 w-8 text-green-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-100">
                    {language === "ar" ? "الموردين النشطين" : "Active Suppliers"}
                  </p>
                  <p className="text-2xl font-bold">{activeSuppliers}</p>
                </div>
                <Package className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-red-100">
                    {language === "ar" ? "المبالغ المستحقة" : "Outstanding Amount"}
                  </p>
                  <p className="text-2xl font-bold">
                    {totalPayables.toLocaleString()} {language === "ar" ? "ر.س" : "SAR"}
                  </p>
                </div>
                <DollarSign className="h-8 w-8 text-red-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-purple-100">
                    {language === "ar" ? "إجمالي المشتريات" : "Total Purchases"}
                  </p>
                  <p className="text-2xl font-bold">
                    {totalPurchases.toLocaleString()} {language === "ar" ? "ر.س" : "SAR"}
                  </p>
                </div>
                <FileText className="h-8 w-8 text-purple-200" />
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
                      ? "البحث في الموردين (الاسم، نوع التوريد، البريد الإلكتروني)"
                      : "Search suppliers (name, type, email)"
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
                  <SelectItem value="all">{language === "ar" ? "جميع الموردين" : "All Suppliers"}</SelectItem>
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

        {/* Suppliers Table */}
        <Card>
          <CardHeader>
            <CardTitle>{language === "ar" ? "قائمة الموردين" : "Supplier List"}</CardTitle>
            <CardDescription>
              {language === "ar"
                ? "عرض جميع الموردين مع تفاصيل الحسابات والتوريدات"
                : "View all suppliers with account details and supplies"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{language === "ar" ? "اسم المورد" : "Supplier Name"}</TableHead>
                    <TableHead>{language === "ar" ? "نوع التوريد" : "Supply Type"}</TableHead>
                    <TableHead>{language === "ar" ? "معلومات الاتصال" : "Contact Info"}</TableHead>
                    <TableHead>{language === "ar" ? "العملة الأساسية" : "Primary Currency"}</TableHead>
                    <TableHead>{language === "ar" ? "إجمالي التوريدات" : "Total Supplies"}</TableHead>
                    <TableHead>{language === "ar" ? "المدفوع" : "Paid"}</TableHead>
                    <TableHead>{language === "ar" ? "المتبقي" : "Remaining"}</TableHead>
                    <TableHead>{language === "ar" ? "الخصومات" : "Discounts"}</TableHead>
                    <TableHead>{language === "ar" ? "المكافآت" : "Bonuses"}</TableHead>
                    <TableHead>{language === "ar" ? "الحالة" : "Status"}</TableHead>
                    <TableHead>{language === "ar" ? "الإجراءات" : "Actions"}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredSuppliers.map((supplier) => (
                    <TableRow key={supplier.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{supplier.name}</p>
                          <p className="text-sm text-slate-500">
                            {language === "ar" ? "س.ت:" : "CR:"} {supplier.commercialRecord}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{supplier.supplierType}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-1 text-sm">
                            <Phone className="h-3 w-3" />
                            {supplier.phone}
                          </div>
                          <div className="flex items-center gap-1 text-sm">
                            <Mail className="h-3 w-3" />
                            {supplier.email}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getCurrencyBadge(supplier.primaryCurrency)}
                          {supplier.secondaryCurrency && (
                            <span className="text-xs text-slate-500">+ {supplier.secondaryCurrency}</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">
                        {supplier.totalSupplies.toLocaleString()} {language === "ar" ? "ر.س" : "SAR"}
                      </TableCell>
                      <TableCell className="text-green-600 font-medium">
                        {supplier.paid.toLocaleString()} {language === "ar" ? "ر.س" : "SAR"}
                      </TableCell>
                      <TableCell className="text-red-600 font-medium">
                        {supplier.remaining.toLocaleString()} {language === "ar" ? "ر.س" : "SAR"}
                      </TableCell>
                      <TableCell className="text-blue-600">
                        {supplier.discounts.toLocaleString()} {language === "ar" ? "ر.س" : "SAR"}
                      </TableCell>
                      <TableCell className="text-purple-600">
                        {supplier.bonuses.toLocaleString()} {language === "ar" ? "ر.س" : "SAR"}
                      </TableCell>
                      <TableCell>
                        <Badge variant={supplier.status === "active" ? "default" : "secondary"}>
                          {supplier.status === "active"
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
                          <Link href={`/suppliers/${supplier.id}`}>
                            <Button size="sm" variant="outline">
                              عرض
                            </Button>
                          </Link>
                          {hasPermission("write") && (
                            <Link href={`/suppliers/${supplier.id}/edit`}>
                              <Button size="sm" variant="outline">
                                تعديل
                              </Button>
                            </Link>
                          )}
                          {hasPermission("delete") && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleDeleteSupplier(supplier.id)}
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

        {/* View Supplier Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{language === "ar" ? "تفاصيل المورد" : "Supplier Details"}</DialogTitle>
            </DialogHeader>
            {selectedSupplier && (
              <Tabs defaultValue="info" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="info">{language === "ar" ? "معلومات المورد" : "Supplier Info"}</TabsTrigger>
                  <TabsTrigger value="accounts">{language === "ar" ? "الحسابات" : "Accounts"}</TabsTrigger>
                </TabsList>

                <TabsContent value="info" className="space-y-6">
                  <div className="flex items-center gap-4">
                    <Truck className="h-8 w-8 text-green-600" />
                    <div>
                      <h3 className="font-semibold text-lg">{selectedSupplier.name}</h3>
                      <p className="text-sm text-slate-500">{selectedSupplier.supplierType}</p>
                    </div>
                    <div className="ml-auto flex gap-2">
                      {getCurrencyBadge(selectedSupplier.primaryCurrency)}
                      {selectedSupplier.secondaryCurrency && getCurrencyBadge(selectedSupplier.secondaryCurrency)}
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
                            {selectedSupplier.phone}
                          </p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-slate-600">
                            {language === "ar" ? "البريد الإلكتروني" : "Email"}
                          </Label>
                          <p className="text-sm flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {selectedSupplier.email}
                          </p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-slate-600">
                            {language === "ar" ? "العنوان" : "Address"}
                          </Label>
                          <p className="text-sm">{selectedSupplier.address}</p>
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
                            {language === "ar" ? "نوع التوريد" : "Supply Type"}
                          </Label>
                          <p className="text-sm">{selectedSupplier.supplierType}</p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-slate-600">
                            {language === "ar" ? "السجل التجاري" : "Commercial Record"}
                          </Label>
                          <p className="text-sm font-mono">{selectedSupplier.commercialRecord}</p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-slate-600">
                            {language === "ar" ? "الرقم الضريبي" : "Tax Number"}
                          </Label>
                          <p className="text-sm font-mono">{selectedSupplier.taxNumber}</p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-slate-600">
                            {language === "ar" ? "تفضيل سعر الصرف" : "Exchange Rate Preference"}
                          </Label>
                          <Badge variant="outline">
                            {selectedSupplier.exchangeRatePreference === "current"
                              ? language === "ar"
                                ? "السعر الحالي"
                                : "Current Rate"
                              : selectedSupplier.exchangeRatePreference === "fixed"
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

                  <div className="grid grid-cols-5 gap-4">
                    <Card>
                      <CardContent className="p-4">
                        <div className="text-center">
                          <p className="text-sm text-slate-600">
                            {language === "ar" ? "إجمالي التوريدات" : "Total Supplies"}
                          </p>
                          <p className="text-xl font-bold text-green-600">
                            {selectedSupplier.totalSupplies.toLocaleString()}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4">
                        <div className="text-center">
                          <p className="text-sm text-slate-600">{language === "ar" ? "المدفوع" : "Paid"}</p>
                          <p className="text-xl font-bold text-blue-600">{selectedSupplier.paid.toLocaleString()}</p>
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4">
                        <div className="text-center">
                          <p className="text-sm text-slate-600">{language === "ar" ? "المتبقي" : "Remaining"}</p>
                          <p className="text-xl font-bold text-red-600">
                            {selectedSupplier.remaining.toLocaleString()}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4">
                        <div className="text-center">
                          <p className="text-sm text-slate-600">{language === "ar" ? "الخصومات" : "Discounts"}</p>
                          <p className="text-xl font-bold text-purple-600">
                            {selectedSupplier.discounts.toLocaleString()}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4">
                        <div className="text-center">
                          <p className="text-sm text-slate-600">{language === "ar" ? "المكافآت" : "Bonuses"}</p>
                          <p className="text-xl font-bold text-orange-600">
                            {selectedSupplier.bonuses.toLocaleString()}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {selectedSupplier.notes && (
                    <div>
                      <Label className="text-sm font-medium text-slate-600">
                        {language === "ar" ? "ملاحظات" : "Notes"}
                      </Label>
                      <p className="text-sm mt-1">{selectedSupplier.notes}</p>
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="accounts">
                  <MultiCurrencyAccount
                    entityType="supplier"
                    entityId={selectedSupplier.id}
                    entityName={selectedSupplier.name}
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
