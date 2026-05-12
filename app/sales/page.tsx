"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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
import {
  TrendingUp,
  Plus,
  Search,
  Filter,
  FileText,
  DollarSign,
  Package,
  Calendar,
  ArrowLeft,
  Globe,
} from "lucide-react"
import Link from "next/link"

interface Sale {
  id: string
  invoiceNumber: string
  customerName: string
  product: string
  quantity: number
  unitPrice: number
  totalAmount: number
  tax: number
  discount: number
  netAmount: number
  saleDate: string
  employee: string
  paymentMethod: "cash" | "credit" | "bank_transfer"
  status: "completed" | "pending" | "cancelled"
}

const sampleSales: Sale[] = [
  {
    id: "1",
    invoiceNumber: "INV-2024-001",
    customerName: "أحمد محمد الأحمد",
    product: "تمر المجهول",
    quantity: 500,
    unitPrice: 45,
    totalAmount: 22500,
    tax: 3375,
    discount: 1000,
    netAmount: 24875,
    saleDate: "2024-01-25",
    employee: "محمد أحمد",
    paymentMethod: "credit",
    status: "completed",
  },
  {
    id: "2",
    invoiceNumber: "INV-2024-002",
    customerName: "شركة الخليج للتجارة",
    product: "برتقال أبو صرة",
    quantity: 1000,
    unitPrice: 8,
    totalAmount: 8000,
    tax: 1200,
    discount: 200,
    netAmount: 9000,
    saleDate: "2024-01-26",
    employee: "سارة علي",
    paymentMethod: "bank_transfer",
    status: "completed",
  },
  {
    id: "3",
    invoiceNumber: "INV-2024-003",
    customerName: "متجر الفواكه الطازجة",
    product: "لوز كاليفورنيا",
    quantity: 200,
    unitPrice: 85,
    totalAmount: 17000,
    tax: 2550,
    discount: 500,
    netAmount: 19050,
    saleDate: "2024-01-27",
    employee: "خالد محمد",
    paymentMethod: "cash",
    status: "pending",
  },
]

export default function SalesPage() {
  const [sales, setSales] = useState<Sale[]>(sampleSales)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [language, setLanguage] = useState<"ar" | "en">("ar")
  const [newSale, setNewSale] = useState({
    customerName: "",
    product: "",
    quantity: 0,
    unitPrice: 0,
    discount: 0,
    employee: "",
    paymentMethod: "cash" as const,
  })

  const filteredSales = sales.filter(
    (sale) =>
      sale.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sale.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sale.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddSale = () => {
    if (!newSale.customerName || !newSale.product || newSale.quantity <= 0 || newSale.unitPrice <= 0) {
      alert(language === "ar" ? "يرجى ملء جميع الحقول المطلوبة" : "Please fill all required fields")
      return
    }

    const totalAmount = newSale.quantity * newSale.unitPrice
    const tax = totalAmount * 0.15 // 15% VAT
    const netAmount = totalAmount + tax - newSale.discount

    const sale: Sale = {
      id: Date.now().toString(),
      invoiceNumber: `INV-2024-${String(sales.length + 1).padStart(3, "0")}`,
      ...newSale,
      totalAmount,
      tax,
      netAmount,
      saleDate: new Date().toISOString().split("T")[0],
      status: "pending",
    }
    setSales([...sales, sale])
    setNewSale({
      customerName: "",
      product: "",
      quantity: 0,
      unitPrice: 0,
      discount: 0,
      employee: "",
      paymentMethod: "cash",
    })
    setIsAddDialogOpen(false)
  }

  const totalSales = sales.length
  const completedSales = sales.filter((s) => s.status === "completed").length
  const totalRevenue = sales.filter((s) => s.status === "completed").reduce((sum, s) => sum + s.netAmount, 0)
  const pendingSales = sales.filter((s) => s.status === "pending").length

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800">{language === "ar" ? "مكتملة" : "Completed"}</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800">{language === "ar" ? "معلقة" : "Pending"}</Badge>
      case "cancelled":
        return <Badge className="bg-red-100 text-red-800">{language === "ar" ? "ملغية" : "Cancelled"}</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getPaymentMethodBadge = (method: string) => {
    const methodLabels = {
      cash: language === "ar" ? "نقدي" : "Cash",
      credit: language === "ar" ? "آجل" : "Credit",
      bank_transfer: language === "ar" ? "تحويل بنكي" : "Bank Transfer",
    }
    return <Badge variant="outline">{methodLabels[method as keyof typeof methodLabels] || method}</Badge>
  }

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
                <TrendingUp className="h-8 w-8 text-lime-600" />
                {language === "ar" ? "إدارة المبيعات" : "Sales Management"}
              </h1>
              <p className="text-slate-600 mt-1">
                {language === "ar" ? "إدارة شاملة للمبيعات والفواتير" : "Comprehensive sales and invoice management"}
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
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-lime-600 hover:bg-lime-700">
                  <Plus className="h-4 w-4 mr-2" />
                  {language === "ar" ? "إضافة فاتورة جديدة" : "Add New Invoice"}
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>{language === "ar" ? "إضافة فاتورة مبيعات جديدة" : "Add New Sales Invoice"}</DialogTitle>
                  <DialogDescription>
                    {language === "ar" ? "أدخل بيانات الفاتورة الجديدة" : "Enter new invoice details"}
                  </DialogDescription>
                </DialogHeader>
                <div className="grid grid-cols-2 gap-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="customerName">{language === "ar" ? "اسم العميل *" : "Customer Name *"}</Label>
                    <Select onValueChange={(value) => setNewSale({ ...newSale, customerName: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder={language === "ar" ? "اختر العميل" : "Select customer"} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="أحمد محمد الأحمد">أحمد محمد الأحمد</SelectItem>
                        <SelectItem value="شركة الخليج للتجارة">شركة الخليج للتجارة</SelectItem>
                        <SelectItem value="متجر الفواكه الطازجة">متجر الفواكه الطازجة</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="product">{language === "ar" ? "المنتج *" : "Product *"}</Label>
                    <Select onValueChange={(value) => setNewSale({ ...newSale, product: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder={language === "ar" ? "اختر المنتج" : "Select product"} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="تمر المجهول">تمر المجهول</SelectItem>
                        <SelectItem value="برتقال أبو صرة">برتقال أبو صرة</SelectItem>
                        <SelectItem value="لوز كاليفورنيا">لوز كاليفورنيا</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="quantity">{language === "ar" ? "الكمية *" : "Quantity *"}</Label>
                    <Input
                      id="quantity"
                      type="number"
                      value={newSale.quantity}
                      onChange={(e) => setNewSale({ ...newSale, quantity: Number(e.target.value) })}
                      placeholder="0"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="unitPrice">
                      {language === "ar" ? "السعر للوحدة (ر.س) *" : "Unit Price (SAR) *"}
                    </Label>
                    <Input
                      id="unitPrice"
                      type="number"
                      step="0.01"
                      value={newSale.unitPrice}
                      onChange={(e) => setNewSale({ ...newSale, unitPrice: Number(e.target.value) })}
                      placeholder="0.00"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="discount">{language === "ar" ? "الخصم (ر.س)" : "Discount (SAR)"}</Label>
                    <Input
                      id="discount"
                      type="number"
                      step="0.01"
                      value={newSale.discount}
                      onChange={(e) => setNewSale({ ...newSale, discount: Number(e.target.value) })}
                      placeholder="0.00"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="employee">{language === "ar" ? "الموظف المسؤول" : "Responsible Employee"}</Label>
                    <Select onValueChange={(value) => setNewSale({ ...newSale, employee: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder={language === "ar" ? "اختر الموظف" : "Select employee"} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="محمد أحمد">محمد أحمد</SelectItem>
                        <SelectItem value="سارة علي">سارة علي</SelectItem>
                        <SelectItem value="خالد محمد">خالد محمد</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="paymentMethod">{language === "ar" ? "طريقة الدفع" : "Payment Method"}</Label>
                    <Select onValueChange={(value: any) => setNewSale({ ...newSale, paymentMethod: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder={language === "ar" ? "اختر طريقة الدفع" : "Select payment method"} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cash">{language === "ar" ? "نقدي" : "Cash"}</SelectItem>
                        <SelectItem value="credit">{language === "ar" ? "آجل" : "Credit"}</SelectItem>
                        <SelectItem value="bank_transfer">
                          {language === "ar" ? "تحويل بنكي" : "Bank Transfer"}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  {newSale.quantity > 0 && newSale.unitPrice > 0 && (
                    <div className="col-span-2 p-4 bg-slate-50 rounded-lg">
                      <h4 className="font-medium mb-2">{language === "ar" ? "ملخص الفاتورة:" : "Invoice Summary:"}</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span>{language === "ar" ? "المبلغ الأساسي:" : "Base Amount:"}</span>
                          <span>
                            {(newSale.quantity * newSale.unitPrice).toLocaleString()}{" "}
                            {language === "ar" ? "ر.س" : "SAR"}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>{language === "ar" ? "الضريبة (15%):" : "Tax (15%):"}</span>
                          <span>
                            {(newSale.quantity * newSale.unitPrice * 0.15).toLocaleString()}{" "}
                            {language === "ar" ? "ر.س" : "SAR"}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>{language === "ar" ? "الخصم:" : "Discount:"}</span>
                          <span>
                            -{newSale.discount.toLocaleString()} {language === "ar" ? "ر.س" : "SAR"}
                          </span>
                        </div>
                        <div className="flex justify-between font-medium border-t pt-1">
                          <span>{language === "ar" ? "المبلغ الإجمالي:" : "Total Amount:"}</span>
                          <span>
                            {(
                              newSale.quantity * newSale.unitPrice +
                              newSale.quantity * newSale.unitPrice * 0.15 -
                              newSale.discount
                            ).toLocaleString()}{" "}
                            {language === "ar" ? "ر.س" : "SAR"}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    {language === "ar" ? "إلغاء" : "Cancel"}
                  </Button>
                  <Button onClick={handleAddSale} className="bg-lime-600 hover:bg-lime-700">
                    {language === "ar" ? "إضافة الفاتورة" : "Add Invoice"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-lime-500 to-lime-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-lime-100">
                    {language === "ar" ? "إجمالي المبيعات" : "Total Sales"}
                  </p>
                  <p className="text-2xl font-bold">{totalSales}</p>
                </div>
                <FileText className="h-8 w-8 text-lime-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-100">
                    {language === "ar" ? "المبيعات المكتملة" : "Completed Sales"}
                  </p>
                  <p className="text-2xl font-bold">{completedSales}</p>
                </div>
                <Package className="h-8 w-8 text-green-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-yellow-100">
                    {language === "ar" ? "المبيعات المعلقة" : "Pending Sales"}
                  </p>
                  <p className="text-2xl font-bold">{pendingSales}</p>
                </div>
                <Calendar className="h-8 w-8 text-yellow-200" />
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
                <DollarSign className="h-8 w-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                <Input
                  placeholder={
                    language === "ar"
                      ? "البحث في المبيعات (رقم الفاتورة، العميل، المنتج)"
                      : "Search sales (invoice number, customer, product)"
                  }
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                {language === "ar" ? "تصفية" : "Filter"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Sales Table */}
        <Card>
          <CardHeader>
            <CardTitle>{language === "ar" ? "قائمة المبيعات" : "Sales List"}</CardTitle>
            <CardDescription>
              {language === "ar"
                ? "عرض جميع فواتير المبيعات مع التفاصيل المالية"
                : "View all sales invoices with financial details"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{language === "ar" ? "رقم الفاتورة" : "Invoice Number"}</TableHead>
                  <TableHead>{language === "ar" ? "العميل" : "Customer"}</TableHead>
                  <TableHead>{language === "ar" ? "المنتج" : "Product"}</TableHead>
                  <TableHead>{language === "ar" ? "الكمية" : "Quantity"}</TableHead>
                  <TableHead>{language === "ar" ? "السعر/الوحدة" : "Unit Price"}</TableHead>
                  <TableHead>{language === "ar" ? "المبلغ الأساسي" : "Base Amount"}</TableHead>
                  <TableHead>{language === "ar" ? "الضريبة" : "Tax"}</TableHead>
                  <TableHead>{language === "ar" ? "الخصم" : "Discount"}</TableHead>
                  <TableHead>{language === "ar" ? "المبلغ الصافي" : "Net Amount"}</TableHead>
                  <TableHead>{language === "ar" ? "تاريخ البيع" : "Sale Date"}</TableHead>
                  <TableHead>{language === "ar" ? "الموظف" : "Employee"}</TableHead>
                  <TableHead>{language === "ar" ? "طريقة الدفع" : "Payment Method"}</TableHead>
                  <TableHead>{language === "ar" ? "الحالة" : "Status"}</TableHead>
                  <TableHead>{language === "ar" ? "الإجراءات" : "Actions"}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSales.map((sale) => (
                  <TableRow key={sale.id}>
                    <TableCell className="font-medium">{sale.invoiceNumber}</TableCell>
                    <TableCell>{sale.customerName}</TableCell>
                    <TableCell>{sale.product}</TableCell>
                    <TableCell>{sale.quantity.toLocaleString()}</TableCell>
                    <TableCell>
                      {sale.unitPrice} {language === "ar" ? "ر.س" : "SAR"}
                    </TableCell>
                    <TableCell>
                      {sale.totalAmount.toLocaleString()} {language === "ar" ? "ر.س" : "SAR"}
                    </TableCell>
                    <TableCell className="text-orange-600">
                      {sale.tax.toLocaleString()} {language === "ar" ? "ر.س" : "SAR"}
                    </TableCell>
                    <TableCell className="text-green-600">
                      -{sale.discount.toLocaleString()} {language === "ar" ? "ر.س" : "SAR"}
                    </TableCell>
                    <TableCell className="font-bold text-purple-600">
                      {sale.netAmount.toLocaleString()} {language === "ar" ? "ر.س" : "SAR"}
                    </TableCell>
                    <TableCell>
                      {new Date(sale.saleDate).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US")}
                    </TableCell>
                    <TableCell>{sale.employee}</TableCell>
                    <TableCell>{getPaymentMethodBadge(sale.paymentMethod)}</TableCell>
                    <TableCell>{getStatusBadge(sale.status)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Link href={`/sales/${sale.id}`}>
                          <Button size="sm" variant="outline">
                            {language === "ar" ? "عرض" : "View"}
                          </Button>
                        </Link>
                        <Link href={`/sales/${sale.id}/print`}>
                          <Button size="sm" variant="outline">
                            {language === "ar" ? "طباعة" : "Print"}
                          </Button>
                        </Link>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
