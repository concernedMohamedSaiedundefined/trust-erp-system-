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
import {
  ShoppingBag,
  Plus,
  Search,
  Filter,
  FileText,
  Calendar,
  CheckCircle,
  Clock,
  AlertTriangle,
  DollarSign,
  ArrowLeft,
} from "lucide-react"
import Link from "next/link"

interface PurchaseOrder {
  id: string
  orderNumber: string
  supplier: string
  orderDate: string
  expectedDelivery: string
  actualDelivery?: string
  status: "pending" | "approved" | "ordered" | "received" | "cancelled"
  priority: "low" | "medium" | "high" | "urgent"
  totalAmount: number
  items: PurchaseItem[]
  notes: string
  approvedBy?: string
}

interface PurchaseItem {
  id: string
  productName: string
  quantity: number
  unitPrice: number
  totalPrice: number
  specifications: string
}

interface Vendor {
  id: string
  vendorName: string
  contactPerson: string
  email: string
  phone: string
  address: string
  category: string
  rating: number
  totalOrders: number
  totalValue: number
  status: "active" | "inactive" | "blacklisted"
  paymentTerms: string
  notes: string
}

const sampleOrders: PurchaseOrder[] = [
  {
    id: "1",
    orderNumber: "PO-2024-001",
    supplier: "شركة النخيل للتمور",
    orderDate: "2024-01-20",
    expectedDelivery: "2024-01-30",
    actualDelivery: "2024-01-28",
    status: "received",
    priority: "high",
    totalAmount: 175000,
    items: [
      {
        id: "1",
        productName: "تمر المجهول درجة أولى",
        quantity: 500,
        unitPrice: 350,
        totalPrice: 175000,
        specifications: "تمر مجهول طازج، درجة أولى، مغلف بعبوات 1 كيلو",
      },
    ],
    notes: "طلبية عاجلة للموسم",
    approvedBy: "أحمد محمد الإدريسي",
  },
  {
    id: "2",
    orderNumber: "PO-2024-002",
    supplier: "مزارع الحمضيات المتقدمة",
    orderDate: "2024-01-22",
    expectedDelivery: "2024-02-05",
    status: "ordered",
    priority: "medium",
    totalAmount: 85000,
    items: [
      {
        id: "2",
        productName: "برتقال أبو صرة",
        quantity: 1000,
        unitPrice: 85,
        totalPrice: 85000,
        specifications: "برتقال طازج، حجم متوسط، مصنف حسب الجودة",
      },
    ],
    notes: "طلبية شهرية منتظمة",
    approvedBy: "سارة علي الأحمد",
  },
]

const sampleVendors: Vendor[] = [
  {
    id: "1",
    vendorName: "شركة النخيل للتمور",
    contactPerson: "خالد أحمد النخيل",
    email: "khalid@nakheel-dates.com",
    phone: "+966501234567",
    address: "المدينة المنورة، المملكة العربية السعودية",
    category: "تمور ومنتجات النخيل",
    rating: 4.8,
    totalOrders: 45,
    totalValue: 2350000,
    status: "active",
    paymentTerms: "30 يوم",
    notes: "مورد موثوق للتمور عالية الجودة",
  },
  {
    id: "2",
    vendorName: "مزارع الحمضيات المتقدمة",
    contactPerson: "محمد سعد الغامدي",
    email: "mohammed@citrus-farms.com",
    phone: "+966502345678",
    address: "الطائف، المملكة العربية السعودية",
    category: "حمضيات وفواكه",
    rating: 4.5,
    totalOrders: 32,
    totalValue: 1850000,
    status: "active",
    paymentTerms: "15 يوم",
    notes: "متخصص في الحمضيات الطازجة",
  },
]

export default function ProcurementPage() {
  const [orders, setOrders] = useState<PurchaseOrder[]>(sampleOrders)
  const [vendors, setVendors] = useState<Vendor[]>(sampleVendors)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddOrderDialogOpen, setIsAddOrderDialogOpen] = useState(false)
  const [newOrder, setNewOrder] = useState({
    supplier: "",
    orderDate: "",
    expectedDelivery: "",
    priority: "medium" as const,
    notes: "",
  })

  const filteredOrders = orders.filter(
    (order) =>
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.supplier.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddOrder = () => {
    const order: PurchaseOrder = {
      id: Date.now().toString(),
      orderNumber: `PO-2024-${String(orders.length + 1).padStart(3, "0")}`,
      ...newOrder,
      status: "pending",
      totalAmount: 0,
      items: [],
    }
    setOrders([...orders, order])
    setNewOrder({
      supplier: "",
      orderDate: "",
      expectedDelivery: "",
      priority: "medium",
      notes: "",
    })
    setIsAddOrderDialogOpen(false)
  }

  const totalOrders = orders.length
  const pendingOrders = orders.filter((o) => o.status === "pending").length
  const totalValue = orders.reduce((sum, o) => sum + o.totalAmount, 0)
  const activeVendors = vendors.filter((v) => v.status === "active").length

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-800">
            <Clock className="h-3 w-3 mr-1" />
            معلق
          </Badge>
        )
      case "approved":
        return (
          <Badge className="bg-blue-100 text-blue-800">
            <CheckCircle className="h-3 w-3 mr-1" />
            معتمد
          </Badge>
        )
      case "ordered":
        return (
          <Badge className="bg-purple-100 text-purple-800">
            <FileText className="h-3 w-3 mr-1" />
            مطلوب
          </Badge>
        )
      case "received":
        return (
          <Badge className="bg-green-100 text-green-800">
            <CheckCircle className="h-3 w-3 mr-1" />
            مستلم
          </Badge>
        )
      case "cancelled":
        return (
          <Badge className="bg-red-100 text-red-800">
            <AlertTriangle className="h-3 w-3 mr-1" />
            ملغي
          </Badge>
        )
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "urgent":
        return <Badge className="bg-red-100 text-red-800">عاجل</Badge>
      case "high":
        return <Badge className="bg-orange-100 text-orange-800">عالي</Badge>
      case "medium":
        return <Badge className="bg-yellow-100 text-yellow-800">متوسط</Badge>
      case "low":
        return <Badge className="bg-green-100 text-green-800">منخفض</Badge>
      default:
        return <Badge variant="secondary">{priority}</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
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
                <ShoppingBag className="h-8 w-8 text-teal-600" />
                إدارة المشتريات
              </h1>
              <p className="text-slate-600 mt-1">إدارة أوامر الشراء والموردين</p>
            </div>
          </div>
          <Dialog open={isAddOrderDialogOpen} onOpenChange={setIsAddOrderDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-teal-600 hover:bg-teal-700">
                <Plus className="h-4 w-4 mr-2" />
                إضافة أمر شراء
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>إضافة أمر شراء جديد</DialogTitle>
                <DialogDescription>أدخل تفاصيل أمر الشراء</DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="supplier">المورد</Label>
                  <Select onValueChange={(value) => setNewOrder({ ...newOrder, supplier: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر المورد" />
                    </SelectTrigger>
                    <SelectContent>
                      {vendors.map((vendor) => (
                        <SelectItem key={vendor.id} value={vendor.vendorName}>
                          {vendor.vendorName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="priority">الأولوية</Label>
                  <Select onValueChange={(value: any) => setNewOrder({ ...newOrder, priority: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر الأولوية" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="urgent">عاجل</SelectItem>
                      <SelectItem value="high">عالي</SelectItem>
                      <SelectItem value="medium">متوسط</SelectItem>
                      <SelectItem value="low">منخفض</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="orderDate">تاريخ الطلب</Label>
                  <Input
                    id="orderDate"
                    type="date"
                    value={newOrder.orderDate}
                    onChange={(e) => setNewOrder({ ...newOrder, orderDate: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expectedDelivery">التسليم المتوقع</Label>
                  <Input
                    id="expectedDelivery"
                    type="date"
                    value={newOrder.expectedDelivery}
                    onChange={(e) => setNewOrder({ ...newOrder, expectedDelivery: e.target.value })}
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label htmlFor="notes">ملاحظات</Label>
                  <Textarea
                    id="notes"
                    value={newOrder.notes}
                    onChange={(e) => setNewOrder({ ...newOrder, notes: e.target.value })}
                    placeholder="ملاحظات إضافية"
                    rows={3}
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsAddOrderDialogOpen(false)}>
                  إلغاء
                </Button>
                <Button onClick={handleAddOrder} className="bg-teal-600 hover:bg-teal-700">
                  إضافة الأمر
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">إجمالي الطلبات</p>
                  <p className="text-2xl font-bold text-slate-900">{totalOrders}</p>
                </div>
                <FileText className="h-8 w-8 text-teal-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">طلبات معلقة</p>
                  <p className="text-2xl font-bold text-yellow-600">{pendingOrders}</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">إجمالي القيمة</p>
                  <p className="text-2xl font-bold text-green-600">{totalValue.toLocaleString()} ر.س</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">موردين نشطين</p>
                  <p className="text-2xl font-bold text-blue-600">{activeVendors}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="orders" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="orders">أوامر الشراء</TabsTrigger>
            <TabsTrigger value="vendors">الموردين</TabsTrigger>
          </TabsList>

          <TabsContent value="orders" className="space-y-6">
            {/* Search and Filter */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                    <Input
                      placeholder="البحث في أوامر الشراء (رقم الأمر، المورد)"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    تصفية
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Orders Table */}
            <Card>
              <CardHeader>
                <CardTitle>قائمة أوامر الشراء</CardTitle>
                <CardDescription>عرض جميع أوامر الشراء مع الحالة والتفاصيل</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>رقم الأمر</TableHead>
                      <TableHead>المورد</TableHead>
                      <TableHead>تاريخ الطلب</TableHead>
                      <TableHead>التسليم المتوقع</TableHead>
                      <TableHead>التسليم الفعلي</TableHead>
                      <TableHead>الأولوية</TableHead>
                      <TableHead>إجمالي المبلغ</TableHead>
                      <TableHead>معتمد من</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredOrders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-medium">{order.orderNumber}</TableCell>
                        <TableCell>{order.supplier}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(order.orderDate).toLocaleDateString("ar-SA")}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(order.expectedDelivery).toLocaleDateString("ar-SA")}
                          </div>
                        </TableCell>
                        <TableCell>
                          {order.actualDelivery ? (
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {new Date(order.actualDelivery).toLocaleDateString("ar-SA")}
                            </div>
                          ) : (
                            <span className="text-slate-400">-</span>
                          )}
                        </TableCell>
                        <TableCell>{getPriorityBadge(order.priority)}</TableCell>
                        <TableCell className="font-bold">{order.totalAmount.toLocaleString()} ر.س</TableCell>
                        <TableCell>{order.approvedBy || "-"}</TableCell>
                        <TableCell>{getStatusBadge(order.status)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Link href={`/procurement/orders/${order.id}`}>
                              <Button size="sm" variant="outline">
                                عرض
                              </Button>
                            </Link>
                            <Link href={`/procurement/orders/${order.id}/edit`}>
                              <Button size="sm" variant="outline">
                                تعديل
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
          </TabsContent>

          <TabsContent value="vendors" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>قائمة الموردين</CardTitle>
                <CardDescription>إدارة الموردين وتقييم الأداء</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>اسم المورد</TableHead>
                      <TableHead>جهة الاتصال</TableHead>
                      <TableHead>الفئة</TableHead>
                      <TableHead>التقييم</TableHead>
                      <TableHead>إجمالي الطلبات</TableHead>
                      <TableHead>إجمالي القيمة</TableHead>
                      <TableHead>شروط الدفع</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {vendors.map((vendor) => (
                      <TableRow key={vendor.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{vendor.vendorName}</p>
                            <p className="text-sm text-slate-500">{vendor.address}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{vendor.contactPerson}</p>
                            <p className="text-sm text-slate-500">{vendor.email}</p>
                            <p className="text-sm text-slate-500">{vendor.phone}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{vendor.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <span className="font-bold">{vendor.rating}</span>
                            <span className="text-yellow-500">★</span>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{vendor.totalOrders}</TableCell>
                        <TableCell className="font-bold text-green-600">
                          {vendor.totalValue.toLocaleString()} ر.س
                        </TableCell>
                        <TableCell>{vendor.paymentTerms}</TableCell>
                        <TableCell>
                          <Badge variant={vendor.status === "active" ? "default" : "secondary"}>
                            {vendor.status === "active" ? "نشط" : "غير نشط"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button size="sm" variant="outline">
                              عرض
                            </Button>
                            <Button size="sm" variant="outline">
                              تقييم
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
