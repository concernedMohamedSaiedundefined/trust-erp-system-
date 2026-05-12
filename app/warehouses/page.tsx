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
  Warehouse,
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  ArrowLeft,
  Globe,
  MapPin,
  Users,
  Package,
  TrendingUp,
  Thermometer,
} from "lucide-react"
import Link from "next/link"

interface WarehouseData {
  id: string
  name: string
  nameEn: string
  location: string
  address: string
  capacity: number
  currentStock: number
  utilizationRate: number
  managerId: string
  managerName: string
  managerPhone: string
  managerEmail: string
  temperature: number
  humidity: number
  securityLevel: "basic" | "medium" | "high"
  storageTypes: string[]
  facilities: string[]
  status: "active" | "inactive" | "maintenance"
  operatingHours: string
  notes: string
  createdBy: string
  createdAt: string
  updatedAt: string
}

interface WarehouseInventory {
  id: string
  warehouseId: string
  warehouseName: string
  productId: string
  productName: string
  quantity: number
  unit: string
  packagingType: string
  storageCondition: string
  value: number
  currency: string
  damagedQuantity: number
  lostQuantity: number
  location: string
  lastUpdated: string
}

const sampleWarehouses: WarehouseData[] = [
  {
    id: "1",
    name: "المخزن الرئيسي - الرياض",
    nameEn: "Main Warehouse - Riyadh",
    location: "الرياض",
    address: "المنطقة الصناعية الثانية، شارع الملك فهد",
    capacity: 10000,
    currentStock: 7500,
    utilizationRate: 75,
    managerId: "1",
    managerName: "أحمد محمد السعيد",
    managerPhone: "+966501234567",
    managerEmail: "ahmed.saeed@trust.com",
    temperature: 18,
    humidity: 45,
    securityLevel: "high",
    storageTypes: ["تبريد", "تجميد", "عادي", "جاف"],
    facilities: ["رافعة شوكية", "نظام إنذار", "كاميرات مراقبة", "مولد كهرباء"],
    status: "active",
    operatingHours: "24/7",
    notes: "المخزن الرئيسي للشركة مع جميع التجهيزات",
    createdBy: "admin",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-25T10:30:00Z",
  },
  {
    id: "2",
    name: "مخزن الفرع - جدة",
    nameEn: "Branch Warehouse - Jeddah",
    location: "جدة",
    address: "منطقة الحمراء، طريق الملك عبدالعزيز",
    capacity: 5000,
    currentStock: 3200,
    utilizationRate: 64,
    managerId: "2",
    managerName: "فاطمة علي الأحمد",
    managerPhone: "+966502345678",
    managerEmail: "fatima.ahmed@trust.com",
    temperature: 20,
    humidity: 50,
    securityLevel: "medium",
    storageTypes: ["عادي", "جاف", "تبريد"],
    facilities: ["رافعة شوكية", "نظام إنذار", "كاميرات مراقبة"],
    status: "active",
    operatingHours: "6:00 - 22:00",
    notes: "مخزن فرع جدة للتوزيع المحلي",
    createdBy: "manager",
    createdAt: "2024-01-05T00:00:00Z",
    updatedAt: "2024-01-20T14:15:00Z",
  },
  {
    id: "3",
    name: "مخزن التصدير - الدمام",
    nameEn: "Export Warehouse - Dammam",
    location: "الدمام",
    address: "ميناء الملك عبدالعزيز، المنطقة الحرة",
    capacity: 8000,
    currentStock: 6800,
    utilizationRate: 85,
    managerId: "3",
    managerName: "محمد خالد العتيبي",
    managerPhone: "+966503456789",
    managerEmail: "mohammed.otaibi@trust.com",
    temperature: 16,
    humidity: 40,
    securityLevel: "high",
    storageTypes: ["تبريد", "تجميد", "عادي", "جاف", "خاص"],
    facilities: ["رافعة شوكية", "نظام إنذار", "كاميرات مراقبة", "مولد كهرباء", "نظام تتبع GPS"],
    status: "active",
    operatingHours: "24/7",
    notes: "مخزن متخصص للتصدير مع جميع المعايير الدولية",
    createdBy: "admin",
    createdAt: "2024-01-10T00:00:00Z",
    updatedAt: "2024-01-22T09:45:00Z",
  },
]

const sampleInventory: WarehouseInventory[] = [
  {
    id: "1",
    warehouseId: "1",
    warehouseName: "المخزن الرئيسي - الرياض",
    productId: "1",
    productName: "تمر المجهول درجة أولى",
    quantity: 2500,
    unit: "كيلو",
    packagingType: "صناديق كرتون",
    storageCondition: "جاف ومبرد",
    value: 87500,
    currency: "SAR",
    damagedQuantity: 25,
    lostQuantity: 5,
    location: "رف A1-A5",
    lastUpdated: "2024-01-25T10:30:00Z",
  },
  {
    id: "2",
    warehouseId: "1",
    warehouseName: "المخزن الرئيسي - الرياض",
    productId: "2",
    productName: "برتقال أبو صرة",
    quantity: 1800,
    unit: "كيلو",
    packagingType: "صناديق بلاستيك",
    storageCondition: "مبرد 4-6 درجة",
    value: 14400,
    currency: "SAR",
    damagedQuantity: 50,
    lostQuantity: 10,
    location: "رف B1-B3",
    lastUpdated: "2024-01-24T16:20:00Z",
  },
  {
    id: "3",
    warehouseId: "2",
    warehouseName: "مخزن الفرع - جدة",
    productId: "3",
    productName: "لوز كاليفورنيا",
    quantity: 800,
    unit: "كيلو",
    packagingType: "أكياس مفرغة الهواء",
    storageCondition: "جاف ومظلم",
    value: 60000,
    currency: "USD",
    damagedQuantity: 10,
    lostQuantity: 2,
    location: "رف C1-C2",
    lastUpdated: "2024-01-23T14:15:00Z",
  },
]

export default function WarehousesPage() {
  const [warehouses, setWarehouses] = useState<WarehouseData[]>(sampleWarehouses)
  const [inventory, setInventory] = useState<WarehouseInventory[]>(sampleInventory)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [filterLocation, setFilterLocation] = useState<string>("all")
  const [selectedWarehouse, setSelectedWarehouse] = useState<WarehouseData | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  const { user, hasPermission } = useAuth()
  const { language, toggleLanguage } = useLanguage()
  const { updateData } = useData()

  const [newWarehouse, setNewWarehouse] = useState({
    name: "",
    nameEn: "",
    location: "",
    address: "",
    capacity: 0,
    managerName: "",
    managerPhone: "",
    managerEmail: "",
    securityLevel: "medium" as const,
    operatingHours: "",
    notes: "",
  })

  const filteredWarehouses = warehouses.filter((warehouse) => {
    const matchesSearch =
      warehouse.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      warehouse.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      warehouse.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      warehouse.managerName.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = filterStatus === "all" || warehouse.status === filterStatus
    const matchesLocation = filterLocation === "all" || warehouse.location === filterLocation

    return matchesSearch && matchesStatus && matchesLocation
  })

  const handleAddWarehouse = () => {
    if (!newWarehouse.name || !newWarehouse.location || !newWarehouse.address) {
      alert(language === "ar" ? "يرجى ملء جميع الحقول المطلوبة" : "Please fill all required fields")
      return
    }

    const warehouse: WarehouseData = {
      id: Date.now().toString(),
      ...newWarehouse,
      managerId: Date.now().toString(),
      currentStock: 0,
      utilizationRate: 0,
      temperature: 20,
      humidity: 50,
      storageTypes: ["عادي"],
      facilities: ["رافعة شوكية"],
      status: "active",
      createdBy: user?.username || "unknown",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    const updatedWarehouses = [...warehouses, warehouse]
    setWarehouses(updatedWarehouses)
    updateData("warehouses", updatedWarehouses)

    setNewWarehouse({
      name: "",
      nameEn: "",
      location: "",
      address: "",
      capacity: 0,
      managerName: "",
      managerPhone: "",
      managerEmail: "",
      securityLevel: "medium",
      operatingHours: "",
      notes: "",
    })
    setIsAddDialogOpen(false)
  }

  const handleDeleteWarehouse = (warehouseId: string) => {
    if (!hasPermission("delete")) {
      alert(language === "ar" ? "ليس لديك صلاحية للحذف" : "You don't have permission to delete")
      return
    }

    if (
      confirm(language === "ar" ? "هل أنت متأكد من حذف هذا المخزن؟" : "Are you sure you want to delete this warehouse?")
    ) {
      const updatedWarehouses = warehouses.filter((w) => w.id !== warehouseId)
      setWarehouses(updatedWarehouses)
      updateData("warehouses", updatedWarehouses)
    }
  }

  const totalWarehouses = warehouses.length
  const activeWarehouses = warehouses.filter((w) => w.status === "active").length
  const totalCapacity = warehouses.reduce((sum, w) => sum + w.capacity, 0)
  const totalCurrentStock = warehouses.reduce((sum, w) => sum + w.currentStock, 0)
  const averageUtilization =
    warehouses.length > 0 ? warehouses.reduce((sum, w) => sum + w.utilizationRate, 0) / warehouses.length : 0

  const getStatusBadge = (status: string) => {
    const statuses = {
      active: { label: language === "ar" ? "نشط" : "Active", color: "bg-green-100 text-green-800" },
      inactive: { label: language === "ar" ? "غير نشط" : "Inactive", color: "bg-gray-100 text-gray-800" },
      maintenance: { label: language === "ar" ? "صيانة" : "Maintenance", color: "bg-yellow-100 text-yellow-800" },
    }
    const statusInfo = statuses[status as keyof typeof statuses] || {
      label: status,
      color: "bg-gray-100 text-gray-800",
    }
    return <Badge className={statusInfo.color}>{statusInfo.label}</Badge>
  }

  const getSecurityLevelBadge = (level: string) => {
    const levels = {
      basic: { label: language === "ar" ? "أساسي" : "Basic", color: "bg-blue-100 text-blue-800" },
      medium: { label: language === "ar" ? "متوسط" : "Medium", color: "bg-yellow-100 text-yellow-800" },
      high: { label: language === "ar" ? "عالي" : "High", color: "bg-red-100 text-red-800" },
    }
    const levelInfo = levels[level as keyof typeof levels] || {
      label: level,
      color: "bg-gray-100 text-gray-800",
    }
    return <Badge className={levelInfo.color}>{levelInfo.label}</Badge>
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
                <Warehouse className="h-8 w-8 text-indigo-600" />
                {language === "ar" ? "إدارة المخازن" : "Warehouse Management"}
              </h1>
              <p className="text-slate-600 mt-1">
                {language === "ar"
                  ? "إدارة شاملة للمخازن والمخزون"
                  : "Comprehensive warehouse and inventory management"}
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
              data={filteredWarehouses}
              filename="warehouses_list"
              title={language === "ar" ? "قائمة المخازن" : "Warehouses List"}
            />
            {hasPermission("write") && (
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-indigo-600 hover:bg-indigo-700">
                    <Plus className="h-4 w-4 mr-2" />
                    {language === "ar" ? "إضافة مخزن جديد" : "Add New Warehouse"}
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{language === "ar" ? "إضافة مخزن جديد" : "Add New Warehouse"}</DialogTitle>
                    <DialogDescription>
                      {language === "ar" ? "أدخل تفاصيل المخزن الجديد" : "Enter new warehouse details"}
                    </DialogDescription>
                  </DialogHeader>

                  <Tabs defaultValue="basic" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="basic">{language === "ar" ? "البيانات الأساسية" : "Basic Info"}</TabsTrigger>
                      <TabsTrigger value="manager">
                        {language === "ar" ? "مدير المخزن" : "Warehouse Manager"}
                      </TabsTrigger>
                      <TabsTrigger value="settings">{language === "ar" ? "الإعدادات" : "Settings"}</TabsTrigger>
                    </TabsList>

                    <TabsContent value="basic" className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">
                            {language === "ar" ? "اسم المخزن (عربي) *" : "Warehouse Name (Arabic) *"}
                          </Label>
                          <Input
                            id="name"
                            value={newWarehouse.name}
                            onChange={(e) => setNewWarehouse({ ...newWarehouse, name: e.target.value })}
                            placeholder={language === "ar" ? "أدخل اسم المخزن" : "Enter warehouse name"}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="nameEn">
                            {language === "ar" ? "اسم المخزن (إنجليزي)" : "Warehouse Name (English)"}
                          </Label>
                          <Input
                            id="nameEn"
                            value={newWarehouse.nameEn}
                            onChange={(e) => setNewWarehouse({ ...newWarehouse, nameEn: e.target.value })}
                            placeholder="Enter warehouse name in English"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="location">{language === "ar" ? "المدينة *" : "City *"}</Label>
                          <Select onValueChange={(value) => setNewWarehouse({ ...newWarehouse, location: value })}>
                            <SelectTrigger>
                              <SelectValue placeholder={language === "ar" ? "اختر المدينة" : "Select city"} />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="الرياض">الرياض / Riyadh</SelectItem>
                              <SelectItem value="جدة">جدة / Jeddah</SelectItem>
                              <SelectItem value="الدمام">الدمام / Dammam</SelectItem>
                              <SelectItem value="مكة">مكة / Makkah</SelectItem>
                              <SelectItem value="المدينة">المدينة / Madinah</SelectItem>
                              <SelectItem value="الطائف">الطائف / Taif</SelectItem>
                              <SelectItem value="أبها">أبها / Abha</SelectItem>
                              <SelectItem value="تبوك">تبوك / Tabuk</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="capacity">
                            {language === "ar" ? "السعة (متر مكعب) *" : "Capacity (cubic meters) *"}
                          </Label>
                          <Input
                            id="capacity"
                            type="number"
                            value={newWarehouse.capacity}
                            onChange={(e) => setNewWarehouse({ ...newWarehouse, capacity: Number(e.target.value) })}
                            placeholder="0"
                            required
                          />
                        </div>
                        <div className="col-span-2 space-y-2">
                          <Label htmlFor="address">{language === "ar" ? "العنوان الكامل *" : "Full Address *"}</Label>
                          <Textarea
                            id="address"
                            value={newWarehouse.address}
                            onChange={(e) => setNewWarehouse({ ...newWarehouse, address: e.target.value })}
                            placeholder={language === "ar" ? "أدخل العنوان الكامل" : "Enter full address"}
                            rows={3}
                            required
                          />
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="manager" className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="managerName">
                            {language === "ar" ? "اسم مدير المخزن *" : "Warehouse Manager Name *"}
                          </Label>
                          <Input
                            id="managerName"
                            value={newWarehouse.managerName}
                            onChange={(e) => setNewWarehouse({ ...newWarehouse, managerName: e.target.value })}
                            placeholder={language === "ar" ? "أدخل اسم المدير" : "Enter manager name"}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="managerPhone">
                            {language === "ar" ? "هاتف المدير *" : "Manager Phone *"}
                          </Label>
                          <Input
                            id="managerPhone"
                            value={newWarehouse.managerPhone}
                            onChange={(e) => setNewWarehouse({ ...newWarehouse, managerPhone: e.target.value })}
                            placeholder="+966501234567"
                            required
                          />
                        </div>
                        <div className="col-span-2 space-y-2">
                          <Label htmlFor="managerEmail">
                            {language === "ar" ? "بريد المدير الإلكتروني" : "Manager Email"}
                          </Label>
                          <Input
                            id="managerEmail"
                            type="email"
                            value={newWarehouse.managerEmail}
                            onChange={(e) => setNewWarehouse({ ...newWarehouse, managerEmail: e.target.value })}
                            placeholder="manager@trust.com"
                          />
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="settings" className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="securityLevel">{language === "ar" ? "مستوى الأمان" : "Security Level"}</Label>
                          <Select
                            onValueChange={(value: any) => setNewWarehouse({ ...newWarehouse, securityLevel: value })}
                          >
                            <SelectTrigger>
                              <SelectValue
                                placeholder={language === "ar" ? "اختر مستوى الأمان" : "Select security level"}
                              />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="basic">{language === "ar" ? "أساسي" : "Basic"}</SelectItem>
                              <SelectItem value="medium">{language === "ar" ? "متوسط" : "Medium"}</SelectItem>
                              <SelectItem value="high">{language === "ar" ? "عالي" : "High"}</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="operatingHours">
                            {language === "ar" ? "ساعات العمل" : "Operating Hours"}
                          </Label>
                          <Input
                            id="operatingHours"
                            value={newWarehouse.operatingHours}
                            onChange={(e) => setNewWarehouse({ ...newWarehouse, operatingHours: e.target.value })}
                            placeholder={language === "ar" ? "8:00 - 17:00" : "8:00 AM - 5:00 PM"}
                          />
                        </div>
                        <div className="col-span-2 space-y-2">
                          <Label htmlFor="notes">{language === "ar" ? "ملاحظات" : "Notes"}</Label>
                          <Textarea
                            id="notes"
                            value={newWarehouse.notes}
                            onChange={(e) => setNewWarehouse({ ...newWarehouse, notes: e.target.value })}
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
                    <Button onClick={handleAddWarehouse} className="bg-indigo-600 hover:bg-indigo-700">
                      {language === "ar" ? "إضافة المخزن" : "Add Warehouse"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-indigo-100">
                    {language === "ar" ? "إجمالي المخازن" : "Total Warehouses"}
                  </p>
                  <p className="text-2xl font-bold">{totalWarehouses}</p>
                </div>
                <Warehouse className="h-8 w-8 text-indigo-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-100">
                    {language === "ar" ? "مخازن نشطة" : "Active Warehouses"}
                  </p>
                  <p className="text-2xl font-bold">{activeWarehouses}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-100">
                    {language === "ar" ? "إجمالي السعة" : "Total Capacity"}
                  </p>
                  <p className="text-2xl font-bold">{totalCapacity.toLocaleString()}</p>
                  <p className="text-xs text-blue-200">{language === "ar" ? "متر مكعب" : "cubic meters"}</p>
                </div>
                <Package className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-purple-100">
                    {language === "ar" ? "المخزون الحالي" : "Current Stock"}
                  </p>
                  <p className="text-2xl font-bold">{totalCurrentStock.toLocaleString()}</p>
                  <p className="text-xs text-purple-200">{language === "ar" ? "متر مكعب" : "cubic meters"}</p>
                </div>
                <Package className="h-8 w-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-orange-100">
                    {language === "ar" ? "متوسط الاستغلال" : "Avg. Utilization"}
                  </p>
                  <p className="text-2xl font-bold">{averageUtilization.toFixed(1)}%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-orange-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="warehouses" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="warehouses">{language === "ar" ? "المخازن" : "Warehouses"}</TabsTrigger>
            <TabsTrigger value="inventory">{language === "ar" ? "مخزون المخازن" : "Warehouse Inventory"}</TabsTrigger>
          </TabsList>

          <TabsContent value="warehouses" className="space-y-6">
            {/* Search and Filter */}
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row items-center gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                    <Input
                      placeholder={
                        language === "ar"
                          ? "البحث في المخازن (الاسم، الموقع، المدير)"
                          : "Search warehouses (name, location, manager)"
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
                      <SelectItem value="active">{language === "ar" ? "نشط" : "Active"}</SelectItem>
                      <SelectItem value="inactive">{language === "ar" ? "غير نشط" : "Inactive"}</SelectItem>
                      <SelectItem value="maintenance">{language === "ar" ? "صيانة" : "Maintenance"}</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={filterLocation} onValueChange={setFilterLocation}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{language === "ar" ? "جميع المدن" : "All Cities"}</SelectItem>
                      <SelectItem value="الرياض">الرياض</SelectItem>
                      <SelectItem value="جدة">جدة</SelectItem>
                      <SelectItem value="الدمام">الدمام</SelectItem>
                      <SelectItem value="مكة">مكة</SelectItem>
                      <SelectItem value="المدينة">المدينة</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    {language === "ar" ? "تصفية متقدمة" : "Advanced Filter"}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Warehouses Table */}
            <Card>
              <CardHeader>
                <CardTitle>{language === "ar" ? "قائمة المخازن" : "Warehouses List"}</CardTitle>
                <CardDescription>
                  {language === "ar"
                    ? "عرض جميع المخازن مع تفاصيل السعة والاستغلال"
                    : "View all warehouses with capacity and utilization details"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>{language === "ar" ? "المخزن" : "Warehouse"}</TableHead>
                        <TableHead>{language === "ar" ? "الموقع" : "Location"}</TableHead>
                        <TableHead>{language === "ar" ? "السعة" : "Capacity"}</TableHead>
                        <TableHead>{language === "ar" ? "المخزون الحالي" : "Current Stock"}</TableHead>
                        <TableHead>{language === "ar" ? "نسبة الاستغلال" : "Utilization"}</TableHead>
                        <TableHead>{language === "ar" ? "المدير" : "Manager"}</TableHead>
                        <TableHead>{language === "ar" ? "الظروف البيئية" : "Environmental"}</TableHead>
                        <TableHead>{language === "ar" ? "مستوى الأمان" : "Security Level"}</TableHead>
                        <TableHead>{language === "ar" ? "الحالة" : "Status"}</TableHead>
                        <TableHead>{language === "ar" ? "الإجراءات" : "Actions"}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredWarehouses.map((warehouse) => (
                        <TableRow key={warehouse.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{warehouse.name}</p>
                              <p className="text-sm text-slate-500">{warehouse.nameEn}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              <span>{warehouse.location}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="font-medium">{warehouse.capacity.toLocaleString()}</span>
                            <span className="text-sm text-slate-500 ml-1">{language === "ar" ? "م³" : "m³"}</span>
                          </TableCell>
                          <TableCell>
                            <span className="font-medium">{warehouse.currentStock.toLocaleString()}</span>
                            <span className="text-sm text-slate-500 ml-1">{language === "ar" ? "م³" : "m³"}</span>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-slate-200 rounded-full">
                                <div
                                  className={`h-2 rounded-full ${
                                    warehouse.utilizationRate > 80
                                      ? "bg-red-500"
                                      : warehouse.utilizationRate > 60
                                        ? "bg-yellow-500"
                                        : "bg-green-500"
                                  }`}
                                  style={{ width: `${warehouse.utilizationRate}%` }}
                                />
                              </div>
                              <span
                                className={`text-sm font-medium ${
                                  warehouse.utilizationRate > 80
                                    ? "text-red-600"
                                    : warehouse.utilizationRate > 60
                                      ? "text-yellow-600"
                                      : "text-green-600"
                                }`}
                              >
                                {warehouse.utilizationRate}%
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium text-sm">{warehouse.managerName}</p>
                              <p className="text-xs text-slate-500">{warehouse.managerPhone}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2 text-sm">
                              <Thermometer className="h-3 w-3" />
                              <span>{warehouse.temperature}°C</span>
                              <span className="text-slate-400">|</span>
                              <span>{warehouse.humidity}%</span>
                            </div>
                          </TableCell>
                          <TableCell>{getSecurityLevelBadge(warehouse.securityLevel)}</TableCell>
                          <TableCell>{getStatusBadge(warehouse.status)}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  setSelectedWarehouse(warehouse)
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
                                    setSelectedWarehouse(warehouse)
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
                                  onClick={() => handleDeleteWarehouse(warehouse.id)}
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

          <TabsContent value="inventory" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{language === "ar" ? "مخزون المخازن" : "Warehouse Inventory"}</CardTitle>
                <CardDescription>
                  {language === "ar"
                    ? "عرض تفاصيل المخزون في جميع المخازن"
                    : "View inventory details across all warehouses"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>{language === "ar" ? "المخزن" : "Warehouse"}</TableHead>
                        <TableHead>{language === "ar" ? "المنتج" : "Product"}</TableHead>
                        <TableHead>{language === "ar" ? "الكمية" : "Quantity"}</TableHead>
                        <TableHead>{language === "ar" ? "نوع التعبئة" : "Packaging"}</TableHead>
                        <TableHead>{language === "ar" ? "ظروف التخزين" : "Storage Conditions"}</TableHead>
                        <TableHead>{language === "ar" ? "القيمة" : "Value"}</TableHead>
                        <TableHead>{language === "ar" ? "التالف/المفقود" : "Damaged/Lost"}</TableHead>
                        <TableHead>{language === "ar" ? "الموقع" : "Location"}</TableHead>
                        <TableHead>{language === "ar" ? "آخر تحديث" : "Last Updated"}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {inventory.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell>
                            <p className="font-medium text-sm">{item.warehouseName}</p>
                          </TableCell>
                          <TableCell>
                            <p className="font-medium">{item.productName}</p>
                          </TableCell>
                          <TableCell>
                            <span className="font-bold text-green-600">
                              {item.quantity.toLocaleString()} {item.unit}
                            </span>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{item.packagingType}</Badge>
                          </TableCell>
                          <TableCell>
                            <span className="text-sm">{item.storageCondition}</span>
                          </TableCell>
                          <TableCell>
                            <span className="font-medium">{formatCurrency(item.value, item.currency)}</span>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              <div className="text-red-600">
                                {language === "ar" ? "تالف:" : "Damaged:"} {item.damagedQuantity} {item.unit}
                              </div>
                              <div className="text-orange-600">
                                {language === "ar" ? "مفقود:" : "Lost:"} {item.lostQuantity} {item.unit}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="text-sm font-mono">{item.location}</span>
                          </TableCell>
                          <TableCell>
                            <span className="text-sm">
                              {new Date(item.lastUpdated).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US")}
                            </span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* View Warehouse Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{language === "ar" ? "تفاصيل المخزن" : "Warehouse Details"}</DialogTitle>
            </DialogHeader>
            {selectedWarehouse && (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Warehouse className="h-8 w-8 text-indigo-600" />
                  <div>
                    <h3 className="font-semibold text-lg">{selectedWarehouse.name}</h3>
                    <p className="text-sm text-slate-500">{selectedWarehouse.nameEn}</p>
                  </div>
                  <div className="ml-auto">{getStatusBadge(selectedWarehouse.status)}</div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-lg mb-3">
                      {language === "ar" ? "معلومات أساسية" : "Basic Information"}
                    </h4>
                    <div className="space-y-2">
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "الموقع" : "Location"}
                        </Label>
                        <p className="text-sm flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {selectedWarehouse.location}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "العنوان" : "Address"}
                        </Label>
                        <p className="text-sm">{selectedWarehouse.address}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "السعة" : "Capacity"}
                        </Label>
                        <p className="text-sm font-bold">
                          {selectedWarehouse.capacity.toLocaleString()}{" "}
                          {language === "ar" ? "متر مكعب" : "cubic meters"}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "المخزون الحالي" : "Current Stock"}
                        </Label>
                        <p className="text-sm font-bold text-green-600">
                          {selectedWarehouse.currentStock.toLocaleString()}{" "}
                          {language === "ar" ? "متر مكعب" : "cubic meters"}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "نسبة الاستغلال" : "Utilization Rate"}
                        </Label>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="w-24 h-2 bg-slate-200 rounded-full">
                            <div
                              className={`h-2 rounded-full ${
                                selectedWarehouse.utilizationRate > 80
                                  ? "bg-red-500"
                                  : selectedWarehouse.utilizationRate > 60
                                    ? "bg-yellow-500"
                                    : "bg-green-500"
                              }`}
                              style={{ width: `${selectedWarehouse.utilizationRate}%` }}
                            />
                          </div>
                          <span className="text-sm font-bold">{selectedWarehouse.utilizationRate}%</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-lg mb-3">
                      {language === "ar" ? "معلومات المدير" : "Manager Information"}
                    </h4>
                    <div className="space-y-2">
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "الاسم" : "Name"}
                        </Label>
                        <p className="text-sm flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {selectedWarehouse.managerName}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "الهاتف" : "Phone"}
                        </Label>
                        <p className="text-sm">{selectedWarehouse.managerPhone}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "البريد الإلكتروني" : "Email"}
                        </Label>
                        <p className="text-sm">{selectedWarehouse.managerEmail}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "ساعات العمل" : "Operating Hours"}
                        </Label>
                        <p className="text-sm">{selectedWarehouse.operatingHours}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-lg mb-3">
                      {language === "ar" ? "الظروف البيئية" : "Environmental Conditions"}
                    </h4>
                    <div className="space-y-2">
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "درجة الحرارة" : "Temperature"}
                        </Label>
                        <p className="text-sm flex items-center gap-1">
                          <Thermometer className="h-3 w-3" />
                          {selectedWarehouse.temperature}°C
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "الرطوبة" : "Humidity"}
                        </Label>
                        <p className="text-sm">{selectedWarehouse.humidity}%</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "مستوى الأمان" : "Security Level"}
                        </Label>
                        <div className="mt-1">{getSecurityLevelBadge(selectedWarehouse.securityLevel)}</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-lg mb-3">
                      {language === "ar" ? "أنواع التخزين والمرافق" : "Storage Types & Facilities"}
                    </h4>
                    <div className="space-y-2">
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "أنواع التخزين" : "Storage Types"}
                        </Label>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {selectedWarehouse.storageTypes.map((type, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {type}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          {language === "ar" ? "المرافق" : "Facilities"}
                        </Label>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {selectedWarehouse.facilities.map((facility, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {facility}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {selectedWarehouse.notes && (
                  <div>
                    <Label className="text-sm font-medium text-slate-600">
                      {language === "ar" ? "ملاحظات" : "Notes"}
                    </Label>
                    <p className="text-sm mt-1">{selectedWarehouse.notes}</p>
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
