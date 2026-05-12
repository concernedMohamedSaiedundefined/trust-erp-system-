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
import ExportDialog from "@/components/ExportDialog"
import {
  FileText,
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  Download,
  Printer,
  ArrowLeft,
  Globe,
  Calendar,
  DollarSign,
  CheckCircle,
  AlertTriangle,
} from "lucide-react"
import Link from "next/link"

interface InvoiceItem {
  id: string
  description: string
  quantity: number
  unitPrice: number
  total: number
}

interface Invoice {
  id: string
  invoiceNumber: string
  customerName: string
  customerEmail: string
  customerAddress: string
  customerPhone: string
  customerTaxNumber: string
  issueDate: string
  dueDate: string
  items: InvoiceItem[]
  subtotal: number
  taxRate: number
  taxAmount: number
  discount: number
  total: number
  currency: "SAR" | "USD" | "EUR" | "EGP" | "AED"
  status: "draft" | "sent" | "paid" | "overdue" | "cancelled"
  paymentMethod: string
  notes: string
  template: "modern" | "classic" | "minimal" | "corporate"
  createdBy: string
  createdAt: string
  updatedAt: string
}

const sampleInvoices: Invoice[] = [
  {
    id: "1",
    invoiceNumber: "INV-2024-001",
    customerName: "شركة الخليج للتجارة",
    customerEmail: "gulf@trading.com",
    customerAddress: "دبي، الإمارات العربية المتحدة",
    customerPhone: "+971501234567",
    customerTaxNumber: "100123456789003",
    issueDate: "2024-01-25",
    dueDate: "2024-02-25",
    items: [
      {
        id: "1",
        description: "تمر المجهول درجة أولى - 25 كيلو",
        quantity: 100,
        unitPrice: 45,
        total: 4500,
      },
      {
        id: "2",
        description: "برتقال أبو صرة - 20 كيلو",
        quantity: 50,
        unitPrice: 8,
        total: 400,
      },
    ],
    subtotal: 4900,
    taxRate: 15,
    taxAmount: 735,
    discount: 100,
    total: 5535,
    currency: "SAR",
    status: "sent",
    paymentMethod: "تحويل بنكي",
    notes: "يرجى الدفع خلال 30 يوم من تاريخ الفاتورة",
    template: "modern",
    createdBy: "admin",
    createdAt: "2024-01-25T10:00:00Z",
    updatedAt: "2024-01-25T10:00:00Z",
  },
  {
    id: "2",
    invoiceNumber: "INV-2024-002",
    customerName: "أحمد محمد الأحمد",
    customerEmail: "ahmed@example.com",
    customerAddress: "الرياض، المملكة العربية السعودية",
    customerPhone: "+966501234567",
    customerTaxNumber: "300123456789003",
    issueDate: "2024-01-20",
    dueDate: "2024-02-20",
    items: [
      {
        id: "1",
        description: "لوز كاليفورنيا - 10 كيلو",
        quantity: 20,
        unitPrice: 85,
        total: 1700,
      },
    ],
    subtotal: 1700,
    taxRate: 15,
    taxAmount: 255,
    discount: 0,
    total: 1955,
    currency: "SAR",
    status: "paid",
    paymentMethod: "نقدي",
    notes: "",
    template: "classic",
    createdBy: "manager",
    createdAt: "2024-01-20T14:30:00Z",
    updatedAt: "2024-01-22T09:15:00Z",
  },
]

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>(sampleInvoices)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isPrintDialogOpen, setIsPrintDialogOpen] = useState(false)

  const { user, hasPermission } = useAuth()
  const { language, toggleLanguage } = useLanguage()
  const { updateData } = useData()

  const [newInvoice, setNewInvoice] = useState({
    customerName: "",
    customerEmail: "",
    customerAddress: "",
    customerPhone: "",
    customerTaxNumber: "",
    issueDate: new Date().toISOString().split("T")[0],
    dueDate: "",
    currency: "SAR" as const,
    paymentMethod: "",
    notes: "",
    template: "modern" as const,
    items: [
      {
        id: "1",
        description: "",
        quantity: 1,
        unitPrice: 0,
        total: 0,
      },
    ] as InvoiceItem[],
    taxRate: 15,
    discount: 0,
  })

  const filteredInvoices = invoices.filter((invoice) => {
    const matchesSearch =
      invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.customerEmail.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = filterStatus === "all" || invoice.status === filterStatus

    return matchesSearch && matchesStatus
  })

  const handleAddInvoice = () => {
    if (!newInvoice.customerName || !newInvoice.customerEmail || newInvoice.items.some((item) => !item.description)) {
      alert(language === "ar" ? "يرجى ملء جميع الحقول المطلوبة" : "Please fill all required fields")
      return
    }

    const subtotal = newInvoice.items.reduce((sum, item) => sum + item.total, 0)
    const taxAmount = (subtotal * newInvoice.taxRate) / 100
    const total = subtotal + taxAmount - newInvoice.discount

    const invoice: Invoice = {
      id: Date.now().toString(),
      invoiceNumber: `INV-2024-${String(invoices.length + 1).padStart(3, "0")}`,
      ...newInvoice,
      subtotal,
      taxAmount,
      total,
      status: "draft",
      createdBy: user?.username || "unknown",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    const updatedInvoices = [...invoices, invoice]
    setInvoices(updatedInvoices)
    updateData("invoices", updatedInvoices)

    setNewInvoice({
      customerName: "",
      customerEmail: "",
      customerAddress: "",
      customerPhone: "",
      customerTaxNumber: "",
      issueDate: new Date().toISOString().split("T")[0],
      dueDate: "",
      currency: "SAR",
      paymentMethod: "",
      notes: "",
      template: "modern",
      items: [
        {
          id: "1",
          description: "",
          quantity: 1,
          unitPrice: 0,
          total: 0,
        },
      ],
      taxRate: 15,
      discount: 0,
    })
    setIsAddDialogOpen(false)
  }

  const handleDeleteInvoice = (invoiceId: string) => {
    if (!hasPermission("delete")) {
      alert(language === "ar" ? "ليس لديك صلاحية للحذف" : "You don't have permission to delete")
      return
    }

    if (
      confirm(language === "ar" ? "هل أنت متأكد من حذف هذه الفاتورة؟" : "Are you sure you want to delete this invoice?")
    ) {
      const updatedInvoices = invoices.filter((inv) => inv.id !== invoiceId)
      setInvoices(updatedInvoices)
      updateData("invoices", updatedInvoices)
    }
  }

  const handlePrintInvoice = (invoice: Invoice) => {
    setSelectedInvoice(invoice)
    setIsPrintDialogOpen(true)
  }

  const generateInvoiceHTML = (invoice: Invoice, template: string) => {
    const formatCurrency = (amount: number, currency: string) => {
      const symbols = {
        SAR: "ر.س",
        USD: "$",
        EUR: "€",
        EGP: "ج.م",
        AED: "د.إ",
      }
      return `${amount.toLocaleString()} ${symbols[currency as keyof typeof symbols] || currency}`
    }

    const templateStyles = {
      modern: {
        primaryColor: "#e11d48",
        secondaryColor: "#f8fafc",
        fontFamily: "'Cairo', Arial, sans-serif",
        headerBg: "linear-gradient(135deg, #e11d48, #be185d)",
      },
      classic: {
        primaryColor: "#1f2937",
        secondaryColor: "#f9fafb",
        fontFamily: "'Times New Roman', serif",
        headerBg: "#1f2937",
      },
      minimal: {
        primaryColor: "#374151",
        secondaryColor: "#ffffff",
        fontFamily: "'Inter', Arial, sans-serif",
        headerBg: "#374151",
      },
      corporate: {
        primaryColor: "#1e40af",
        secondaryColor: "#eff6ff",
        fontFamily: "'Arial', sans-serif",
        headerBg: "linear-gradient(135deg, #1e40af, #1d4ed8)",
      },
    }

    const style = templateStyles[template as keyof typeof templateStyles] || templateStyles.modern

    return `
      <!DOCTYPE html>
      <html dir="${language === "ar" ? "rtl" : "ltr"}" lang="${language === "ar" ? "ar" : "en"}">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${language === "ar" ? "فاتورة" : "Invoice"} ${invoice.invoiceNumber}</title>
        <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
        <style>
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          body {
            font-family: ${style.fontFamily};
            line-height: 1.6;
            color: #374151;
            background: white;
            direction: ${language === "ar" ? "rtl" : "ltr"};
          }
          
          .invoice-container {
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            background: white;
          }
          
          .invoice-header {
            background: ${style.headerBg};
            color: white;
            padding: 30px;
            border-radius: 10px 10px 0 0;
            margin-bottom: 0;
          }
          
          .company-info {
            text-align: center;
            margin-bottom: 20px;
          }
          
          .company-name {
            font-size: 28px;
            font-weight: 700;
            margin-bottom: 5px;
          }
          
          .company-subtitle {
            font-size: 14px;
            opacity: 0.9;
          }
          
          .invoice-title {
            text-align: center;
            font-size: 24px;
            font-weight: 600;
            margin: 20px 0;
          }
          
          .invoice-details {
            display: flex;
            justify-content: space-between;
            margin-bottom: 30px;
            padding: 20px;
            background: ${style.secondaryColor};
            border-radius: 0 0 10px 10px;
          }
          
          .invoice-info, .customer-info {
            flex: 1;
          }
          
          .info-title {
            font-weight: 600;
            color: ${style.primaryColor};
            margin-bottom: 10px;
            font-size: 16px;
          }
          
          .info-item {
            margin-bottom: 5px;
            font-size: 14px;
          }
          
          .info-label {
            font-weight: 500;
            color: #6b7280;
          }
          
          .items-table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            border-radius: 8px;
            overflow: hidden;
          }
          
          .items-table th {
            background: ${style.primaryColor};
            color: white;
            padding: 15px 10px;
            text-align: ${language === "ar" ? "right" : "left"};
            font-weight: 600;
          }
          
          .items-table td {
            padding: 12px 10px;
            border-bottom: 1px solid #e5e7eb;
            text-align: ${language === "ar" ? "right" : "left"};
          }
          
          .items-table tr:nth-child(even) {
            background: #f9fafb;
          }
          
          .totals-section {
            margin-top: 30px;
            padding: 20px;
            background: ${style.secondaryColor};
            border-radius: 8px;
          }
          
          .totals-table {
            width: 100%;
            max-width: 400px;
            margin-left: auto;
          }
          
          .totals-table td {
            padding: 8px 0;
            border-bottom: 1px solid #d1d5db;
          }
          
          .totals-table .total-row {
            font-weight: 700;
            font-size: 18px;
            color: ${style.primaryColor};
            border-top: 2px solid ${style.primaryColor};
            border-bottom: none;
          }
          
          .notes-section {
            margin-top: 30px;
            padding: 20px;
            background: #fef3f2;
            border-radius: 8px;
            border-left: 4px solid ${style.primaryColor};
          }
          
          .footer {
            margin-top: 40px;
            text-align: center;
            padding: 20px;
            border-top: 2px solid #e5e7eb;
            color: #6b7280;
            font-size: 12px;
          }
          
          .status-badge {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
            text-transform: uppercase;
          }
          
          .status-draft { background: #fef3c7; color: #92400e; }
          .status-sent { background: #dbeafe; color: #1e40af; }
          .status-paid { background: #d1fae5; color: #065f46; }
          .status-overdue { background: #fee2e2; color: #991b1b; }
          
          @media print {
            body { margin: 0; }
            .invoice-container { padding: 0; }
            .no-print { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="invoice-container">
          <div class="invoice-header">
            <div class="company-info">
              <div class="company-name">${language === "ar" ? "شركة تراست للتصدير والاستيراد" : "Trust Import & Export Company"}</div>
              <div class="company-subtitle">${language === "ar" ? "المملكة العربية السعودية" : "Kingdom of Saudi Arabia"}</div>
            </div>
            <div class="invoice-title">${language === "ar" ? "فاتورة ضريبية" : "Tax Invoice"}</div>
          </div>
          
          <div class="invoice-details">
            <div class="invoice-info">
              <div class="info-title">${language === "ar" ? "تفاصيل الفاتورة" : "Invoice Details"}</div>
              <div class="info-item">
                <span class="info-label">${language === "ar" ? "رقم الفاتورة:" : "Invoice Number:"}</span>
                <strong>${invoice.invoiceNumber}</strong>
              </div>
              <div class="info-item">
                <span class="info-label">${language === "ar" ? "تاريخ الإصدار:" : "Issue Date:"}</span>
                ${new Date(invoice.issueDate).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US")}
              </div>
              <div class="info-item">
                <span class="info-label">${language === "ar" ? "تاريخ الاستحقاق:" : "Due Date:"}</span>
                ${new Date(invoice.dueDate).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US")}
              </div>
              <div class="info-item">
                <span class="info-label">${language === "ar" ? "الحالة:" : "Status:"}</span>
                <span class="status-badge status-${invoice.status}">
                  ${
                    invoice.status === "draft"
                      ? language === "ar"
                        ? "مسودة"
                        : "Draft"
                      : invoice.status === "sent"
                        ? (language === "ar" ? "مرسلة" : "Sent")
                        : invoice.status === "paid"
                          ? language === "ar"
                            ? "مدفوعة"
                            : "Paid"
                          : invoice.status === "overdue"
                            ? language === "ar"
                              ? "متأخرة"
                              : "Overdue"
                            : invoice.status
                  }
                </span>
              </div>
            </div>
            
            <div class="customer-info">
              <div class="info-title">${language === "ar" ? "بيانات العميل" : "Customer Information"}</div>
              <div class="info-item"><strong>${invoice.customerName}</strong></div>
              <div class="info-item">${invoice.customerEmail}</div>
              <div class="info-item">${invoice.customerPhone}</div>
              <div class="info-item">${invoice.customerAddress}</div>
              ${
                invoice.customerTaxNumber
                  ? `<div class="info-item">
                <span class="info-label">${language === "ar" ? "الرقم الضريبي:" : "Tax Number:"}</span>
                ${invoice.customerTaxNumber}
              </div>`
                  : ""
              }
            </div>
          </div>
          
          <table class="items-table">
            <thead>
              <tr>
                <th>${language === "ar" ? "الوصف" : "Description"}</th>
                <th>${language === "ar" ? "الكمية" : "Quantity"}</th>
                <th>${language === "ar" ? "السعر" : "Unit Price"}</th>
                <th>${language === "ar" ? "الإجمالي" : "Total"}</th>
              </tr>
            </thead>
            <tbody>
              ${invoice.items
                .map(
                  (item) => `
                <tr>
                  <td>${item.description}</td>
                  <td>${item.quantity}</td>
                  <td>${formatCurrency(item.unitPrice, invoice.currency)}</td>
                  <td>${formatCurrency(item.total, invoice.currency)}</td>
                </tr>
              `,
                )
                .join("")}
            </tbody>
          </table>
          
          <div class="totals-section">
            <table class="totals-table">
              <tr>
                <td>${language === "ar" ? "المجموع الفرعي:" : "Subtotal:"}</td>
                <td style="text-align: ${language === "ar" ? "left" : "right"};">${formatCurrency(invoice.subtotal, invoice.currency)}</td>
              </tr>
              ${
                invoice.discount > 0
                  ? `
                <tr>
                  <td>${language === "ar" ? "الخصم:" : "Discount:"}</td>
                  <td style="text-align: ${language === "ar" ? "left" : "right"};">-${formatCurrency(invoice.discount, invoice.currency)}</td>
                </tr>
              `
                  : ""
              }
              <tr>
                <td>${language === "ar" ? "ضريبة القيمة المضافة" : "VAT"} (${invoice.taxRate}%):</td>
                <td style="text-align: ${language === "ar" ? "left" : "right"};">${formatCurrency(invoice.taxAmount, invoice.currency)}</td>
              </tr>
              <tr class="total-row">
                <td>${language === "ar" ? "الإجمالي:" : "Total:"}</td>
                <td style="text-align: ${language === "ar" ? "left" : "right"};">${formatCurrency(invoice.total, invoice.currency)}</td>
              </tr>
            </table>
          </div>
          
          ${
            invoice.notes
              ? `
            <div class="notes-section">
              <div class="info-title">${language === "ar" ? "ملاحظات:" : "Notes:"}</div>
              <p>${invoice.notes}</p>
            </div>
          `
              : ""
          }
          
          <div class="footer">
            <p><strong>${language === "ar" ? "شكراً لتعاملكم معنا" : "Thank you for your business"}</strong></p>
            <p>${language === "ar" ? "تم إنشاء هذه الفاتورة بواسطة نظام إدارة الشركات" : "This invoice was generated by Company Management System"}</p>
            <p>${language === "ar" ? "جميع الحقوق محفوظة" : "All Rights Reserved"} © ${new Date().getFullYear()}</p>
          </div>
        </div>
      </body>
      </html>
    `
  }

  const handleDownloadInvoice = (invoice: Invoice) => {
    const htmlContent = generateInvoiceHTML(invoice, invoice.template)
    const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `${invoice.invoiceNumber}_${new Date().toISOString().split("T")[0]}.html`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const addNewItem = () => {
    const newItem: InvoiceItem = {
      id: Date.now().toString(),
      description: "",
      quantity: 1,
      unitPrice: 0,
      total: 0,
    }
    setNewInvoice({
      ...newInvoice,
      items: [...newInvoice.items, newItem],
    })
  }

  const updateItem = (index: number, field: keyof InvoiceItem, value: any) => {
    const updatedItems = [...newInvoice.items]
    updatedItems[index] = { ...updatedItems[index], [field]: value }

    if (field === "quantity" || field === "unitPrice") {
      updatedItems[index].total = updatedItems[index].quantity * updatedItems[index].unitPrice
    }

    setNewInvoice({ ...newInvoice, items: updatedItems })
  }

  const removeItem = (index: number) => {
    if (newInvoice.items.length > 1) {
      const updatedItems = newInvoice.items.filter((_, i) => i !== index)
      setNewInvoice({ ...newInvoice, items: updatedItems })
    }
  }

  const totalInvoices = invoices.length
  const paidInvoices = invoices.filter((inv) => inv.status === "paid").length
  const totalRevenue = invoices.filter((inv) => inv.status === "paid").reduce((sum, inv) => sum + inv.total, 0)
  const overdueInvoices = invoices.filter((inv) => inv.status === "overdue").length

  const getStatusBadge = (status: string) => {
    const statuses = {
      draft: { label: language === "ar" ? "مسودة" : "Draft", color: "bg-yellow-100 text-yellow-800" },
      sent: { label: language === "ar" ? "مرسلة" : "Sent", color: "bg-blue-100 text-blue-800" },
      paid: { label: language === "ar" ? "مدفوعة" : "Paid", color: "bg-green-100 text-green-800" },
      overdue: { label: language === "ar" ? "متأخرة" : "Overdue", color: "bg-red-100 text-red-800" },
      cancelled: { label: language === "ar" ? "ملغية" : "Cancelled", color: "bg-gray-100 text-gray-800" },
    }
    const statusInfo = statuses[status as keyof typeof statuses] || {
      label: status,
      color: "bg-gray-100 text-gray-800",
    }
    return <Badge className={statusInfo.color}>{statusInfo.label}</Badge>
  }

  const formatCurrency = (amount: number, currency: string) => {
    const symbols = {
      SAR: "ر.س",
      USD: "$",
      EUR: "€",
      EGP: "ج.م",
      AED: "د.إ",
    }
    return `${amount.toLocaleString()} ${symbols[currency as keyof typeof symbols] || currency}`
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
                <FileText className="h-8 w-8 text-rose-600" />
                {language === "ar" ? "إدارة الفواتير" : "Invoice Management"}
              </h1>
              <p className="text-slate-600 mt-1">
                {language === "ar"
                  ? "إنشاء وإدارة الفواتير مع قوالب متعددة"
                  : "Create and manage invoices with multiple templates"}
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
            <ExportDialog
              data={filteredInvoices}
              filename="invoices_list"
              title={language === "ar" ? "قائمة الفواتير" : "Invoices List"}
            />
            {hasPermission("write") && (
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-rose-600 hover:bg-rose-700">
                    <Plus className="h-4 w-4 mr-2" />
                    {language === "ar" ? "إنشاء فاتورة جديدة" : "Create New Invoice"}
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{language === "ar" ? "إنشاء فاتورة جديدة" : "Create New Invoice"}</DialogTitle>
                    <DialogDescription>
                      {language === "ar" ? "أدخل تفاصيل الفاتورة الجديدة" : "Enter new invoice details"}
                    </DialogDescription>
                  </DialogHeader>

                  <Tabs defaultValue="customer" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="customer">{language === "ar" ? "بيانات العميل" : "Customer"}</TabsTrigger>
                      <TabsTrigger value="items">{language === "ar" ? "العناصر" : "Items"}</TabsTrigger>
                      <TabsTrigger value="settings">{language === "ar" ? "الإعدادات" : "Settings"}</TabsTrigger>
                      <TabsTrigger value="preview">{language === "ar" ? "معاينة" : "Preview"}</TabsTrigger>
                    </TabsList>

                    <TabsContent value="customer" className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="customerName">{language === "ar" ? "اسم العميل *" : "Customer Name *"}</Label>
                          <Input
                            id="customerName"
                            value={newInvoice.customerName}
                            onChange={(e) => setNewInvoice({ ...newInvoice, customerName: e.target.value })}
                            placeholder={language === "ar" ? "أدخل اسم العميل" : "Enter customer name"}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="customerEmail">{language === "ar" ? "البريد الإلكتروني *" : "Email *"}</Label>
                          <Input
                            id="customerEmail"
                            type="email"
                            value={newInvoice.customerEmail}
                            onChange={(e) => setNewInvoice({ ...newInvoice, customerEmail: e.target.value })}
                            placeholder="customer@example.com"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="customerPhone">{language === "ar" ? "رقم الهاتف" : "Phone Number"}</Label>
                          <Input
                            id="customerPhone"
                            value={newInvoice.customerPhone}
                            onChange={(e) => setNewInvoice({ ...newInvoice, customerPhone: e.target.value })}
                            placeholder="+966501234567"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="customerTaxNumber">
                            {language === "ar" ? "الرقم الضريبي" : "Tax Number"}
                          </Label>
                          <Input
                            id="customerTaxNumber"
                            value={newInvoice.customerTaxNumber}
                            onChange={(e) => setNewInvoice({ ...newInvoice, customerTaxNumber: e.target.value })}
                            placeholder="300123456789003"
                          />
                        </div>
                        <div className="col-span-2 space-y-2">
                          <Label htmlFor="customerAddress">{language === "ar" ? "العنوان" : "Address"}</Label>
                          <Textarea
                            id="customerAddress"
                            value={newInvoice.customerAddress}
                            onChange={(e) => setNewInvoice({ ...newInvoice, customerAddress: e.target.value })}
                            placeholder={language === "ar" ? "أدخل عنوان العميل" : "Enter customer address"}
                            rows={3}
                          />
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="items" className="space-y-4">
                      <div className="flex justify-between items-center">
                        <h3 className="text-lg font-semibold">
                          {language === "ar" ? "عناصر الفاتورة" : "Invoice Items"}
                        </h3>
                        <Button onClick={addNewItem} variant="outline" size="sm">
                          <Plus className="h-4 w-4 mr-2" />
                          {language === "ar" ? "إضافة عنصر" : "Add Item"}
                        </Button>
                      </div>
                      <div className="space-y-4">
                        {newInvoice.items.map((item, index) => (
                          <div key={item.id} className="grid grid-cols-12 gap-4 items-end p-4 border rounded-lg">
                            <div className="col-span-5">
                              <Label>{language === "ar" ? "الوصف" : "Description"}</Label>
                              <Input
                                value={item.description}
                                onChange={(e) => updateItem(index, "description", e.target.value)}
                                placeholder={language === "ar" ? "وصف العنصر" : "Item description"}
                              />
                            </div>
                            <div className="col-span-2">
                              <Label>{language === "ar" ? "الكمية" : "Quantity"}</Label>
                              <Input
                                type="number"
                                value={item.quantity}
                                onChange={(e) => updateItem(index, "quantity", Number(e.target.value))}
                                min="1"
                              />
                            </div>
                            <div className="col-span-2">
                              <Label>{language === "ar" ? "السعر" : "Unit Price"}</Label>
                              <Input
                                type="number"
                                step="0.01"
                                value={item.unitPrice}
                                onChange={(e) => updateItem(index, "unitPrice", Number(e.target.value))}
                                min="0"
                              />
                            </div>
                            <div className="col-span-2">
                              <Label>{language === "ar" ? "الإجمالي" : "Total"}</Label>
                              <Input value={item.total.toFixed(2)} readOnly className="bg-gray-50" />
                            </div>
                            <div className="col-span-1">
                              <Button
                                onClick={() => removeItem(index)}
                                variant="outline"
                                size="sm"
                                className="text-red-600 hover:text-red-700"
                                disabled={newInvoice.items.length === 1}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="settings" className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="issueDate">{language === "ar" ? "تاريخ الإصدار" : "Issue Date"}</Label>
                          <Input
                            id="issueDate"
                            type="date"
                            value={newInvoice.issueDate}
                            onChange={(e) => setNewInvoice({ ...newInvoice, issueDate: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="dueDate">{language === "ar" ? "تاريخ الاستحقاق" : "Due Date"}</Label>
                          <Input
                            id="dueDate"
                            type="date"
                            value={newInvoice.dueDate}
                            onChange={(e) => setNewInvoice({ ...newInvoice, dueDate: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="currency">{language === "ar" ? "العملة" : "Currency"}</Label>
                          <Select onValueChange={(value: any) => setNewInvoice({ ...newInvoice, currency: value })}>
                            <SelectTrigger>
                              <SelectValue placeholder={language === "ar" ? "اختر العملة" : "Select currency"} />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="SAR">ريال سعودي (SAR)</SelectItem>
                              <SelectItem value="USD">دولار أمريكي (USD)</SelectItem>
                              <SelectItem value="EUR">يورو (EUR)</SelectItem>
                              <SelectItem value="EGP">جنيه مصري (EGP)</SelectItem>
                              <SelectItem value="AED">درهم إماراتي (AED)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="template">{language === "ar" ? "قالب الفاتورة" : "Invoice Template"}</Label>
                          <Select onValueChange={(value: any) => setNewInvoice({ ...newInvoice, template: value })}>
                            <SelectTrigger>
                              <SelectValue placeholder={language === "ar" ? "اختر القالب" : "Select template"} />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="modern">{language === "ar" ? "عصري" : "Modern"}</SelectItem>
                              <SelectItem value="classic">{language === "ar" ? "كلاسيكي" : "Classic"}</SelectItem>
                              <SelectItem value="minimal">{language === "ar" ? "بسيط" : "Minimal"}</SelectItem>
                              <SelectItem value="corporate">{language === "ar" ? "مؤسسي" : "Corporate"}</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="taxRate">{language === "ar" ? "معدل الضريبة (%)" : "Tax Rate (%)"}</Label>
                          <Input
                            id="taxRate"
                            type="number"
                            step="0.01"
                            value={newInvoice.taxRate}
                            onChange={(e) => setNewInvoice({ ...newInvoice, taxRate: Number(e.target.value) })}
                            min="0"
                            max="100"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="discount">{language === "ar" ? "الخصم" : "Discount"}</Label>
                          <Input
                            id="discount"
                            type="number"
                            step="0.01"
                            value={newInvoice.discount}
                            onChange={(e) => setNewInvoice({ ...newInvoice, discount: Number(e.target.value) })}
                            min="0"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="paymentMethod">{language === "ar" ? "طريقة الدفع" : "Payment Method"}</Label>
                          <Input
                            id="paymentMethod"
                            value={newInvoice.paymentMethod}
                            onChange={(e) => setNewInvoice({ ...newInvoice, paymentMethod: e.target.value })}
                            placeholder={language === "ar" ? "تحويل بنكي، نقدي، إلخ" : "Bank transfer, cash, etc."}
                          />
                        </div>
                        <div className="col-span-2 space-y-2">
                          <Label htmlFor="notes">{language === "ar" ? "ملاحظات" : "Notes"}</Label>
                          <Textarea
                            id="notes"
                            value={newInvoice.notes}
                            onChange={(e) => setNewInvoice({ ...newInvoice, notes: e.target.value })}
                            placeholder={language === "ar" ? "ملاحظات إضافية" : "Additional notes"}
                            rows={3}
                          />
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="preview" className="space-y-4">
                      <div className="bg-white p-6 border rounded-lg">
                        <h3 className="text-lg font-semibold mb-4">
                          {language === "ar" ? "معاينة الفاتورة" : "Invoice Preview"}
                        </h3>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <h4 className="font-medium">{language === "ar" ? "بيانات العميل:" : "Customer:"}</h4>
                              <p>{newInvoice.customerName}</p>
                              <p>{newInvoice.customerEmail}</p>
                            </div>
                            <div>
                              <h4 className="font-medium">
                                {language === "ar" ? "تفاصيل الفاتورة:" : "Invoice Details:"}
                              </h4>
                              <p>
                                {language === "ar" ? "التاريخ:" : "Date:"} {newInvoice.issueDate}
                              </p>
                              <p>
                                {language === "ar" ? "العملة:" : "Currency:"} {newInvoice.currency}
                              </p>
                            </div>
                          </div>
                          <div>
                            <h4 className="font-medium mb-2">{language === "ar" ? "العناصر:" : "Items:"}</h4>
                            <div className="space-y-2">
                              {newInvoice.items.map((item, index) => (
                                <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                  <span>{item.description}</span>
                                  <span>
                                    {item.quantity} × {item.unitPrice} = {item.total}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                          <div className="border-t pt-4">
                            <div className="flex justify-between">
                              <span>{language === "ar" ? "المجموع الفرعي:" : "Subtotal:"}</span>
                              <span>
                                {newInvoice.items.reduce((sum, item) => sum + item.total, 0).toFixed(2)}{" "}
                                {newInvoice.currency}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span>
                                {language === "ar" ? "الضريبة:" : "Tax:"} ({newInvoice.taxRate}%)
                              </span>
                              <span>
                                {(
                                  (newInvoice.items.reduce((sum, item) => sum + item.total, 0) * newInvoice.taxRate) /
                                  100
                                ).toFixed(2)}{" "}
                                {newInvoice.currency}
                              </span>
                            </div>
                            {newInvoice.discount > 0 && (
                              <div className="flex justify-between">
                                <span>{language === "ar" ? "الخصم:" : "Discount:"}</span>
                                <span>
                                  -{newInvoice.discount.toFixed(2)} {newInvoice.currency}
                                </span>
                              </div>
                            )}
                            <div className="flex justify-between font-bold text-lg border-t pt-2">
                              <span>{language === "ar" ? "الإجمالي:" : "Total:"}</span>
                              <span>
                                {(
                                  newInvoice.items.reduce((sum, item) => sum + item.total, 0) +
                                  (newInvoice.items.reduce((sum, item) => sum + item.total, 0) * newInvoice.taxRate) /
                                    100 -
                                  newInvoice.discount
                                ).toFixed(2)}{" "}
                                {newInvoice.currency}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>

                  <div className="flex justify-end gap-2 mt-6">
                    <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                      {language === "ar" ? "إلغاء" : "Cancel"}
                    </Button>
                    <Button onClick={handleAddInvoice} className="bg-rose-600 hover:bg-rose-700">
                      {language === "ar" ? "إنشاء الفاتورة" : "Create Invoice"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-rose-500 to-rose-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-rose-100">
                    {language === "ar" ? "إجمالي الفواتير" : "Total Invoices"}
                  </p>
                  <p className="text-2xl font-bold">{totalInvoices}</p>
                </div>
                <FileText className="h-8 w-8 text-rose-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-100">
                    {language === "ar" ? "فواتير مدفوعة" : "Paid Invoices"}
                  </p>
                  <p className="text-2xl font-bold">{paidInvoices}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-100">
                    {language === "ar" ? "إجمالي الإيرادات" : "Total Revenue"}
                  </p>
                  <p className="text-2xl font-bold">{formatCurrency(totalRevenue, "SAR")}</p>
                </div>
                <DollarSign className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-orange-100">
                    {language === "ar" ? "فواتير متأخرة" : "Overdue Invoices"}
                  </p>
                  <p className="text-2xl font-bold">{overdueInvoices}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-orange-200" />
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
                      ? "البحث في الفواتير (رقم الفاتورة، اسم العميل، البريد الإلكتروني)"
                      : "Search invoices (invoice number, customer name, email)"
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
                  <SelectItem value="all">{language === "ar" ? "جميع الحالات" : "All Status"}</SelectItem>
                  <SelectItem value="draft">{language === "ar" ? "مسودة" : "Draft"}</SelectItem>
                  <SelectItem value="sent">{language === "ar" ? "مرسلة" : "Sent"}</SelectItem>
                  <SelectItem value="paid">{language === "ar" ? "مدفوعة" : "Paid"}</SelectItem>
                  <SelectItem value="overdue">{language === "ar" ? "متأخرة" : "Overdue"}</SelectItem>
                  <SelectItem value="cancelled">{language === "ar" ? "ملغية" : "Cancelled"}</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                {language === "ar" ? "تصفية متقدمة" : "Advanced Filter"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Invoices Table */}
        <Card>
          <CardHeader>
            <CardTitle>{language === "ar" ? "قائمة الفواتير" : "Invoices List"}</CardTitle>
            <CardDescription>
              {language === "ar"
                ? "عرض جميع الفواتير مع إمكانية الطباعة والتحميل"
                : "View all invoices with print and download options"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{language === "ar" ? "رقم الفاتورة" : "Invoice Number"}</TableHead>
                    <TableHead>{language === "ar" ? "العميل" : "Customer"}</TableHead>
                    <TableHead>{language === "ar" ? "تاريخ الإصدار" : "Issue Date"}</TableHead>
                    <TableHead>{language === "ar" ? "تاريخ الاستحقاق" : "Due Date"}</TableHead>
                    <TableHead>{language === "ar" ? "المبلغ" : "Amount"}</TableHead>
                    <TableHead>{language === "ar" ? "العملة" : "Currency"}</TableHead>
                    <TableHead>{language === "ar" ? "الحالة" : "Status"}</TableHead>
                    <TableHead>{language === "ar" ? "الإجراءات" : "Actions"}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInvoices.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell className="font-medium">{invoice.invoiceNumber}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{invoice.customerName}</p>
                          <p className="text-sm text-slate-500">{invoice.customerEmail}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(invoice.issueDate).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US")}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(invoice.dueDate).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US")}
                        </div>
                      </TableCell>
                      <TableCell className="font-bold text-green-600">
                        {formatCurrency(invoice.total, invoice.currency)}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{invoice.currency}</Badge>
                      </TableCell>
                      <TableCell>{getStatusBadge(invoice.status)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setSelectedInvoice(invoice)
                              setIsViewDialogOpen(true)
                            }}
                          >
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handlePrintInvoice(invoice)}>
                            <Printer className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleDownloadInvoice(invoice)}>
                            <Download className="h-3 w-3" />
                          </Button>
                          {hasPermission("write") && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setSelectedInvoice(invoice)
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
                              onClick={() => handleDeleteInvoice(invoice.id)}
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

        {/* View Invoice Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{language === "ar" ? "تفاصيل الفاتورة" : "Invoice Details"}</DialogTitle>
            </DialogHeader>
            {selectedInvoice && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-lg mb-3">
                      {language === "ar" ? "بيانات الفاتورة" : "Invoice Information"}
                    </h3>
                    <div className="space-y-2">
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "رقم الفاتورة" : "Invoice Number"}
                        </Label>
                        <p className="text-sm font-mono">{selectedInvoice.invoiceNumber}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "تاريخ الإصدار" : "Issue Date"}
                        </Label>
                        <p className="text-sm">
                          {new Date(selectedInvoice.issueDate).toLocaleDateString(
                            language === "ar" ? "ar-SA" : "en-US",
                          )}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "تاريخ الاستحقاق" : "Due Date"}
                        </Label>
                        <p className="text-sm">
                          {new Date(selectedInvoice.dueDate).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US")}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "الحالة" : "Status"}
                        </Label>
                        <div className="mt-1">{getStatusBadge(selectedInvoice.status)}</div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-3">
                      {language === "ar" ? "بيانات العميل" : "Customer Information"}
                    </h3>
                    <div className="space-y-2">
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "الاسم" : "Name"}
                        </Label>
                        <p className="text-sm">{selectedInvoice.customerName}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "البريد الإلكتروني" : "Email"}
                        </Label>
                        <p className="text-sm">{selectedInvoice.customerEmail}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "الهاتف" : "Phone"}
                        </Label>
                        <p className="text-sm">{selectedInvoice.customerPhone}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "العنوان" : "Address"}
                        </Label>
                        <p className="text-sm">{selectedInvoice.customerAddress}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-3">
                    {language === "ar" ? "عناصر الفاتورة" : "Invoice Items"}
                  </h3>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>{language === "ar" ? "الوصف" : "Description"}</TableHead>
                        <TableHead>{language === "ar" ? "الكمية" : "Quantity"}</TableHead>
                        <TableHead>{language === "ar" ? "السعر" : "Unit Price"}</TableHead>
                        <TableHead>{language === "ar" ? "الإجمالي" : "Total"}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedInvoice.items.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell>{item.description}</TableCell>
                          <TableCell>{item.quantity}</TableCell>
                          <TableCell>{formatCurrency(item.unitPrice, selectedInvoice.currency)}</TableCell>
                          <TableCell>{formatCurrency(item.total, selectedInvoice.currency)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                <div className="bg-slate-50 p-4 rounded-lg">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>{language === "ar" ? "المجموع الفرعي:" : "Subtotal:"}</span>
                      <span>{formatCurrency(selectedInvoice.subtotal, selectedInvoice.currency)}</span>
                    </div>
                    {selectedInvoice.discount > 0 && (
                      <div className="flex justify-between">
                        <span>{language === "ar" ? "الخصم:" : "Discount:"}</span>
                        <span>-{formatCurrency(selectedInvoice.discount, selectedInvoice.currency)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>
                        {language === "ar" ? "الضريبة:" : "Tax:"} ({selectedInvoice.taxRate}%)
                      </span>
                      <span>{formatCurrency(selectedInvoice.taxAmount, selectedInvoice.currency)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg border-t pt-2">
                      <span>{language === "ar" ? "الإجمالي:" : "Total:"}</span>
                      <span>{formatCurrency(selectedInvoice.total, selectedInvoice.currency)}</span>
                    </div>
                  </div>
                </div>

                {selectedInvoice.notes && (
                  <div>
                    <Label className="text-sm font-medium text-slate-600">
                      {language === "ar" ? "ملاحظات" : "Notes"}
                    </Label>
                    <p className="text-sm mt-1">{selectedInvoice.notes}</p>
                  </div>
                )}

                <div className="flex justify-end gap-2">
                  <Button onClick={() => handlePrintInvoice(selectedInvoice)} variant="outline">
                    <Printer className="h-4 w-4 mr-2" />
                    {language === "ar" ? "طباعة" : "Print"}
                  </Button>
                  <Button onClick={() => handleDownloadInvoice(selectedInvoice)}>
                    <Download className="h-4 w-4 mr-2" />
                    {language === "ar" ? "تحميل" : "Download"}
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Print Dialog */}
        <Dialog open={isPrintDialogOpen} onOpenChange={setIsPrintDialogOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{language === "ar" ? "طباعة الفاتورة" : "Print Invoice"}</DialogTitle>
              <DialogDescription>{language === "ar" ? "اختر قالب الطباعة" : "Choose print template"}</DialogDescription>
            </DialogHeader>
            {selectedInvoice && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>{language === "ar" ? "قالب الطباعة" : "Print Template"}</Label>
                  <Select defaultValue={selectedInvoice.template}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="modern">{language === "ar" ? "عصري" : "Modern"}</SelectItem>
                      <SelectItem value="classic">{language === "ar" ? "كلاسيكي" : "Classic"}</SelectItem>
                      <SelectItem value="minimal">{language === "ar" ? "بسيط" : "Minimal"}</SelectItem>
                      <SelectItem value="corporate">{language === "ar" ? "مؤسسي" : "Corporate"}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsPrintDialogOpen(false)}>
                    {language === "ar" ? "إلغاء" : "Cancel"}
                  </Button>
                  <Button
                    onClick={() => {
                      handleDownloadInvoice(selectedInvoice)
                      setIsPrintDialogOpen(false)
                    }}
                  >
                    <Printer className="h-4 w-4 mr-2" />
                    {language === "ar" ? "طباعة" : "Print"}
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </main>
    </div>
  )
}
