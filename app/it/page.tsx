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
import { Monitor, Plus, Search, Filter, HardDrive, AlertTriangle, CheckCircle, Clock, ArrowLeft } from "lucide-react"
import Link from "next/link"

interface ITAsset {
  id: string
  assetTag: string
  assetType: "computer" | "server" | "network" | "printer" | "mobile" | "software"
  name: string
  brand: string
  model: string
  serialNumber: string
  location: string
  assignedTo: string
  purchaseDate: string
  warrantyExpiry: string
  status: "active" | "maintenance" | "retired" | "lost"
  cost: number
  notes: string
}

interface SupportTicket {
  id: string
  ticketNumber: string
  title: string
  description: string
  priority: "low" | "medium" | "high" | "urgent"
  category: "hardware" | "software" | "network" | "security" | "other"
  status: "open" | "in_progress" | "resolved" | "closed"
  requestedBy: string
  assignedTo: string
  createdDate: string
  resolvedDate?: string
  notes: string
}

const sampleAssets: ITAsset[] = [
  {
    id: "1",
    assetTag: "IT-001",
    assetType: "computer",
    name: "كمبيوتر مكتبي - المحاسبة",
    brand: "Dell",
    model: "OptiPlex 7090",
    serialNumber: "DL123456789",
    location: "قسم المحاسبة",
    assignedTo: "محمد خالد العتيبي",
    purchaseDate: "2023-06-01",
    warrantyExpiry: "2026-06-01",
    status: "active",
    cost: 3500,
    notes: "جهاز محاسبة رئيسي",
  },
  {
    id: "2",
    assetTag: "IT-002",
    assetType: "server",
    name: "خادم قاعدة البيانات",
    brand: "HP",
    model: "ProLiant DL380",
    serialNumber: "HP987654321",
    location: "غرفة الخوادم",
    assignedTo: "قسم تقنية المعلومات",
    purchaseDate: "2023-01-15",
    warrantyExpiry: "2026-01-15",
    status: "active",
    cost: 25000,
    notes: "خادم قاعدة البيانات الرئيسي",
  },
]

const sampleTickets: SupportTicket[] = [
  {
    id: "1",
    ticketNumber: "TK-2024-001",
    title: "مشكلة في طابعة المبيعات",
    description: "الطابعة لا تطبع الفواتير بشكل صحيح",
    priority: "high",
    category: "hardware",
    status: "in_progress",
    requestedBy: "سارة علي الأحمد",
    assignedTo: "فريق الدعم التقني",
    createdDate: "2024-01-25",
    notes: "تم فحص الطابعة وتحديد المشكلة",
  },
  {
    id: "2",
    ticketNumber: "TK-2024-002",
    title: "بطء في الشبكة",
    description: "الإنترنت بطيء جداً في قسم المخازن",
    priority: "medium",
    category: "network",
    status: "open",
    requestedBy: "عبدالله سعد القحطاني",
    assignedTo: "مهندس الشبكات",
    createdDate: "2024-01-24",
    notes: "يحتاج فحص كابلات الشبكة",
  },
]

export default function ITPage() {
  const [assets, setAssets] = useState<ITAsset[]>(sampleAssets)
  const [tickets, setTickets] = useState<SupportTicket[]>(sampleTickets)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddAssetDialogOpen, setIsAddAssetDialogOpen] = useState(false)
  const [newAsset, setNewAsset] = useState({
    assetType: "computer" as const,
    name: "",
    brand: "",
    model: "",
    serialNumber: "",
    location: "",
    assignedTo: "",
    purchaseDate: "",
    warrantyExpiry: "",
    cost: 0,
    notes: "",
  })

  const filteredAssets = assets.filter(
    (asset) =>
      asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.assetTag.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.assignedTo.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddAsset = () => {
    const asset: ITAsset = {
      id: Date.now().toString(),
      assetTag: `IT-${String(assets.length + 1).padStart(3, "0")}`,
      ...newAsset,
      status: "active",
    }
    setAssets([...assets, asset])
    setNewAsset({
      assetType: "computer",
      name: "",
      brand: "",
      model: "",
      serialNumber: "",
      location: "",
      assignedTo: "",
      purchaseDate: "",
      warrantyExpiry: "",
      cost: 0,
      notes: "",
    })
    setIsAddAssetDialogOpen(false)
  }

  const totalAssets = assets.length
  const activeAssets = assets.filter((a) => a.status === "active").length
  const openTickets = tickets.filter((t) => t.status === "open").length
  const totalCost = assets.reduce((sum, a) => sum + a.cost, 0)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <Badge className="bg-green-100 text-green-800">
            <CheckCircle className="h-3 w-3 mr-1" />
            نشط
          </Badge>
        )
      case "maintenance":
        return (
          <Badge className="bg-yellow-100 text-yellow-800">
            <Clock className="h-3 w-3 mr-1" />
            صيانة
          </Badge>
        )
      case "retired":
        return <Badge className="bg-gray-100 text-gray-800">متقاعد</Badge>
      case "lost":
        return (
          <Badge className="bg-red-100 text-red-800">
            <AlertTriangle className="h-3 w-3 mr-1" />
            مفقود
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
                <Monitor className="h-8 w-8 text-blue-600" />
                إدارة تقنية المعلومات
              </h1>
              <p className="text-slate-600 mt-1">إدارة الأصول التقنية والدعم الفني</p>
            </div>
          </div>
          <Dialog open={isAddAssetDialogOpen} onOpenChange={setIsAddAssetDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                إضافة أصل تقني
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>إضافة أصل تقني جديد</DialogTitle>
                <DialogDescription>أدخل تفاصيل الأصل التقني</DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">اسم الأصل</Label>
                  <Input
                    id="name"
                    value={newAsset.name}
                    onChange={(e) => setNewAsset({ ...newAsset, name: e.target.value })}
                    placeholder="أدخل اسم الأصل"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="assetType">نوع الأصل</Label>
                  <Select onValueChange={(value: any) => setNewAsset({ ...newAsset, assetType: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر نوع الأصل" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="computer">كمبيوتر</SelectItem>
                      <SelectItem value="server">خادم</SelectItem>
                      <SelectItem value="network">شبكة</SelectItem>
                      <SelectItem value="printer">طابعة</SelectItem>
                      <SelectItem value="mobile">جهاز محمول</SelectItem>
                      <SelectItem value="software">برمجيات</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="brand">العلامة التجارية</Label>
                  <Input
                    id="brand"
                    value={newAsset.brand}
                    onChange={(e) => setNewAsset({ ...newAsset, brand: e.target.value })}
                    placeholder="مثال: Dell, HP"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="model">الموديل</Label>
                  <Input
                    id="model"
                    value={newAsset.model}
                    onChange={(e) => setNewAsset({ ...newAsset, model: e.target.value })}
                    placeholder="رقم الموديل"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="serialNumber">الرقم التسلسلي</Label>
                  <Input
                    id="serialNumber"
                    value={newAsset.serialNumber}
                    onChange={(e) => setNewAsset({ ...newAsset, serialNumber: e.target.value })}
                    placeholder="الرقم التسلسلي"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">الموقع</Label>
                  <Input
                    id="location"
                    value={newAsset.location}
                    onChange={(e) => setNewAsset({ ...newAsset, location: e.target.value })}
                    placeholder="موقع الأصل"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="assignedTo">مخصص لـ</Label>
                  <Input
                    id="assignedTo"
                    value={newAsset.assignedTo}
                    onChange={(e) => setNewAsset({ ...newAsset, assignedTo: e.target.value })}
                    placeholder="اسم المستخدم أو القسم"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cost">التكلفة (ر.س)</Label>
                  <Input
                    id="cost"
                    type="number"
                    value={newAsset.cost}
                    onChange={(e) => setNewAsset({ ...newAsset, cost: Number(e.target.value) })}
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="purchaseDate">تاريخ الشراء</Label>
                  <Input
                    id="purchaseDate"
                    type="date"
                    value={newAsset.purchaseDate}
                    onChange={(e) => setNewAsset({ ...newAsset, purchaseDate: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="warrantyExpiry">انتهاء الضمان</Label>
                  <Input
                    id="warrantyExpiry"
                    type="date"
                    value={newAsset.warrantyExpiry}
                    onChange={(e) => setNewAsset({ ...newAsset, warrantyExpiry: e.target.value })}
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label htmlFor="notes">ملاحظات</Label>
                  <Textarea
                    id="notes"
                    value={newAsset.notes}
                    onChange={(e) => setNewAsset({ ...newAsset, notes: e.target.value })}
                    placeholder="ملاحظات إضافية"
                    rows={3}
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsAddAssetDialogOpen(false)}>
                  إلغاء
                </Button>
                <Button onClick={handleAddAsset} className="bg-blue-600 hover:bg-blue-700">
                  إضافة الأصل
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
                  <p className="text-sm font-medium text-slate-600">إجمالي الأصول</p>
                  <p className="text-2xl font-bold text-slate-900">{totalAssets}</p>
                </div>
                <Monitor className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">أصول نشطة</p>
                  <p className="text-2xl font-bold text-green-600">{activeAssets}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">تذاكر مفتوحة</p>
                  <p className="text-2xl font-bold text-orange-600">{openTickets}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">إجمالي الاستثمار</p>
                  <p className="text-2xl font-bold text-purple-600">{totalCost.toLocaleString()} ر.س</p>
                </div>
                <HardDrive className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="assets" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="assets">الأصول التقنية</TabsTrigger>
            <TabsTrigger value="tickets">تذاكر الدعم</TabsTrigger>
          </TabsList>

          <TabsContent value="assets" className="space-y-6">
            {/* Search and Filter */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                    <Input
                      placeholder="البحث في الأصول (الاسم، الرقم، المستخدم)"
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

            {/* Assets Table */}
            <Card>
              <CardHeader>
                <CardTitle>قائمة الأصول التقنية</CardTitle>
                <CardDescription>عرض جميع الأصول التقنية مع تفاصيل الضمان والصيانة</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>رقم الأصل</TableHead>
                      <TableHead>الاسم</TableHead>
                      <TableHead>النوع</TableHead>
                      <TableHead>العلامة التجارية</TableHead>
                      <TableHead>الموديل</TableHead>
                      <TableHead>الموقع</TableHead>
                      <TableHead>مخصص لـ</TableHead>
                      <TableHead>تاريخ الشراء</TableHead>
                      <TableHead>انتهاء الضمان</TableHead>
                      <TableHead>التكلفة</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAssets.map((asset) => (
                      <TableRow key={asset.id}>
                        <TableCell className="font-medium">{asset.assetTag}</TableCell>
                        <TableCell className="max-w-xs truncate">{asset.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{asset.assetType}</Badge>
                        </TableCell>
                        <TableCell>{asset.brand}</TableCell>
                        <TableCell>{asset.model}</TableCell>
                        <TableCell>{asset.location}</TableCell>
                        <TableCell>{asset.assignedTo}</TableCell>
                        <TableCell>{new Date(asset.purchaseDate).toLocaleDateString("ar-SA")}</TableCell>
                        <TableCell>{new Date(asset.warrantyExpiry).toLocaleDateString("ar-SA")}</TableCell>
                        <TableCell className="font-medium">{asset.cost.toLocaleString()} ر.س</TableCell>
                        <TableCell>{getStatusBadge(asset.status)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Link href={`/it/assets/${asset.id}`}>
                              <Button size="sm" variant="outline">
                                عرض
                              </Button>
                            </Link>
                            <Link href={`/it/assets/${asset.id}/edit`}>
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

          <TabsContent value="tickets" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>تذاكر الدعم الفني</CardTitle>
                <CardDescription>عرض جميع تذاكر الدعم الفني والصيانة</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>رقم التذكرة</TableHead>
                      <TableHead>العنوان</TableHead>
                      <TableHead>الفئة</TableHead>
                      <TableHead>الأولوية</TableHead>
                      <TableHead>مقدم الطلب</TableHead>
                      <TableHead>مخصص لـ</TableHead>
                      <TableHead>تاريخ الإنشاء</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {tickets.map((ticket) => (
                      <TableRow key={ticket.id}>
                        <TableCell className="font-medium">{ticket.ticketNumber}</TableCell>
                        <TableCell className="max-w-xs">
                          <div>
                            <p className="font-medium truncate">{ticket.title}</p>
                            <p className="text-sm text-slate-500 truncate">{ticket.description}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{ticket.category}</Badge>
                        </TableCell>
                        <TableCell>{getPriorityBadge(ticket.priority)}</TableCell>
                        <TableCell>{ticket.requestedBy}</TableCell>
                        <TableCell>{ticket.assignedTo}</TableCell>
                        <TableCell>{new Date(ticket.createdDate).toLocaleDateString("ar-SA")}</TableCell>
                        <TableCell>{getStatusBadge(ticket.status)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button size="sm" variant="outline">
                              عرض
                            </Button>
                            <Button size="sm" variant="outline">
                              تحديث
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
