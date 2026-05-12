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
import {
  Banknote,
  Plus,
  Search,
  Filter,
  TrendingUp,
  TrendingDown,
  DollarSign,
  CreditCard,
  Wallet,
  ArrowLeft,
  Edit,
  Trash2,
  Eye,
  Calculator,
} from "lucide-react"
import Link from "next/link"

interface FinanceRecord {
  id: string
  type: "income" | "expense" | "transfer"
  category: string
  subcategory: string
  amount: number
  currency: string
  description: string
  date: string
  paymentMethod: string
  reference: string
  account: string
  status: "pending" | "completed" | "cancelled"
  attachments: any[]
  tags: string[]
  notes: string
  createdBy: string
  createdAt: string
  updatedAt: string
}

const sampleFinanceRecords: FinanceRecord[] = [
  {
    id: "1",
    type: "income",
    category: "مبيعات",
    subcategory: "مبيعات محلية",
    amount: 125000,
    currency: "SAR",
    description: "مبيعات شهر يناير - العملاء المحليين",
    date: "2024-01-15",
    paymentMethod: "تحويل بنكي",
    reference: "INV-2024-001",
    account: "الحساب الجاري - البنك الأهلي",
    status: "completed",
    attachments: [],
    tags: ["مبيعات", "محلي"],
    notes: "دفعة من عدة عملاء",
    createdBy: "admin",
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
  },
  {
    id: "2",
    type: "expense",
    category: "مصاريف تشغيلية",
    subcategory: "رواتب",
    amount: 45000,
    currency: "SAR",
    description: "رواتب الموظفين - يناير 2024",
    date: "2024-01-01",
    paymentMethod: "تحويل بنكي",
    reference: "SAL-2024-001",
    account: "الحساب الجاري - البنك الأهلي",
    status: "completed",
    attachments: [],
    tags: ["رواتب", "موظفين"],
    notes: "رواتب شهر يناير",
    createdBy: "admin",
    createdAt: "2024-01-01T08:00:00Z",
    updatedAt: "2024-01-01T08:00:00Z",
  },
  {
    id: "3",
    type: "income",
    category: "مبيعات",
    subcategory: "تصدير",
    amount: 280000,
    currency: "SAR",
    description: "تصدير محاصيل إلى دولة الإمارات",
    date: "2024-01-20",
    paymentMethod: "اعتماد مستندي",
    reference: "EXP-2024-005",
    account: "حساب العملات الأجنبية",
    status: "pending",
    attachments: [],
    tags: ["تصدير", "إمارات"],
    notes: "في انتظار وصول البضاعة",
    createdBy: "manager",
    createdAt: "2024-01-20T14:30:00Z",
    updatedAt: "2024-01-20T14:30:00Z",
  },
]

export default function FinancePage() {
  const [records, setRecords] = useState<FinanceRecord[]>(sampleFinanceRecords)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState<string>("all")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [selectedRecord, setSelectedRecord] = useState<FinanceRecord | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  const { user, hasPermission } = useAuth()
  const { language, t } = useLanguage()
  const { updateData } = useData()

  const [newRecord, setNewRecord] = useState({
    type: "income" as "income" | "expense" | "transfer",
    category: "",
    subcategory: "",
    amount: 0,
    currency: "SAR",
    description: "",
    date: new Date().toISOString().split("T")[0],
    paymentMethod: "",
    reference: "",
    account: "",
    notes: "",
    tags: [] as string[],
    attachments: [],
  })

  const filteredRecords = records.filter((record) => {
    const matchesSearch =
      record.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.reference.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesType = filterType === "all" || record.type === filterType
    const matchesStatus = filterStatus === "all" || record.status === filterStatus

    return matchesSearch && matchesType && matchesStatus
  })

  const handleAddRecord = () => {
    if (!newRecord.description || !newRecord.category || newRecord.amount <= 0) {
      alert(language === "ar" ? "يرجى ملء جميع الحقول المطلوبة" : "Please fill all required fields")
      return
    }

    const record: FinanceRecord = {
      id: Date.now().toString(),
      ...newRecord,
      status: "completed",
      createdBy: user?.username || "unknown",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    const updatedRecords = [...records, record]
    setRecords(updatedRecords)
    updateData("finance", updatedRecords)

    setNewRecord({
      type: "income",
      category: "",
      subcategory: "",
      amount: 0,
      currency: "SAR",
      description: "",
      date: new Date().toISOString().split("T")[0],
      paymentMethod: "",
      reference: "",
      account: "",
      notes: "",
      tags: [],
      attachments: [],
    })
    setIsAddDialogOpen(false)
  }

  const handleDeleteRecord = (recordId: string) => {
    if (!hasPermission("delete")) {
      alert(language === "ar" ? "ليس لديك صلاحية للحذف" : "You don't have permission to delete")
      return
    }

    if (
      confirm(language === "ar" ? "هل أنت متأكد من حذف هذا السجل؟" : "Are you sure you want to delete this record?")
    ) {
      const updatedRecords = records.filter((r) => r.id !== recordId)
      setRecords(updatedRecords)
      updateData("finance", updatedRecords)
    }
  }

  // Calculate statistics
  const totalIncome = records
    .filter((r) => r.type === "income" && r.status === "completed")
    .reduce((sum, r) => sum + r.amount, 0)
  const totalExpenses = records
    .filter((r) => r.type === "expense" && r.status === "completed")
    .reduce((sum, r) => sum + r.amount, 0)
  const netProfit = totalIncome - totalExpenses
  const pendingAmount = records.filter((r) => r.status === "pending").reduce((sum, r) => sum + r.amount, 0)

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
                <Banknote className="h-8 w-8 text-emerald-600" />
                {language === "ar" ? "إدارة المالية" : "Finance Management"}
              </h1>
              <p className="text-slate-600 mt-1">
                {language === "ar"
                  ? "إدارة شاملة للحسابات المالية والتدفقات النقدية"
                  : "Comprehensive financial accounts and cash flow management"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ExportDialog data={filteredRecords} filename="finance-records" />
            {hasPermission("write") && (
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    <Plus className="h-4 w-4 mr-2" />
                    {language === "ar" ? "إضافة سجل مالي" : "Add Financial Record"}
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{language === "ar" ? "إضافة سجل مالي جديد" : "Add New Financial Record"}</DialogTitle>
                    <DialogDescription>
                      {language === "ar" ? "أدخل تفاصيل العملية المالية" : "Enter financial transaction details"}
                    </DialogDescription>
                  </DialogHeader>

                  <Tabs defaultValue="basic" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="basic">{language === "ar" ? "البيانات الأساسية" : "Basic Info"}</TabsTrigger>
                      <TabsTrigger value="details">{language === "ar" ? "التفاصيل" : "Details"}</TabsTrigger>
                      <TabsTrigger value="attachments">{language === "ar" ? "المرفقات" : "Attachments"}</TabsTrigger>
                    </TabsList>

                    <TabsContent value="basic" className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="type">{language === "ar" ? "نوع العملية *" : "Transaction Type *"}</Label>
                          <Select
                            onValueChange={(value: "income" | "expense" | "transfer") =>
                              setNewRecord({ ...newRecord, type: value })
                            }
                          >
                            <SelectTrigger>
                              <SelectValue
                                placeholder={language === "ar" ? "اختر نوع العملية" : "Select transaction type"}
                              />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="income">{language === "ar" ? "إيراد" : "Income"}</SelectItem>
                              <SelectItem value="expense">{language === "ar" ? "مصروف" : "Expense"}</SelectItem>
                              <SelectItem value="transfer">{language === "ar" ? "تحويل" : "Transfer"}</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="amount">{language === "ar" ? "المبلغ *" : "Amount *"}</Label>
                          <Input
                            id="amount"
                            type="number"
                            value={newRecord.amount}
                            onChange={(e) => setNewRecord({ ...newRecord, amount: Number(e.target.value) })}
                            placeholder="0.00"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="currency">{language === "ar" ? "العملة" : "Currency"}</Label>
                          <Select onValueChange={(value) => setNewRecord({ ...newRecord, currency: value })}>
                            <SelectTrigger>
                              <SelectValue placeholder="SAR" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="SAR">ريال سعودي (SAR)</SelectItem>
                              <SelectItem value="USD">دولار أمريكي (USD)</SelectItem>
                              <SelectItem value="EUR">يورو (EUR)</SelectItem>
                              <SelectItem value="AED">درهم إماراتي (AED)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="date">{language === "ar" ? "التاريخ *" : "Date *"}</Label>
                          <Input
                            id="date"
                            type="date"
                            value={newRecord.date}
                            onChange={(e) => setNewRecord({ ...newRecord, date: e.target.value })}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="category">{language === "ar" ? "الفئة *" : "Category *"}</Label>
                          <Select onValueChange={(value) => setNewRecord({ ...newRecord, category: value })}>
                            <SelectTrigger>
                              <SelectValue placeholder={language === "ar" ? "اختر الفئة" : "Select category"} />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="مبيعات">{language === "ar" ? "مبيعات" : "Sales"}</SelectItem>
                              <SelectItem value="مشتريات">{language === "ar" ? "مشتريات" : "Purchases"}</SelectItem>
                              <SelectItem value="مصاريف تشغيلية">
                                {language === "ar" ? "مصاريف تشغيلية" : "Operating Expenses"}
                              </SelectItem>
                              <SelectItem value="رواتب">{language === "ar" ? "رواتب" : "Salaries"}</SelectItem>
                              <SelectItem value="إيجار">{language === "ar" ? "إيجار" : "Rent"}</SelectItem>
                              <SelectItem value="مرافق">{language === "ar" ? "مرافق" : "Utilities"}</SelectItem>
                              <SelectItem value="تسويق">{language === "ar" ? "تسويق" : "Marketing"}</SelectItem>
                              <SelectItem value="أخرى">{language === "ar" ? "أخرى" : "Other"}</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="subcategory">{language === "ar" ? "الفئة الفرعية" : "Subcategory"}</Label>
                          <Input
                            id="subcategory"
                            value={newRecord.subcategory}
                            onChange={(e) => setNewRecord({ ...newRecord, subcategory: e.target.value })}
                            placeholder={language === "ar" ? "أدخل الفئة الفرعية" : "Enter subcategory"}
                          />
                        </div>
                        <div className="col-span-2 space-y-2">
                          <Label htmlFor="description">{language === "ar" ? "الوصف *" : "Description *"}</Label>
                          <Textarea
                            id="description"
                            value={newRecord.description}
                            onChange={(e) => setNewRecord({ ...newRecord, description: e.target.value })}
                            placeholder={
                              language === "ar" ? "وصف العملية المالية" : "Financial transaction description"
                            }
                            rows={3}
                            required
                          />
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="details" className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="paymentMethod">{language === "ar" ? "طريقة الدفع" : "Payment Method"}</Label>
                          <Select onValueChange={(value) => setNewRecord({ ...newRecord, paymentMethod: value })}>
                            <SelectTrigger>
                              <SelectValue
                                placeholder={language === "ar" ? "اختر طريقة الدفع" : "Select payment method"}
                              />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="نقدي">{language === "ar" ? "نقدي" : "Cash"}</SelectItem>
                              <SelectItem value="تحويل بنكي">
                                {language === "ar" ? "تحويل بنكي" : "Bank Transfer"}
                              </SelectItem>
                              <SelectItem value="شيك">{language === "ar" ? "شيك" : "Check"}</SelectItem>
                              <SelectItem value="بطاقة ائتمان">
                                {language === "ar" ? "بطاقة ائتمان" : "Credit Card"}
                              </SelectItem>
                              <SelectItem value="اعتماد مستندي">
                                {language === "ar" ? "اعتماد مستندي" : "Letter of Credit"}
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="account">{language === "ar" ? "الحساب" : "Account"}</Label>
                          <Select onValueChange={(value) => setNewRecord({ ...newRecord, account: value })}>
                            <SelectTrigger>
                              <SelectValue placeholder={language === "ar" ? "اختر الحساب" : "Select account"} />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="الحساب الجاري - البنك الأهلي">الحساب الجاري - البنك الأهلي</SelectItem>
                              <SelectItem value="حساب التوفير - بنك الرياض">حساب التوفير - بنك الرياض</SelectItem>
                              <SelectItem value="حساب العملات الأجنبية">حساب العملات الأجنبية</SelectItem>
                              <SelectItem value="الصندوق">الصندوق</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="reference">{language === "ar" ? "المرجع" : "Reference"}</Label>
                          <Input
                            id="reference"
                            value={newRecord.reference}
                            onChange={(e) => setNewRecord({ ...newRecord, reference: e.target.value })}
                            placeholder={language === "ar" ? "رقم المرجع أو الفاتورة" : "Reference or invoice number"}
                          />
                        </div>
                        <div className="col-span-2 space-y-2">
                          <Label htmlFor="notes">{language === "ar" ? "ملاحظات" : "Notes"}</Label>
                          <Textarea
                            id="notes"
                            value={newRecord.notes}
                            onChange={(e) => setNewRecord({ ...newRecord, notes: e.target.value })}
                            placeholder={language === "ar" ? "ملاحظات إضافية" : "Additional notes"}
                            rows={3}
                          />
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="attachments">
                      <FileUpload
                        onFilesChange={(files) => setNewRecord({ ...newRecord, attachments: files })}
                        maxFiles={5}
                        maxSize={10}
                      />
                    </TabsContent>
                  </Tabs>

                  <div className="flex justify-end gap-2 mt-6">
                    <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                      {language === "ar" ? "إلغاء" : "Cancel"}
                    </Button>
                    <Button onClick={handleAddRecord} className="bg-emerald-600 hover:bg-emerald-700">
                      {language === "ar" ? "إضافة السجل" : "Add Record"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>

        {/* Financial Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-100">
                    {language === "ar" ? "إجمالي الإيرادات" : "Total Income"}
                  </p>
                  <p className="text-2xl font-bold">
                    {totalIncome.toLocaleString()} {language === "ar" ? "ر.س" : "SAR"}
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-red-100">
                    {language === "ar" ? "إجمالي المصروفات" : "Total Expenses"}
                  </p>
                  <p className="text-2xl font-bold">
                    {totalExpenses.toLocaleString()} {language === "ar" ? "ر.س" : "SAR"}
                  </p>
                </div>
                <TrendingDown className="h-8 w-8 text-red-200" />
              </div>
            </CardContent>
          </Card>
          <Card
            className={`bg-gradient-to-r ${netProfit >= 0 ? "from-blue-500 to-blue-600" : "from-orange-500 to-orange-600"} text-white`}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-100">{language === "ar" ? "صافي الربح" : "Net Profit"}</p>
                  <p className="text-2xl font-bold">
                    {netProfit.toLocaleString()} {language === "ar" ? "ر.س" : "SAR"}
                  </p>
                </div>
                <Calculator className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-yellow-100">
                    {language === "ar" ? "المبالغ المعلقة" : "Pending Amount"}
                  </p>
                  <p className="text-2xl font-bold">
                    {pendingAmount.toLocaleString()} {language === "ar" ? "ر.س" : "SAR"}
                  </p>
                </div>
                <Wallet className="h-8 w-8 text-yellow-200" />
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
                      ? "البحث في السجلات المالية (الوصف، الفئة، المرجع)"
                      : "Search financial records (description, category, reference)"
                  }
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{language === "ar" ? "جميع الأنواع" : "All Types"}</SelectItem>
                  <SelectItem value="income">{language === "ar" ? "إيرادات" : "Income"}</SelectItem>
                  <SelectItem value="expense">{language === "ar" ? "مصروفات" : "Expenses"}</SelectItem>
                  <SelectItem value="transfer">{language === "ar" ? "تحويلات" : "Transfers"}</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{language === "ar" ? "جميع الحالات" : "All Status"}</SelectItem>
                  <SelectItem value="completed">{language === "ar" ? "مكتمل" : "Completed"}</SelectItem>
                  <SelectItem value="pending">{language === "ar" ? "معلق" : "Pending"}</SelectItem>
                  <SelectItem value="cancelled">{language === "ar" ? "ملغي" : "Cancelled"}</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                {language === "ar" ? "تصفية متقدمة" : "Advanced Filter"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Financial Records Table */}
        <Card>
          <CardHeader>
            <CardTitle>{language === "ar" ? "السجلات المالية" : "Financial Records"}</CardTitle>
            <CardDescription>
              {language === "ar"
                ? "عرض جميع العمليات المالية والتدفقات النقدية"
                : "View all financial transactions and cash flows"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{language === "ar" ? "التاريخ" : "Date"}</TableHead>
                    <TableHead>{language === "ar" ? "النوع" : "Type"}</TableHead>
                    <TableHead>{language === "ar" ? "الوصف" : "Description"}</TableHead>
                    <TableHead>{language === "ar" ? "الفئة" : "Category"}</TableHead>
                    <TableHead>{language === "ar" ? "المبلغ" : "Amount"}</TableHead>
                    <TableHead>{language === "ar" ? "طريقة الدفع" : "Payment Method"}</TableHead>
                    <TableHead>{language === "ar" ? "المرجع" : "Reference"}</TableHead>
                    <TableHead>{language === "ar" ? "الحالة" : "Status"}</TableHead>
                    <TableHead>{language === "ar" ? "الإجراءات" : "Actions"}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRecords.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell className="font-medium">
                        {new Date(record.date).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US")}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            record.type === "income"
                              ? "default"
                              : record.type === "expense"
                                ? "destructive"
                                : "secondary"
                          }
                        >
                          {record.type === "income"
                            ? language === "ar"
                              ? "إيراد"
                              : "Income"
                            : record.type === "expense"
                              ? language === "ar"
                                ? "مصروف"
                                : "Expense"
                              : language === "ar"
                                ? "تحويل"
                                : "Transfer"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{record.description}</p>
                          {record.subcategory && <p className="text-sm text-slate-500">{record.subcategory}</p>}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{record.category}</Badge>
                      </TableCell>
                      <TableCell
                        className={`font-bold ${record.type === "income" ? "text-green-600" : record.type === "expense" ? "text-red-600" : "text-blue-600"}`}
                      >
                        {record.type === "expense" ? "-" : ""}
                        {record.amount.toLocaleString()} {record.currency}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm">
                          {record.paymentMethod === "نقدي" ? (
                            <Wallet className="h-3 w-3" />
                          ) : record.paymentMethod === "بطاقة ائتمان" ? (
                            <CreditCard className="h-3 w-3" />
                          ) : (
                            <DollarSign className="h-3 w-3" />
                          )}
                          {record.paymentMethod}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{record.reference}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            record.status === "completed"
                              ? "default"
                              : record.status === "pending"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {record.status === "completed"
                            ? language === "ar"
                              ? "مكتمل"
                              : "Completed"
                            : record.status === "pending"
                              ? language === "ar"
                                ? "معلق"
                                : "Pending"
                              : language === "ar"
                                ? "ملغي"
                                : "Cancelled"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setSelectedRecord(record)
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
                                setSelectedRecord(record)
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
                              onClick={() => handleDeleteRecord(record.id)}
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

        {/* View Record Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{language === "ar" ? "تفاصيل السجل المالي" : "Financial Record Details"}</DialogTitle>
            </DialogHeader>
            {selectedRecord && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-slate-600">{language === "ar" ? "النوع" : "Type"}</Label>
                    <p className="text-sm">
                      {selectedRecord.type === "income"
                        ? language === "ar"
                          ? "إيراد"
                          : "Income"
                        : selectedRecord.type === "expense"
                          ? language === "ar"
                            ? "مصروف"
                            : "Expense"
                          : language === "ar"
                            ? "تحويل"
                            : "Transfer"}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-slate-600">
                      {language === "ar" ? "المبلغ" : "Amount"}
                    </Label>
                    <p className="text-sm font-bold">
                      {selectedRecord.amount.toLocaleString()} {selectedRecord.currency}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-slate-600">
                      {language === "ar" ? "التاريخ" : "Date"}
                    </Label>
                    <p className="text-sm">
                      {new Date(selectedRecord.date).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US")}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-slate-600">
                      {language === "ar" ? "الفئة" : "Category"}
                    </Label>
                    <p className="text-sm">{selectedRecord.category}</p>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-slate-600">
                    {language === "ar" ? "الوصف" : "Description"}
                  </Label>
                  <p className="text-sm">{selectedRecord.description}</p>
                </div>
                {selectedRecord.notes && (
                  <div>
                    <Label className="text-sm font-medium text-slate-600">
                      {language === "ar" ? "ملاحظات" : "Notes"}
                    </Label>
                    <p className="text-sm">{selectedRecord.notes}</p>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </main>
    </div>
  )
}
