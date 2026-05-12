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
  Shield,
  Plus,
  Search,
  Filter,
  FileText,
  Calendar,
  DollarSign,
  Clock,
  CheckCircle,
  AlertTriangle,
  ArrowLeft,
} from "lucide-react"
import Link from "next/link"

interface CustomsClearance {
  id: string
  shipmentNumber: string
  customsAuthority: string
  requiredDocuments: string[]
  inspectionType: string
  entryDate: string
  exitDate?: string
  analysisCost: number
  shippingFees: number
  clearanceCost: number
  delayCost: number
  totalCost: number
  status: "pending" | "in_progress" | "completed" | "delayed" | "rejected"
  inspector: string
  notes: string
}

const sampleCustomsClearances: CustomsClearance[] = [
  {
    id: "1",
    shipmentNumber: "SHP-2024-001",
    customsAuthority: "جمارك دبي",
    requiredDocuments: ["شهادة المنشأ", "فاتورة تجارية", "بوليصة الشحن", "تحليل جودة"],
    inspectionType: "فحص عادي",
    entryDate: "2024-01-26",
    exitDate: "2024-01-27",
    analysisCost: 800,
    shippingFees: 1200,
    clearanceCost: 2500,
    delayCost: 0,
    totalCost: 4500,
    status: "completed",
    inspector: "أحمد المرزوقي",
    notes: "تم التخليص بنجاح دون مشاكل",
  },
  {
    id: "2",
    shipmentNumber: "SHP-2024-002",
    customsAuthority: "جمارك الكويت",
    requiredDocuments: ["شهادة المنشأ", "فاتورة تجارية", "تحليل مختبري"],
    inspectionType: "فحص مكثف",
    entryDate: "2024-01-27",
    analysisCost: 1200,
    shippingFees: 800,
    clearanceCost: 3000,
    delayCost: 500,
    totalCost: 5500,
    status: "in_progress",
    inspector: "سارة الأحمد",
    notes: "في انتظار نتائج التحليل المختبري",
  },
]

export default function CustomsPage() {
  const [clearances, setClearances] = useState<CustomsClearance[]>(sampleCustomsClearances)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newClearance, setNewClearance] = useState({
    shipmentNumber: "",
    customsAuthority: "",
    requiredDocuments: [] as string[],
    inspectionType: "",
    entryDate: "",
    exitDate: "",
    analysisCost: 0,
    shippingFees: 0,
    clearanceCost: 0,
    delayCost: 0,
    inspector: "",
    notes: "",
  })

  const filteredClearances = clearances.filter(
    (clearance) =>
      clearance.shipmentNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      clearance.customsAuthority.toLowerCase().includes(searchTerm.toLowerCase()) ||
      clearance.inspector.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddClearance = () => {
    const totalCost =
      newClearance.analysisCost + newClearance.shippingFees + newClearance.clearanceCost + newClearance.delayCost

    const clearance: CustomsClearance = {
      id: Date.now().toString(),
      ...newClearance,
      totalCost,
      status: "pending",
    }
    setClearances([...clearances, clearance])
    setNewClearance({
      shipmentNumber: "",
      customsAuthority: "",
      requiredDocuments: [],
      inspectionType: "",
      entryDate: "",
      exitDate: "",
      analysisCost: 0,
      shippingFees: 0,
      clearanceCost: 0,
      delayCost: 0,
      inspector: "",
      notes: "",
    })
    setIsAddDialogOpen(false)
  }

  const totalClearances = clearances.length
  const pendingClearances = clearances.filter((c) => c.status === "pending").length
  const completedClearances = clearances.filter((c) => c.status === "completed").length
  const totalCosts = clearances.reduce((sum, c) => sum + c.totalCost, 0)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-800">
            <Clock className="h-3 w-3 mr-1" />
            معلقة
          </Badge>
        )
      case "in_progress":
        return (
          <Badge className="bg-blue-100 text-blue-800">
            <FileText className="h-3 w-3 mr-1" />
            قيد المعالجة
          </Badge>
        )
      case "completed":
        return (
          <Badge className="bg-green-100 text-green-800">
            <CheckCircle className="h-3 w-3 mr-1" />
            مكتملة
          </Badge>
        )
      case "delayed":
        return (
          <Badge className="bg-orange-100 text-orange-800">
            <AlertTriangle className="h-3 w-3 mr-1" />
            متأخرة
          </Badge>
        )
      case "rejected":
        return (
          <Badge className="bg-red-100 text-red-800">
            <AlertTriangle className="h-3 w-3 mr-1" />
            مرفوضة
          </Badge>
        )
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const documentOptions = [
    "شهادة المنشأ",
    "فاتورة تجارية",
    "بوليصة الشحن",
    "تحليل جودة",
    "تحليل مختبري",
    "شهادة صحية",
    "رخصة استيراد",
    "بيان جمركي",
  ]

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
                <Shield className="h-8 w-8 text-red-600" />
                إدارة التخليص الجمركي
              </h1>
              <p className="text-slate-600 mt-1">إدارة شاملة لعمليات التخليص الجمركي والوثائق</p>
            </div>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-red-600 hover:bg-red-700">
                <Plus className="h-4 w-4 mr-2" />
                إضافة معاملة جمركية
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>إضافة معاملة تخليص جمركي جديدة</DialogTitle>
                <DialogDescription>أدخل تفاصيل المعاملة الجمركية</DialogDescription>
              </DialogHeader>
              <Tabs defaultValue="basic" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="basic">البيانات الأساسية</TabsTrigger>
                  <TabsTrigger value="documents">الوثائق المطلوبة</TabsTrigger>
                  <TabsTrigger value="costs">التكاليف</TabsTrigger>
                </TabsList>
                <TabsContent value="basic" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="shipmentNumber">رقم الشحنة</Label>
                      <Select onValueChange={(value) => setNewClearance({ ...newClearance, shipmentNumber: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="اختر رقم الشحنة" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="SHP-2024-001">SHP-2024-001</SelectItem>
                          <SelectItem value="SHP-2024-002">SHP-2024-002</SelectItem>
                          <SelectItem value="SHP-2024-003">SHP-2024-003</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="customsAuthority">الجهة الجمركية</Label>
                      <Select onValueChange={(value) => setNewClearance({ ...newClearance, customsAuthority: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="اختر الجهة الجمركية" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="جمارك دبي">جمارك دبي</SelectItem>
                          <SelectItem value="جمارك الكويت">جمارك الكويت</SelectItem>
                          <SelectItem value="جمارك قطر">جمارك قطر</SelectItem>
                          <SelectItem value="جمارك البحرين">جمارك البحرين</SelectItem>
                          <SelectItem value="جمارك عمان">جمارك عمان</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="inspectionType">نوع الفحص</Label>
                      <Select onValueChange={(value) => setNewClearance({ ...newClearance, inspectionType: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="اختر نوع الفحص" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="فحص عادي">فحص عادي</SelectItem>
                          <SelectItem value="فحص مكثف">فحص مكثف</SelectItem>
                          <SelectItem value="فحص مختبري">فحص مختبري</SelectItem>
                          <SelectItem value="فحص صحي">فحص صحي</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="inspector">المفتش المسؤول</Label>
                      <Input
                        id="inspector"
                        value={newClearance.inspector}
                        onChange={(e) => setNewClearance({ ...newClearance, inspector: e.target.value })}
                        placeholder="اسم المفتش"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="entryDate">تاريخ الدخول</Label>
                      <Input
                        id="entryDate"
                        type="date"
                        value={newClearance.entryDate}
                        onChange={(e) => setNewClearance({ ...newClearance, entryDate: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="exitDate">تاريخ الخروج</Label>
                      <Input
                        id="exitDate"
                        type="date"
                        value={newClearance.exitDate}
                        onChange={(e) => setNewClearance({ ...newClearance, exitDate: e.target.value })}
                      />
                    </div>
                    <div className="col-span-2 space-y-2">
                      <Label htmlFor="notes">ملاحظات</Label>
                      <Textarea
                        id="notes"
                        value={newClearance.notes}
                        onChange={(e) => setNewClearance({ ...newClearance, notes: e.target.value })}
                        placeholder="أدخل أي ملاحظات إضافية"
                        rows={3}
                      />
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="documents" className="space-y-4">
                  <div className="space-y-4">
                    <Label>الوثائق المطلوبة</Label>
                    <div className="grid grid-cols-2 gap-3">
                      {documentOptions.map((doc) => (
                        <div key={doc} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id={doc}
                            checked={newClearance.requiredDocuments.includes(doc)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setNewClearance({
                                  ...newClearance,
                                  requiredDocuments: [...newClearance.requiredDocuments, doc],
                                })
                              } else {
                                setNewClearance({
                                  ...newClearance,
                                  requiredDocuments: newClearance.requiredDocuments.filter((d) => d !== doc),
                                })
                              }
                            }}
                            className="rounded border-gray-300"
                          />
                          <Label htmlFor={doc} className="text-sm">
                            {doc}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="costs" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="analysisCost">تكلفة التحاليل (ر.س)</Label>
                      <Input
                        id="analysisCost"
                        type="number"
                        step="0.01"
                        value={newClearance.analysisCost}
                        onChange={(e) => setNewClearance({ ...newClearance, analysisCost: Number(e.target.value) })}
                        placeholder="0.00"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="shippingFees">رسوم الشحن (ر.س)</Label>
                      <Input
                        id="shippingFees"
                        type="number"
                        step="0.01"
                        value={newClearance.shippingFees}
                        onChange={(e) => setNewClearance({ ...newClearance, shippingFees: Number(e.target.value) })}
                        placeholder="0.00"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="clearanceCost">تكلفة التخليص (ر.س)</Label>
                      <Input
                        id="clearanceCost"
                        type="number"
                        step="0.01"
                        value={newClearance.clearanceCost}
                        onChange={(e) => setNewClearance({ ...newClearance, clearanceCost: Number(e.target.value) })}
                        placeholder="0.00"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="delayCost">تكلفة التأخير (ر.س)</Label>
                      <Input
                        id="delayCost"
                        type="number"
                        step="0.01"
                        value={newClearance.delayCost}
                        onChange={(e) => setNewClearance({ ...newClearance, delayCost: Number(e.target.value) })}
                        placeholder="0.00"
                      />
                    </div>
                    <div className="col-span-2 space-y-2">
                      <Label>إجمالي التكلفة</Label>
                      <div className="p-3 bg-slate-100 rounded-md font-bold text-lg">
                        {(
                          newClearance.analysisCost +
                          newClearance.shippingFees +
                          newClearance.clearanceCost +
                          newClearance.delayCost
                        ).toLocaleString()}{" "}
                        ر.س
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
              <div className="flex justify-end gap-2 mt-6">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  إلغاء
                </Button>
                <Button onClick={handleAddClearance} className="bg-red-600 hover:bg-red-700">
                  إضافة المعاملة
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
                  <p className="text-sm font-medium text-slate-600">إجمالي المعاملات</p>
                  <p className="text-2xl font-bold text-slate-900">{totalClearances}</p>
                </div>
                <FileText className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">معاملات معلقة</p>
                  <p className="text-2xl font-bold text-yellow-600">{pendingClearances}</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">معاملات مكتملة</p>
                  <p className="text-2xl font-bold text-green-600">{completedClearances}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">إجمالي التكاليف</p>
                  <p className="text-2xl font-bold text-purple-600">{totalCosts.toLocaleString()} ر.س</p>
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
                  placeholder="البحث في المعاملات (رقم الشحنة، الجهة الجمركية، المفتش)"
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

        {/* Customs Clearances Table */}
        <Card>
          <CardHeader>
            <CardTitle>قائمة المعاملات الجمركية</CardTitle>
            <CardDescription>عرض جميع معاملات التخليص الجمركي مع التفاصيل والتكاليف</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>رقم الشحنة</TableHead>
                  <TableHead>الجهة الجمركية</TableHead>
                  <TableHead>نوع الفحص</TableHead>
                  <TableHead>المفتش</TableHead>
                  <TableHead>تاريخ الدخول</TableHead>
                  <TableHead>تاريخ الخروج</TableHead>
                  <TableHead>تكلفة التحاليل</TableHead>
                  <TableHead>رسوم الشحن</TableHead>
                  <TableHead>تكلفة التخليص</TableHead>
                  <TableHead>تكلفة التأخير</TableHead>
                  <TableHead>إجمالي التكلفة</TableHead>
                  <TableHead>الحالة</TableHead>
                  <TableHead>الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredClearances.map((clearance) => (
                  <TableRow key={clearance.id}>
                    <TableCell className="font-medium">{clearance.shipmentNumber}</TableCell>
                    <TableCell>{clearance.customsAuthority}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{clearance.inspectionType}</Badge>
                    </TableCell>
                    <TableCell>{clearance.inspector}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(clearance.entryDate).toLocaleDateString("ar-SA")}
                      </div>
                    </TableCell>
                    <TableCell>
                      {clearance.exitDate ? (
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(clearance.exitDate).toLocaleDateString("ar-SA")}
                        </div>
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </TableCell>
                    <TableCell>{clearance.analysisCost.toLocaleString()} ر.س</TableCell>
                    <TableCell>{clearance.shippingFees.toLocaleString()} ر.س</TableCell>
                    <TableCell>{clearance.clearanceCost.toLocaleString()} ر.س</TableCell>
                    <TableCell className="text-red-600">{clearance.delayCost.toLocaleString()} ر.س</TableCell>
                    <TableCell className="font-bold">{clearance.totalCost.toLocaleString()} ر.س</TableCell>
                    <TableCell>{getStatusBadge(clearance.status)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Link href={`/customs/${clearance.id}`}>
                          <Button size="sm" variant="outline">
                            عرض
                          </Button>
                        </Link>
                        <Link href={`/customs/${clearance.id}/edit`}>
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
