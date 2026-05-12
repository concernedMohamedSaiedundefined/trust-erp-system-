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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ShoppingCart,
  Plus,
  Search,
  Filter,
  Truck,
  MapPin,
  Calendar,
  DollarSign,
  Package,
  ArrowLeft,
  AlertCircle,
  CheckCircle,
  Clock,
} from "lucide-react"
import Link from "next/link"

interface Shipment {
  id: string
  shipmentNumber: string
  destination: string
  customer: string
  product: string
  quantity: number
  shippingCompany: string
  shipmentDate: string
  transportMethod: string
  shippingCost: number
  profit: number
  taxes: number
  customsFees: number
  miscExpenses: number
  totalCost: number
  status: "pending" | "in_transit" | "delivered" | "cancelled"
  trackingNumber: string
  estimatedDelivery: string
  actualDelivery?: string
}

const sampleShipments: Shipment[] = [
  {
    id: "1",
    shipmentNumber: "SHP-2024-001",
    destination: "دبي، الإمارات",
    customer: "شركة الخليج للتجارة",
    product: "تمر المجهول",
    quantity: 500,
    shippingCompany: "شركة النقل السريع",
    shipmentDate: "2024-01-25",
    transportMethod: "بري",
    shippingCost: 5000,
    profit: 15000,
    taxes: 2250,
    customsFees: 1500,
    miscExpenses: 800,
    totalCost: 9550,
    status: "in_transit",
    trackingNumber: "TRK-001-2024",
    estimatedDelivery: "2024-01-28",
  },
  {
    id: "2",
    shipmentNumber: "SHP-2024-002",
    destination: "الكويت، الكويت",
    customer: "شركة النور للاستيراد",
    product: "برتقال أبو صرة",
    quantity: 1000,
    shippingCompany: "الخطوط البحرية",
    shipmentDate: "2024-01-26",
    transportMethod: "بحري",
    shippingCost: 3500,
    profit: 8000,
    taxes: 1200,
    customsFees: 800,
    miscExpenses: 500,
    totalCost: 6000,
    status: "delivered",
    trackingNumber: "TRK-002-2024",
    estimatedDelivery: "2024-01-30",
    actualDelivery: "2024-01-29",
  },
]

export default function ShippingPage() {
  const [shipments, setShipments] = useState<Shipment[]>(sampleShipments)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newShipment, setNewShipment] = useState({
    destination: "",
    customer: "",
    product: "",
    quantity: 0,
    shippingCompany: "",
    shipmentDate: "",
    transportMethod: "",
    shippingCost: 0,
    profit: 0,
    taxes: 0,
    customsFees: 0,
    miscExpenses: 0,
    estimatedDelivery: "",
  })

  const filteredShipments = shipments.filter(
    (shipment) =>
      shipment.shipmentNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shipment.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shipment.destination.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddShipment = () => {
    const totalCost = newShipment.shippingCost + newShipment.taxes + newShipment.customsFees + newShipment.miscExpenses

    const shipment: Shipment = {
      id: Date.now().toString(),
      shipmentNumber: `SHP-2024-${String(shipments.length + 1).padStart(3, "0")}`,
      ...newShipment,
      totalCost,
      status: "pending",
      trackingNumber: `TRK-${String(shipments.length + 1).padStart(3, "0")}-2024`,
    }
    setShipments([...shipments, shipment])
    setNewShipment({
      destination: "",
      customer: "",
      product: "",
      quantity: 0,
      shippingCompany: "",
      shipmentDate: "",
      transportMethod: "",
      shippingCost: 0,
      profit: 0,
      taxes: 0,
      customsFees: 0,
      miscExpenses: 0,
      estimatedDelivery: "",
    })
    setIsAddDialogOpen(false)
  }

  const totalShipments = shipments.length
  const inTransitShipments = shipments.filter((s) => s.status === "in_transit").length
  const deliveredShipments = shipments.filter((s) => s.status === "delivered").length
  const totalRevenue = shipments.reduce((sum, s) => sum + s.profit, 0)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-800">
            <Clock className="h-3 w-3 mr-1" />
            معلقة
          </Badge>
        )
      case "in_transit":
        return (
          <Badge className="bg-blue-100 text-blue-800">
            <Truck className="h-3 w-3 mr-1" />
            في الطريق
          </Badge>
        )
      case "delivered":
        return (
          <Badge className="bg-green-100 text-green-800">
            <CheckCircle className="h-3 w-3 mr-1" />
            تم التسليم
          </Badge>
        )
      case "cancelled":
        return (
          <Badge className="bg-red-100 text-red-800">
            <AlertCircle className="h-3 w-3 mr-1" />
            ملغية
          </Badge>
        )
      default:
        return <Badge variant="secondary">{status}</Badge>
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
                <ShoppingCart className="h-8 w-8 text-purple-600" />
                إدارة الشحنات والتصدير
              </h1>
              <p className="text-slate-600 mt-1">إدارة شاملة للشحنات والتصدير الدولي</p>
            </div>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Plus className="h-4 w-4 mr-2" />
                إضافة شحنة جديدة
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>إضافة شحنة جديدة</DialogTitle>
                <DialogDescription>أدخل تفاصيل الشحنة الجديدة</DialogDescription>
              </DialogHeader>
              <Tabs defaultValue="basic" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="basic">البيانات الأساسية</TabsTrigger>
                  <TabsTrigger value="financial">البيانات المالية</TabsTrigger>
                  <TabsTrigger value="logistics">اللوجستيات</TabsTrigger>
                </TabsList>
                <TabsContent value="basic" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="destination">الوجهة</Label>
                      <Input
                        id="destination"
                        value={newShipment.destination}
                        onChange={(e) => setNewShipment({ ...newShipment, destination: e.target.value })}
                        placeholder="المدينة، الدولة"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="customer">العميل</Label>
                      <Select onValueChange={(value) => setNewShipment({ ...newShipment, customer: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="اختر العميل" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="شركة الخليج للتجارة">شركة الخليج للتجارة</SelectItem>
                          <SelectItem value="شركة النور للاستيراد">شركة النور للاستيراد</SelectItem>
                          <SelectItem value="أحمد محمد الأحمد">أحمد محمد الأحمد</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="product">المنتج</Label>
                      <Select onValueChange={(value) => setNewShipment({ ...newShipment, product: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="اختر المنتج" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="تمر المجهول">تمر المجهول</SelectItem>
                          <SelectItem value="برتقال أبو صرة">برتقال أبو صرة</SelectItem>
                          <SelectItem value="لوز كاليفورنيا">لوز كاليفورنيا</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="quantity">الكمية</Label>
                      <Input
                        id="quantity"
                        type="number"
                        value={newShipment.quantity}
                        onChange={(e) => setNewShipment({ ...newShipment, quantity: Number(e.target.value) })}
                        placeholder="0"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="shipmentDate">تاريخ الشحن</Label>
                      <Input
                        id="shipmentDate"
                        type="date"
                        value={newShipment.shipmentDate}
                        onChange={(e) => setNewShipment({ ...newShipment, shipmentDate: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="estimatedDelivery">تاريخ التسليم المتوقع</Label>
                      <Input
                        id="estimatedDelivery"
                        type="date"
                        value={newShipment.estimatedDelivery}
                        onChange={(e) => setNewShipment({ ...newShipment, estimatedDelivery: e.target.value })}
                      />
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="financial" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="shippingCost">تكلفة الشحن (ر.س)</Label>
                      <Input
                        id="shippingCost"
                        type="number"
                        step="0.01"
                        value={newShipment.shippingCost}
                        onChange={(e) => setNewShipment({ ...newShipment, shippingCost: Number(e.target.value) })}
                        placeholder="0.00"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="profit">الربح المتوقع (ر.س)</Label>
                      <Input
                        id="profit"
                        type="number"
                        step="0.01"
                        value={newShipment.profit}
                        onChange={(e) => setNewShipment({ ...newShipment, profit: Number(e.target.value) })}
                        placeholder="0.00"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="taxes">الضرائب (ر.س)</Label>
                      <Input
                        id="taxes"
                        type="number"
                        step="0.01"
                        value={newShipment.taxes}
                        onChange={(e) => setNewShipment({ ...newShipment, taxes: Number(e.target.value) })}
                        placeholder="0.00"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="customsFees">الرسوم الجمركية (ر.س)</Label>
                      <Input
                        id="customsFees"
                        type="number"
                        step="0.01"
                        value={newShipment.customsFees}
                        onChange={(e) => setNewShipment({ ...newShipment, customsFees: Number(e.target.value) })}
                        placeholder="0.00"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="miscExpenses">مصاريف متفرقة (ر.س)</Label>
                      <Input
                        id="miscExpenses"
                        type="number"
                        step="0.01"
                        value={newShipment.miscExpenses}
                        onChange={(e) => setNewShipment({ ...newShipment, miscExpenses: Number(e.target.value) })}
                        placeholder="0.00"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>إجمالي التكلفة</Label>
                      <div className="p-3 bg-slate-100 rounded-md font-bold text-lg">
                        {(
                          newShipment.shippingCost +
                          newShipment.taxes +
                          newShipment.customsFees +
                          newShipment.miscExpenses
                        ).toLocaleString()}{" "}
                        ر.س
                      </div>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="logistics" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="shippingCompany">شركة الشحن</Label>
                      <Select onValueChange={(value) => setNewShipment({ ...newShipment, shippingCompany: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="اختر شركة الشحن" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="شركة النقل السريع">شركة النقل السريع</SelectItem>
                          <SelectItem value="الخطوط البحرية">الخطوط البحرية</SelectItem>
                          <SelectItem value="الطيران الشحن">الطيران الشحن</SelectItem>
                          <SelectItem value="النقل البري المتقدم">النقل البري المتقدم</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="transportMethod">وسيلة النقل</Label>
                      <Select onValueChange={(value) => setNewShipment({ ...newShipment, transportMethod: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="اختر وسيلة النقل" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="بري">بري</SelectItem>
                          <SelectItem value="بحري">بحري</SelectItem>
                          <SelectItem value="جوي">جوي</SelectItem>
                          <SelectItem value="مختلط">مختلط</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
              <div className="flex justify-end gap-2 mt-6">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  إلغاء
                </Button>
                <Button onClick={handleAddShipment} className="bg-purple-600 hover:bg-purple-700">
                  إضافة الشحنة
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
                  <p className="text-sm font-medium text-slate-600">إجمالي الشحنات</p>
                  <p className="text-2xl font-bold text-slate-900">{totalShipments}</p>
                </div>
                <Package className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">في الطريق</p>
                  <p className="text-2xl font-bold text-blue-600">{inTransitShipments}</p>
                </div>
                <Truck className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">تم التسليم</p>
                  <p className="text-2xl font-bold text-green-600">{deliveredShipments}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">إجمالي الأرباح</p>
                  <p className="text-2xl font-bold text-purple-600">{totalRevenue.toLocaleString()} ر.س</p>
                </div>
                <DollarSign className="h-8 w-8 text-purple-600" />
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
                  placeholder="البحث في الشحنات (رقم الشحنة، العميل، الوجهة)"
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

        {/* Shipments Table */}
        <Card>
          <CardHeader>
            <CardTitle>قائمة الشحنات</CardTitle>
            <CardDescription>عرض جميع الشحنات مع تفاصيل التكاليف والحالة</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>رقم الشحنة</TableHead>
                  <TableHead>الوجهة</TableHead>
                  <TableHead>العميل</TableHead>
                  <TableHead>المنتج</TableHead>
                  <TableHead>الكمية</TableHead>
                  <TableHead>شركة الشحن</TableHead>
                  <TableHead>وسيلة النقل</TableHead>
                  <TableHead>تكلفة الشحن</TableHead>
                  <TableHead>الأرباح</TableHead>
                  <TableHead>إجمالي التكلفة</TableHead>
                  <TableHead>تاريخ الشحن</TableHead>
                  <TableHead>التسليم المتوقع</TableHead>
                  <TableHead>الحالة</TableHead>
                  <TableHead>الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredShipments.map((shipment) => (
                  <TableRow key={shipment.id}>
                    <TableCell className="font-medium">{shipment.shipmentNumber}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {shipment.destination}
                      </div>
                    </TableCell>
                    <TableCell>{shipment.customer}</TableCell>
                    <TableCell>{shipment.product}</TableCell>
                    <TableCell>{shipment.quantity.toLocaleString()}</TableCell>
                    <TableCell>{shipment.shippingCompany}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{shipment.transportMethod}</Badge>
                    </TableCell>
                    <TableCell>{shipment.shippingCost.toLocaleString()} ر.س</TableCell>
                    <TableCell className="text-green-600 font-medium">{shipment.profit.toLocaleString()} ر.س</TableCell>
                    <TableCell className="font-bold">{shipment.totalCost.toLocaleString()} ر.س</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(shipment.shipmentDate).toLocaleDateString("ar-SA")}
                      </div>
                    </TableCell>
                    <TableCell>{new Date(shipment.estimatedDelivery).toLocaleDateString("ar-SA")}</TableCell>
                    <TableCell>{getStatusBadge(shipment.status)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Link href={`/shipping/${shipment.id}`}>
                          <Button size="sm" variant="outline">
                            تتبع
                          </Button>
                        </Link>
                        <Link href={`/shipping/${shipment.id}/edit`}>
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
      </div>
    </div>
  )
}
