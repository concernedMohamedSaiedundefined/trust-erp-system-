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
  Package,
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  ArrowLeft,
  Globe,
  Calendar,
  AlertTriangle,
  TrendingUp,
  Warehouse,
} from "lucide-react"
import Link from "next/link"

interface Product {
  id: string
  name: string
  nameEn: string
  type: string
  category: string
  season: string
  supplierId: string
  supplierName: string
  harvestDate: string
  status: "processing" | "ready" | "sold" | "damaged"
  quantityReceived: number
  quantitySold: number
  quantityDamaged: number
  currentStock: number
  unit: string
  alertLevel: number
  costPrice: number
  sellingPrice: number
  profitMargin: number
  currency: "SAR" | "USD" | "EGP"
  storageLocation: string
  expiryDate: string
  batchNumber: string
  qualityGrade: "A" | "B" | "C"
  notes: string
  createdBy: string
  createdAt: string
  updatedAt: string
}

interface StockMovement {
  id: string
  productId: string
  productName: string
  movementType: "in" | "out" | "adjustment" | "damage" | "return"
  quantity: number
  unit: string
  reason: string
  referenceNumber: string
  movementDate: string
  createdBy: string
  createdAt: string
}

const sampleProducts: Product[] = [
  {
    id: "1",
    name: "تمر المجهول درجة أولى",
    nameEn: "Premium Medjool Dates",
    type: "تمور",
    category: "منتجات زراعية",
    season: "شتوي",
    supplierId: "1",
    supplierName: "مزارع الخير للمنتجات الزراعية",
    harvestDate: "2024-01-15",
    status: "ready",
    quantityReceived: 5000,
    quantitySold: 3200,
    quantityDamaged: 50,
    currentStock: 1750,
    unit: "كيلو",
    alertLevel: 500,
    costPrice: 35,
    sellingPrice: 45,
    profitMargin: 28.57,
    currency: "SAR",
    storageLocation: "مخزن A - رف 1",
    expiryDate: "2025-01-15",
    batchNumber: "MD-2024-001",
    qualityGrade: "A",
    notes: "تمور عالية الجودة من المدينة المنورة",
    createdBy: "admin",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-25T10:30:00Z",
  },
  {
    id: "2",
    name: "برتقال أبو صرة",
    nameEn: "Navel Orange",
    type: "حمضيات",
    category: "فواكه طازجة",
    season: "شتوي",
    supplierId: "2",
    supplierName: "شركة النخيل للتمور",
    harvestDate: "2024-01-20",
    status: "processing",
    quantityReceived: 8000,
    quantitySold: 6500,
    quantityDamaged: 100,
    currentStock: 1400,
    unit: "كيلو",
    alertLevel: 1000,
    costPrice: 6,
    sellingPrice: 8,
    profitMargin: 33.33,
    currency: "SAR",
    storageLocation: "مخزن B - رف 2",
    expiryDate: "2024-03-20",
    batchNumber: "OR-2024-002",
    qualityGrade: "A",
    notes: "برتقال طازج من مصر",
    createdBy: "manager",
    createdAt: "2024-01-05T00:00:00Z",
    updatedAt: "2024-01-22T14:15:00Z",
  },
  {
    id: "3",
    name: "لوز كاليفورنيا",
    nameEn: "California Almonds",
    type: "مكسرات",
    category: "مكسرات مجففة",
    season: "صيفي",
    supplierId: "1",
    supplierName: "مزارع الخير للمنتجات الزراعية",
    harvestDate: "2023-08-15",
    status: "ready",
    quantityReceived: 2000,
    quantitySold: 1200,
    quantityDamaged: 20,
    currentStock: 780,
    unit: "كيلو",
    alertLevel: 200,
    costPrice: 75,
    sellingPrice: 85,
    profitMargin: 13.33,
    currency: "USD",
    storageLocation: "مخزن C - رف 3",
    expiryDate: "2025-08-15",
    batchNumber: "AL-2023-003",
    qualityGrade: "A",
    notes: "لوز مستورد من كاليفورنيا",
    createdBy: "admin",
    createdAt: "2023-08-20T00:00:00Z",
    updatedAt: "2024-01-20T09:45:00Z",
  },
]

const sampleStockMovements: StockMovement[] = [
  {
    id: "1",
    productId: "1",
    productName: "تمر المجهول درجة أولى",
    movementType: "out",
    quantity: 500,
    unit: "كيلو",
    reason: "مبيعات للعميل أحمد محمد",
    referenceNumber: "INV-2024-001",
    movementDate: "2024-01-25",
    createdBy: "admin",
    createdAt: "2024-01-25T10:30:00Z",
  },
  {
    id: "2",
    productId: "2",
    productName: "برتقال أبو صرة",
    movementType: "in",
    quantity: 1000,
    unit: "كيلو",
    reason: "استلام شحنة جديدة",
    referenceNumber: "PUR-2024-002",
    movementDate: "2024-01-22",
    createdBy: "manager",
    createdAt: "2024-01-22T14:15:00Z",
  },
  {
    id: "3",
    productId: "1",
    productName: "تمر المجهول درجة أولى",
    movementType: "damage",
    quantity: 25,
    unit: "كيلو",
    reason: "تلف أثناء النقل",
    referenceNumber: "DMG-2024-001",
    movementDate: "2024-01-20",
    createdBy: "warehouse_manager",
    createdAt: "2024-01-20T16:20:00Z",
  },
]

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(sampleProducts)
  const [stockMovements, setStockMovements] = useState<StockMovement[]>(sampleStockMovements)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [filterCategory, setFilterCategory] = useState<string>("all")
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isStockMovementDialogOpen, setIsStockMovementDialogOpen] = useState(false)

  const { user, hasPermission } = useAuth()
  const { language, toggleLanguage } = useLanguage()
  const { updateData } = useData()

  const [newProduct, setNewProduct] = useState({
    name: "",
    nameEn: "",
    type: "",
    category: "",
    season: "",
    supplierId: "",
    harvestDate: "",
    unit: "كيلو",
    alertLevel: 0,
    costPrice: 0,
    sellingPrice: 0,
    currency: "SAR" as const,
    storageLocation: "",
    expiryDate: "",
    batchNumber: "",
    qualityGrade: "A" as const,
    notes: "",
  })

  const [newStockMovement, setNewStockMovement] = useState({
    productId: "",
    movementType: "in" as const,
    quantity: 0,
    reason: "",
    referenceNumber: "",
    movementDate: new Date().toISOString().split("T")[0],
  })

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.batchNumber.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = filterStatus === "all" || product.status === filterStatus
    const matchesCategory = filterCategory === "all" || product.category === filterCategory

    return matchesSearch && matchesStatus && matchesCategory
  })

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.type || !newProduct.supplierId) {
      alert(language === "ar" ? "يرجى ملء جميع الحقول المطلوبة" : "Please fill all required fields")
      return
    }

    const profitMargin =
      newProduct.sellingPrice > 0
        ? ((newProduct.sellingPrice - newProduct.costPrice) / newProduct.sellingPrice) * 100
        : 0

    const product: Product = {
      id: Date.now().toString(),
      ...newProduct,
      supplierName: "مورد جديد", // This should be fetched from suppliers
      status: "processing",
      quantityReceived: 0,
      quantitySold: 0,
      quantityDamaged: 0,
      currentStock: 0,
      profitMargin,
      createdBy: user?.username || "unknown",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    const updatedProducts = [...products, product]
    setProducts(updatedProducts)
    updateData("products", updatedProducts)

    setNewProduct({
      name: "",
      nameEn: "",
      type: "",
      category: "",
      season: "",
      supplierId: "",
      harvestDate: "",
      unit: "كيلو",
      alertLevel: 0,
      costPrice: 0,
      sellingPrice: 0,
      currency: "SAR",
      storageLocation: "",
      expiryDate: "",
      batchNumber: "",
      qualityGrade: "A",
      notes: "",
    })
    setIsAddDialogOpen(false)
  }

  const handleAddStockMovement = () => {
    if (!newStockMovement.productId || !newStockMovement.reason || newStockMovement.quantity <= 0) {
      alert(language === "ar" ? "يرجى ملء جميع الحقول المطلوبة" : "Please fill all required fields")
      return
    }

    const selectedProduct = products.find((p) => p.id === newStockMovement.productId)
    if (!selectedProduct) return

    const movement: StockMovement = {
      id: Date.now().toString(),
      ...newStockMovement,
      productName: selectedProduct.name,
      unit: selectedProduct.unit,
      createdBy: user?.username || "unknown",
      createdAt: new Date().toISOString(),
    }

    setStockMovements([...stockMovements, movement])

    // Update product stock
    const updatedProducts = products.map((p) => {
      if (p.id === newStockMovement.productId) {
        let newStock = p.currentStock
        if (newStockMovement.movementType === "in") {
          newStock += newStockMovement.quantity
        } else if (newStockMovement.movementType === "out" || newStockMovement.movementType === "damage") {
          newStock -= newStockMovement.quantity
        }
        return { ...p, currentStock: Math.max(0, newStock), updatedAt: new Date().toISOString() }
      }
      return p
    })
    setProducts(updatedProducts)
    updateData("products", updatedProducts)

    setNewStockMovement({
      productId: "",
      movementType: "in",
      quantity: 0,
      reason: "",
      referenceNumber: "",
      movementDate: new Date().toISOString().split("T")[0],
    })
    setIsStockMovementDialogOpen(false)
  }

  const handleDeleteProduct = (productId: string) => {
    if (!hasPermission("delete")) {
      alert(language === "ar" ? "ليس لديك صلاحية للحذف" : "You don't have permission to delete")
      return
    }

    if (
      confirm(language === "ar" ? "هل أنت متأكد من حذف هذا المنتج؟" : "Are you sure you want to delete this product?")
    ) {
      const updatedProducts = products.filter((p) => p.id !== productId)
      setProducts(updatedProducts)
      updateData("products", updatedProducts)
    }
  }

  const totalProducts = products.length
  const lowStockProducts = products.filter((p) => p.currentStock <= p.alertLevel).length
  const totalValue = products.reduce((sum, p) => sum + p.currentStock * p.costPrice, 0)
  const readyProducts = products.filter((p) => p.status === "ready").length

  const getStatusBadge = (status: string) => {
    const statuses = {
      processing: { label: language === "ar" ? "قيد المعالجة" : "Processing", color: "bg-yellow-100 text-yellow-800" },
      ready: { label: language === "ar" ? "جاهز" : "Ready", color: "bg-green-100 text-green-800" },
      sold: { label: language === "ar" ? "مباع" : "Sold", color: "bg-blue-100 text-blue-800" },
      damaged: { label: language === "ar" ? "تالف" : "Damaged", color: "bg-red-100 text-red-800" },
    }
    const statusInfo = statuses[status as keyof typeof statuses] || {
      label: status,
      color: "bg-gray-100 text-gray-800",
    }
    return <Badge className={statusInfo.color}>{statusInfo.label}</Badge>
  }

  const getGradeBadge = (grade: string) => {
    const grades = {
      A: { label: "درجة أولى", color: "bg-green-100 text-green-800" },
      B: { label: "درجة ثانية", color: "bg-yellow-100 text-yellow-800" },
      C: { label: "درجة ثالثة", color: "bg-orange-100 text-orange-800" },
    }
    const gradeInfo = grades[grade as keyof typeof grades] || {
      label: grade,
      color: "bg-gray-100 text-gray-800",
    }
    return <Badge className={gradeInfo.color}>{gradeInfo.label}</Badge>
  }

  const getMovementTypeBadge = (type: string) => {
    const types = {
      in: { label: language === "ar" ? "وارد" : "In", color: "bg-green-100 text-green-800" },
      out: { label: language === "ar" ? "صادر" : "Out", color: "bg-blue-100 text-blue-800" },
      adjustment: { label: language === "ar" ? "تعديل" : "Adjustment", color: "bg-purple-100 text-purple-800" },
      damage: { label: language === "ar" ? "تلف" : "Damage", color: "bg-red-100 text-red-800" },
      return: { label: language === "ar" ? "مرتجع" : "Return", color: "bg-orange-100 text-orange-800" },
    }
    const typeInfo = types[type as keyof typeof types] || {
      label: type,
      color: "bg-gray-100 text-gray-800",
    }
    return <Badge className={typeInfo.color}>{typeInfo.label}</Badge>
  }

  const formatCurrency = (amount: number, currency: string) => {
    const symbols = {
      SAR: "ر.س",
      USD: "$",
      EGP: "ج.م",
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
                <Package className="h-8 w-8 text-emerald-600" />
                {language === "ar" ? "إدارة المنتجات والمخزون" : "Products & Inventory Management"}
              </h1>
              <p className="text-slate-600 mt-1">
                {language === "ar"
                  ? "إدارة شاملة للمنتجات وحركات المخزون"
                  : "Comprehensive products and inventory movement management"}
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
              data={filteredProducts}
              filename="products_inventory"
              title={language === "ar" ? "قائمة المنتجات والمخزون" : "Products & Inventory List"}
            />
            {hasPermission("write") && (
              <>
                <Dialog open={isStockMovementDialogOpen} onOpenChange={setIsStockMovementDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="bg-blue-600 hover:bg-blue-700 text-white">
                      <Plus className="h-4 w-4 mr-2" />
                      {language === "ar" ? "حركة مخزون" : "Stock Movement"}
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>
                        {language === "ar" ? "إضافة حركة مخزون جديدة" : "Add New Stock Movement"}
                      </DialogTitle>
                      <DialogDescription>
                        {language === "ar" ? "أدخل تفاصيل حركة المخزون" : "Enter stock movement details"}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid grid-cols-2 gap-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="productId">{language === "ar" ? "المنتج *" : "Product *"}</Label>
                        <Select
                          onValueChange={(value) => setNewStockMovement({ ...newStockMovement, productId: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder={language === "ar" ? "اختر المنتج" : "Select product"} />
                          </SelectTrigger>
                          <SelectContent>
                            {products.map((product) => (
                              <SelectItem key={product.id} value={product.id}>
                                {product.name} - {language === "ar" ? "المخزون:" : "Stock:"} {product.currentStock}{" "}
                                {product.unit}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="movementType">{language === "ar" ? "نوع الحركة *" : "Movement Type *"}</Label>
                        <Select
                          onValueChange={(value: any) =>
                            setNewStockMovement({ ...newStockMovement, movementType: value })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder={language === "ar" ? "اختر النوع" : "Select type"} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="in">{language === "ar" ? "وارد" : "In"}</SelectItem>
                            <SelectItem value="out">{language === "ar" ? "صادر" : "Out"}</SelectItem>
                            <SelectItem value="adjustment">{language === "ar" ? "تعديل" : "Adjustment"}</SelectItem>
                            <SelectItem value="damage">{language === "ar" ? "تلف" : "Damage"}</SelectItem>
                            <SelectItem value="return">{language === "ar" ? "مرتجع" : "Return"}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="quantity">{language === "ar" ? "الكمية *" : "Quantity *"}</Label>
                        <Input
                          id="quantity"
                          type="number"
                          value={newStockMovement.quantity}
                          onChange={(e) =>
                            setNewStockMovement({ ...newStockMovement, quantity: Number(e.target.value) })
                          }
                          placeholder="0"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="movementDate">{language === "ar" ? "تاريخ الحركة *" : "Movement Date *"}</Label>
                        <Input
                          id="movementDate"
                          type="date"
                          value={newStockMovement.movementDate}
                          onChange={(e) => setNewStockMovement({ ...newStockMovement, movementDate: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="referenceNumber">{language === "ar" ? "رقم المرجع" : "Reference Number"}</Label>
                        <Input
                          id="referenceNumber"
                          value={newStockMovement.referenceNumber}
                          onChange={(e) =>
                            setNewStockMovement({ ...newStockMovement, referenceNumber: e.target.value })
                          }
                          placeholder={language === "ar" ? "رقم المرجع" : "Reference number"}
                        />
                      </div>
                      <div className="col-span-2 space-y-2">
                        <Label htmlFor="reason">{language === "ar" ? "السبب *" : "Reason *"}</Label>
                        <Textarea
                          id="reason"
                          value={newStockMovement.reason}
                          onChange={(e) => setNewStockMovement({ ...newStockMovement, reason: e.target.value })}
                          placeholder={language === "ar" ? "سبب الحركة" : "Movement reason"}
                          rows={3}
                          required
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" onClick={() => setIsStockMovementDialogOpen(false)}>
                        {language === "ar" ? "إلغاء" : "Cancel"}
                      </Button>
                      <Button onClick={handleAddStockMovement} className="bg-blue-600 hover:bg-blue-700">
                        {language === "ar" ? "إضافة الحركة" : "Add Movement"}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>

                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-emerald-600 hover:bg-emerald-700">
                      <Plus className="h-4 w-4 mr-2" />
                      {language === "ar" ? "إضافة منتج جديد" : "Add New Product"}
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>{language === "ar" ? "إضافة منتج جديد" : "Add New Product"}</DialogTitle>
                      <DialogDescription>
                        {language === "ar" ? "أدخل تفاصيل المنتج الجديد" : "Enter new product details"}
                      </DialogDescription>
                    </DialogHeader>

                    <Tabs defaultValue="basic" className="w-full">
                      <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="basic">
                          {language === "ar" ? "البيانات الأساسية" : "Basic Info"}
                        </TabsTrigger>
                        <TabsTrigger value="pricing">
                          {language === "ar" ? "التسعير والتكلفة" : "Pricing & Cost"}
                        </TabsTrigger>
                        <TabsTrigger value="storage">
                          {language === "ar" ? "التخزين والجودة" : "Storage & Quality"}
                        </TabsTrigger>
                      </TabsList>

                      <TabsContent value="basic" className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="name">
                              {language === "ar" ? "اسم المنتج (عربي) *" : "Product Name (Arabic) *"}
                            </Label>
                            <Input
                              id="name"
                              value={newProduct.name}
                              onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                              placeholder={language === "ar" ? "أدخل اسم المنتج" : "Enter product name"}
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="nameEn">
                              {language === "ar" ? "اسم المنتج (إنجليزي)" : "Product Name (English)"}
                            </Label>
                            <Input
                              id="nameEn"
                              value={newProduct.nameEn}
                              onChange={(e) => setNewProduct({ ...newProduct, nameEn: e.target.value })}
                              placeholder="Enter product name in English"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="type">{language === "ar" ? "نوع المنتج *" : "Product Type *"}</Label>
                            <Select onValueChange={(value) => setNewProduct({ ...newProduct, type: value })}>
                              <SelectTrigger>
                                <SelectValue placeholder={language === "ar" ? "اختر النوع" : "Select type"} />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="تمور">تمور / Dates</SelectItem>
                                <SelectItem value="حمضيات">حمضيات / Citrus</SelectItem>
                                <SelectItem value="مكسرات">مكسرات / Nuts</SelectItem>
                                <SelectItem value="فواكه مجففة">فواكه مجففة / Dried Fruits</SelectItem>
                                <SelectItem value="خضروات">خضروات / Vegetables</SelectItem>
                                <SelectItem value="حبوب">حبوب / Grains</SelectItem>
                                <SelectItem value="بهارات">بهارات / Spices</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="category">{language === "ar" ? "الفئة" : "Category"}</Label>
                            <Select onValueChange={(value) => setNewProduct({ ...newProduct, category: value })}>
                              <SelectTrigger>
                                <SelectValue placeholder={language === "ar" ? "اختر الفئة" : "Select category"} />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="منتجات زراعية">منتجات زراعية</SelectItem>
                                <SelectItem value="فواكه طازجة">فواكه طازجة</SelectItem>
                                <SelectItem value="مكسرات مجففة">مكسرات مجففة</SelectItem>
                                <SelectItem value="منتجات عضوية">منتجات عضوية</SelectItem>
                                <SelectItem value="منتجات مصنعة">منتجات مصنعة</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="season">{language === "ar" ? "الموسم" : "Season"}</Label>
                            <Select onValueChange={(value) => setNewProduct({ ...newProduct, season: value })}>
                              <SelectTrigger>
                                <SelectValue placeholder={language === "ar" ? "اختر الموسم" : "Select season"} />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="شتوي">شتوي / Winter</SelectItem>
                                <SelectItem value="صيفي">صيفي / Summer</SelectItem>
                                <SelectItem value="ربيعي">ربيعي / Spring</SelectItem>
                                <SelectItem value="خريفي">خريفي / Autumn</SelectItem>
                                <SelectItem value="طوال السنة">طوال السنة / Year Round</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="unit">{language === "ar" ? "وحدة القياس" : "Unit of Measure"}</Label>
                            <Select onValueChange={(value) => setNewProduct({ ...newProduct, unit: value })}>
                              <SelectTrigger>
                                <SelectValue placeholder={language === "ar" ? "اختر الوحدة" : "Select unit"} />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="كيلو">كيلو / Kg</SelectItem>
                                <SelectItem value="جرام">جرام / Gram</SelectItem>
                                <SelectItem value="طن">طن / Ton</SelectItem>
                                <SelectItem value="قطعة">قطعة / Piece</SelectItem>
                                <SelectItem value="صندوق">صندوق / Box</SelectItem>
                                <SelectItem value="كرتون">كرتون / Carton</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="harvestDate">{language === "ar" ? "تاريخ الحصاد" : "Harvest Date"}</Label>
                            <Input
                              id="harvestDate"
                              type="date"
                              value={newProduct.harvestDate}
                              onChange={(e) => setNewProduct({ ...newProduct, harvestDate: e.target.value })}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="alertLevel">{language === "ar" ? "مستوى التنبيه" : "Alert Level"}</Label>
                            <Input
                              id="alertLevel"
                              type="number"
                              value={newProduct.alertLevel}
                              onChange={(e) => setNewProduct({ ...newProduct, alertLevel: Number(e.target.value) })}
                              placeholder="0"
                            />
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="pricing" className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="costPrice">{language === "ar" ? "سعر التكلفة *" : "Cost Price *"}</Label>
                            <Input
                              id="costPrice"
                              type="number"
                              step="0.01"
                              value={newProduct.costPrice}
                              onChange={(e) => setNewProduct({ ...newProduct, costPrice: Number(e.target.value) })}
                              placeholder="0.00"
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="sellingPrice">
                              {language === "ar" ? "سعر البيع *" : "Selling Price *"}
                            </Label>
                            <Input
                              id="sellingPrice"
                              type="number"
                              step="0.01"
                              value={newProduct.sellingPrice}
                              onChange={(e) => setNewProduct({ ...newProduct, sellingPrice: Number(e.target.value) })}
                              placeholder="0.00"
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="currency">{language === "ar" ? "العملة *" : "Currency *"}</Label>
                            <Select onValueChange={(value: any) => setNewProduct({ ...newProduct, currency: value })}>
                              <SelectTrigger>
                                <SelectValue placeholder={language === "ar" ? "اختر العملة" : "Select currency"} />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="SAR">ريال سعودي (SAR)</SelectItem>
                                <SelectItem value="USD">دولار أمريكي (USD)</SelectItem>
                                <SelectItem value="EGP">جنيه مصري (EGP)</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          {newProduct.sellingPrice > 0 && newProduct.costPrice > 0 && (
                            <div className="space-y-2">
                              <Label>{language === "ar" ? "هامش الربح" : "Profit Margin"}</Label>
                              <div className="p-3 bg-slate-50 rounded-lg">
                                <span className="text-lg font-bold text-green-600">
                                  {(
                                    ((newProduct.sellingPrice - newProduct.costPrice) / newProduct.sellingPrice) *
                                    100
                                  ).toFixed(2)}
                                  %
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      </TabsContent>

                      <TabsContent value="storage" className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="storageLocation">
                              {language === "ar" ? "موقع التخزين" : "Storage Location"}
                            </Label>
                            <Input
                              id="storageLocation"
                              value={newProduct.storageLocation}
                              onChange={(e) => setNewProduct({ ...newProduct, storageLocation: e.target.value })}
                              placeholder={language === "ar" ? "مخزن A - رف 1" : "Warehouse A - Shelf 1"}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="expiryDate">
                              {language === "ar" ? "تاريخ انتهاء الصلاحية" : "Expiry Date"}
                            </Label>
                            <Input
                              id="expiryDate"
                              type="date"
                              value={newProduct.expiryDate}
                              onChange={(e) => setNewProduct({ ...newProduct, expiryDate: e.target.value })}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="batchNumber">{language === "ar" ? "رقم الدفعة" : "Batch Number"}</Label>
                            <Input
                              id="batchNumber"
                              value={newProduct.batchNumber}
                              onChange={(e) => setNewProduct({ ...newProduct, batchNumber: e.target.value })}
                              placeholder="MD-2024-001"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="qualityGrade">{language === "ar" ? "درجة الجودة" : "Quality Grade"}</Label>
                            <Select
                              onValueChange={(value: any) => setNewProduct({ ...newProduct, qualityGrade: value })}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder={language === "ar" ? "اختر الدرجة" : "Select grade"} />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="A">{language === "ar" ? "درجة أولى (A)" : "Grade A"}</SelectItem>
                                <SelectItem value="B">{language === "ar" ? "درجة ثانية (B)" : "Grade B"}</SelectItem>
                                <SelectItem value="C">{language === "ar" ? "درجة ثالثة (C)" : "Grade C"}</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="col-span-2 space-y-2">
                            <Label htmlFor="notes">{language === "ar" ? "ملاحظات" : "Notes"}</Label>
                            <Textarea
                              id="notes"
                              value={newProduct.notes}
                              onChange={(e) => setNewProduct({ ...newProduct, notes: e.target.value })}
                              placeholder={language === "ar" ? "ملاحظات إضافية" : "Additional notes"}
                              rows={3}
                            />
                          </div>
                        </div>
                      </TabsContent>
                    </Tabs>

                    <div className="flex justify-end gap-2 mt-6">
                      <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                        {language === "ar" ? "إلغاء" : "Cancel"}
                      </Button>
                      <Button onClick={handleAddProduct} className="bg-emerald-600 hover:bg-emerald-700">
                        {language === "ar" ? "إضافة المنتج" : "Add Product"}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-emerald-100">
                    {language === "ar" ? "إجمالي المنتجات" : "Total Products"}
                  </p>
                  <p className="text-2xl font-bold">{totalProducts}</p>
                </div>
                <Package className="h-8 w-8 text-emerald-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-red-100">{language === "ar" ? "مخزون منخفض" : "Low Stock"}</p>
                  <p className="text-2xl font-bold">{lowStockProducts}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-100">
                    {language === "ar" ? "قيمة المخزون" : "Inventory Value"}
                  </p>
                  <p className="text-2xl font-bold">{formatCurrency(totalValue, "SAR")}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-100">
                    {language === "ar" ? "منتجات جاهزة" : "Ready Products"}
                  </p>
                  <p className="text-2xl font-bold">{readyProducts}</p>
                </div>
                <Warehouse className="h-8 w-8 text-green-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="products">{language === "ar" ? "المنتجات" : "Products"}</TabsTrigger>
            <TabsTrigger value="movements">{language === "ar" ? "حركات المخزون" : "Stock Movements"}</TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="space-y-6">
            {/* Search and Filter */}
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row items-center gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                    <Input
                      placeholder={
                        language === "ar"
                          ? "البحث في المنتجات (الاسم، النوع، رقم الدفعة)"
                          : "Search products (name, type, batch number)"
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
                      <SelectItem value="processing">{language === "ar" ? "قيد المعالجة" : "Processing"}</SelectItem>
                      <SelectItem value="ready">{language === "ar" ? "جاهز" : "Ready"}</SelectItem>
                      <SelectItem value="sold">{language === "ar" ? "مباع" : "Sold"}</SelectItem>
                      <SelectItem value="damaged">{language === "ar" ? "تالف" : "Damaged"}</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={filterCategory} onValueChange={setFilterCategory}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{language === "ar" ? "جميع الفئات" : "All Categories"}</SelectItem>
                      <SelectItem value="منتجات زراعية">منتجات زراعية</SelectItem>
                      <SelectItem value="فواكه طازجة">فواكه طازجة</SelectItem>
                      <SelectItem value="مكسرات مجففة">مكسرات مجففة</SelectItem>
                      <SelectItem value="منتجات عضوية">منتجات عضوية</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    {language === "ar" ? "تصفية متقدمة" : "Advanced Filter"}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Products Table */}
            <Card>
              <CardHeader>
                <CardTitle>{language === "ar" ? "قائمة المنتجات" : "Products List"}</CardTitle>
                <CardDescription>
                  {language === "ar"
                    ? "عرض جميع المنتجات مع تفاصيل المخزون والأسعار"
                    : "View all products with inventory details and pricing"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>{language === "ar" ? "المنتج" : "Product"}</TableHead>
                        <TableHead>{language === "ar" ? "النوع/الفئة" : "Type/Category"}</TableHead>
                        <TableHead>{language === "ar" ? "المخزون الحالي" : "Current Stock"}</TableHead>
                        <TableHead>{language === "ar" ? "مستوى التنبيه" : "Alert Level"}</TableHead>
                        <TableHead>{language === "ar" ? "سعر التكلفة" : "Cost Price"}</TableHead>
                        <TableHead>{language === "ar" ? "سعر البيع" : "Selling Price"}</TableHead>
                        <TableHead>{language === "ar" ? "هامش الربح" : "Profit Margin"}</TableHead>
                        <TableHead>{language === "ar" ? "الجودة" : "Quality"}</TableHead>
                        <TableHead>{language === "ar" ? "الحالة" : "Status"}</TableHead>
                        <TableHead>{language === "ar" ? "الإجراءات" : "Actions"}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredProducts.map((product) => (
                        <TableRow key={product.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{product.name}</p>
                              <p className="text-sm text-slate-500">{product.nameEn}</p>
                              <p className="text-xs text-slate-400">{product.batchNumber}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              <Badge variant="outline" className="mb-1">
                                {product.type}
                              </Badge>
                              <p className="text-sm text-slate-500">{product.category}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div
                              className={`font-bold ${product.currentStock <= product.alertLevel ? "text-red-600" : "text-green-600"}`}
                            >
                              {product.currentStock.toLocaleString()} {product.unit}
                              {product.currentStock <= product.alertLevel && (
                                <AlertTriangle className="h-4 w-4 text-red-500 inline ml-1" />
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="text-orange-600 font-medium">
                              {product.alertLevel.toLocaleString()} {product.unit}
                            </span>
                          </TableCell>
                          <TableCell>{formatCurrency(product.costPrice, product.currency)}</TableCell>
                          <TableCell className="font-medium">
                            {formatCurrency(product.sellingPrice, product.currency)}
                          </TableCell>
                          <TableCell>
                            <span
                              className={`font-bold ${product.profitMargin > 20 ? "text-green-600" : product.profitMargin > 10 ? "text-yellow-600" : "text-red-600"}`}
                            >
                              {product.profitMargin.toFixed(1)}%
                            </span>
                          </TableCell>
                          <TableCell>{getGradeBadge(product.qualityGrade)}</TableCell>
                          <TableCell>{getStatusBadge(product.status)}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  setSelectedProduct(product)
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
                                    setSelectedProduct(product)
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
                                  onClick={() => handleDeleteProduct(product.id)}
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
          </TabsContent>

          <TabsContent value="movements" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{language === "ar" ? "حركات المخزون الأخيرة" : "Recent Stock Movements"}</CardTitle>
                <CardDescription>
                  {language === "ar" ? "عرض جميع حركات المخزون مع التفاصيل" : "View all stock movements with details"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>{language === "ar" ? "التاريخ" : "Date"}</TableHead>
                        <TableHead>{language === "ar" ? "المنتج" : "Product"}</TableHead>
                        <TableHead>{language === "ar" ? "نوع الحركة" : "Movement Type"}</TableHead>
                        <TableHead>{language === "ar" ? "الكمية" : "Quantity"}</TableHead>
                        <TableHead>{language === "ar" ? "السبب" : "Reason"}</TableHead>
                        <TableHead>{language === "ar" ? "المرجع" : "Reference"}</TableHead>
                        <TableHead>{language === "ar" ? "المستخدم" : "User"}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {stockMovements.map((movement) => (
                        <TableRow key={movement.id}>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {new Date(movement.movementDate).toLocaleDateString(
                                language === "ar" ? "ar-SA" : "en-US",
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <p className="font-medium">{movement.productName}</p>
                          </TableCell>
                          <TableCell>{getMovementTypeBadge(movement.movementType)}</TableCell>
                          <TableCell
                            className={`font-bold ${
                              movement.movementType === "in"
                                ? "text-green-600"
                                : movement.movementType === "damage"
                                  ? "text-red-600"
                                  : "text-blue-600"
                            }`}
                          >
                            {movement.movementType === "out" || movement.movementType === "damage" ? "-" : "+"}
                            {movement.quantity.toLocaleString()} {movement.unit}
                          </TableCell>
                          <TableCell className="max-w-xs truncate">{movement.reason}</TableCell>
                          <TableCell className="font-mono text-sm">{movement.referenceNumber}</TableCell>
                          <TableCell>{movement.createdBy}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* View Product Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{language === "ar" ? "تفاصيل المنتج" : "Product Details"}</DialogTitle>
            </DialogHeader>
            {selectedProduct && (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Package className="h-8 w-8 text-emerald-600" />
                  <div>
                    <h3 className="font-semibold text-lg">{selectedProduct.name}</h3>
                    <p className="text-sm text-slate-500">{selectedProduct.nameEn}</p>
                  </div>
                  <div className="ml-auto">{getStatusBadge(selectedProduct.status)}</div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-lg mb-3">
                      {language === "ar" ? "معلومات أساسية" : "Basic Information"}
                    </h4>
                    <div className="space-y-2">
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "النوع" : "Type"}
                        </Label>
                        <p className="text-sm">{selectedProduct.type}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "الفئة" : "Category"}
                        </Label>
                        <p className="text-sm">{selectedProduct.category}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "الموسم" : "Season"}
                        </Label>
                        <p className="text-sm">{selectedProduct.season}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "رقم الدفعة" : "Batch Number"}
                        </Label>
                        <p className="text-sm font-mono">{selectedProduct.batchNumber}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "درجة الجودة" : "Quality Grade"}
                        </Label>
                        <div className="mt-1">{getGradeBadge(selectedProduct.qualityGrade)}</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-lg mb-3">
                      {language === "ar" ? "معلومات المخزون" : "Inventory Information"}
                    </h4>
                    <div className="space-y-2">
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "المخزون الحالي" : "Current Stock"}
                        </Label>
                        <p
                          className={`text-sm font-bold ${selectedProduct.currentStock <= selectedProduct.alertLevel ? "text-red-600" : "text-green-600"}`}
                        >
                          {selectedProduct.currentStock.toLocaleString()} {selectedProduct.unit}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "الكمية المستلمة" : "Quantity Received"}
                        </Label>
                        <p className="text-sm">
                          {selectedProduct.quantityReceived.toLocaleString()} {selectedProduct.unit}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "الكمية المباعة" : "Quantity Sold"}
                        </Label>
                        <p className="text-sm">
                          {selectedProduct.quantitySold.toLocaleString()} {selectedProduct.unit}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "الكمية التالفة" : "Quantity Damaged"}
                        </Label>
                        <p className="text-sm text-red-600">
                          {selectedProduct.quantityDamaged.toLocaleString()} {selectedProduct.unit}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "مستوى التنبيه" : "Alert Level"}
                        </Label>
                        <p className="text-sm text-orange-600">
                          {selectedProduct.alertLevel.toLocaleString()} {selectedProduct.unit}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "موقع التخزين" : "Storage Location"}
                        </Label>
                        <p className="text-sm">{selectedProduct.storageLocation}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-lg mb-3">
                      {language === "ar" ? "معلومات التسعير" : "Pricing Information"}
                    </h4>
                    <div className="space-y-2">
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "سعر التكلفة" : "Cost Price"}
                        </Label>
                        <p className="text-sm">{formatCurrency(selectedProduct.costPrice, selectedProduct.currency)}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "سعر البيع" : "Selling Price"}
                        </Label>
                        <p className="text-sm font-bold">
                          {formatCurrency(selectedProduct.sellingPrice, selectedProduct.currency)}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "هامش الربح" : "Profit Margin"}
                        </Label>
                        <p
                          className={`text-sm font-bold ${selectedProduct.profitMargin > 20 ? "text-green-600" : selectedProduct.profitMargin > 10 ? "text-yellow-600" : "text-red-600"}`}
                        >
                          {selectedProduct.profitMargin.toFixed(2)}%
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "العملة" : "Currency"}
                        </Label>
                        <Badge variant="outline">{selectedProduct.currency}</Badge>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-lg mb-3">
                      {language === "ar" ? "معلومات إضافية" : "Additional Information"}
                    </h4>
                    <div className="space-y-2">
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "تاريخ الحصاد" : "Harvest Date"}
                        </Label>
                        <p className="text-sm">
                          {selectedProduct.harvestDate
                            ? new Date(selectedProduct.harvestDate).toLocaleDateString(
                                language === "ar" ? "ar-SA" : "en-US",
                              )
                            : "-"}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "تاريخ انتهاء الصلاحية" : "Expiry Date"}
                        </Label>
                        <p className="text-sm">
                          {selectedProduct.expiryDate
                            ? new Date(selectedProduct.expiryDate).toLocaleDateString(
                                language === "ar" ? "ar-SA" : "en-US",
                              )
                            : "-"}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "المورد" : "Supplier"}
                        </Label>
                        <p className="text-sm">{selectedProduct.supplierName}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {selectedProduct.notes && (
                  <div>
                    <Label className="text-sm font-medium text-slate-600">
                      {language === "ar" ? "ملاحظات" : "Notes"}
                    </Label>
                    <p className="text-sm mt-1">{selectedProduct.notes}</p>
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
