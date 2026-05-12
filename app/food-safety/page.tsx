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
  Heart,
  Plus,
  Search,
  Filter,
  FileText,
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  Award,
  ArrowLeft,
} from "lucide-react"
import Link from "next/link"

interface QualityTest {
  id: string
  testNumber: string
  productName: string
  testType: "microbiological" | "chemical" | "physical" | "nutritional"
  testDate: string
  laboratory: string
  result: "pass" | "fail" | "pending"
  expiryDate: string
  cost: number
  notes: string
  certificate: string
}

interface Certificate {
  id: string
  certificateNumber: string
  certificateType: "ISO" | "HACCP" | "HALAL" | "ORGANIC" | "FDA"
  title: string
  issuing_authority: string
  issueDate: string
  expiryDate: string
  status: "active" | "expired" | "pending_renewal"
  cost: number
  notes: string
}

const sampleTests: QualityTest[] = [
  {
    id: "1",
    testNumber: "QT-2024-001",
    productName: "تمر المجهول",
    testType: "microbiological",
    testDate: "2024-01-20",
    laboratory: "مختبر الجودة المعتمد",
    result: "pass",
    expiryDate: "2024-07-20",
    cost: 1500,
    notes: "جميع الفحوصات ضمن المعايير المطلوبة",
    certificate: "CERT-2024-001",
  },
  {
    id: "2",
    testNumber: "QT-2024-002",
    productName: "برتقال أبو صرة",
    testType: "chemical",
    testDate: "2024-01-22",
    laboratory: "مختبر سلامة الغذاء",
    result: "pending",
    expiryDate: "2024-07-22",
    cost: 1200,
    notes: "في انتظار نتائج فحص المبيدات",
    certificate: "",
  },
]

const sampleCertificates: Certificate[] = [
  {
    id: "1",
    certificateNumber: "ISO-22000-2024",
    certificateType: "ISO",
    title: "شهادة ISO 22000 لسلامة الغذاء",
    issuing_authority: "هيئة المعايير السعودية",
    issueDate: "2024-01-01",
    expiryDate: "2027-01-01",
    status: "active",
    cost: 15000,
    notes: "شهادة إدارة سلامة الغذاء",
  },
  {
    id: "2",
    certificateNumber: "HACCP-2024-001",
    certificateType: "HACCP",
    title: "شهادة HACCP",
    issuing_authority: "هيئة الغذاء والدواء",
    issueDate: "2023-12-01",
    expiryDate: "2024-12-01",
    status: "active",
    cost: 8000,
    notes: "نظام تحليل المخاطر ونقاط التحكم الحرجة",
  },
]

export default function FoodSafetyPage() {
  const [tests, setTests] = useState<QualityTest[]>(sampleTests)
  const [certificates, setCertificates] = useState<Certificate[]>(sampleCertificates)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddTestDialogOpen, setIsAddTestDialogOpen] = useState(false)
  const [newTest, setNewTest] = useState({
    productName: "",
    testType: "microbiological" as const,
    testDate: "",
    laboratory: "",
    expiryDate: "",
    cost: 0,
    notes: "",
  })

  const filteredTests = tests.filter(
    (test) =>
      test.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      test.testNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      test.laboratory.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddTest = () => {
    const test: QualityTest = {
      id: Date.now().toString(),
      testNumber: `QT-2024-${String(tests.length + 1).padStart(3, "0")}`,
      ...newTest,
      result: "pending",
      certificate: "",
    }
    setTests([...tests, test])
    setNewTest({
      productName: "",
      testType: "microbiological",
      testDate: "",
      laboratory: "",
      expiryDate: "",
      cost: 0,
      notes: "",
    })
    setIsAddTestDialogOpen(false)
  }

  const totalTests = tests.length
  const passedTests = tests.filter((t) => t.result === "pass").length
  const pendingTests = tests.filter((t) => t.result === "pending").length
  const activeCertificates = certificates.filter((c) => c.status === "active").length

  const getResultBadge = (result: string) => {
    switch (result) {
      case "pass":
        return (
          <Badge className="bg-green-100 text-green-800">
            <CheckCircle className="h-3 w-3 mr-1" />
            نجح
          </Badge>
        )
      case "fail":
        return (
          <Badge className="bg-red-100 text-red-800">
            <AlertTriangle className="h-3 w-3 mr-1" />
            فشل
          </Badge>
        )
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-800">
            <Clock className="h-3 w-3 mr-1" />
            معلق
          </Badge>
        )
      default:
        return <Badge variant="secondary">{result}</Badge>
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <Badge className="bg-green-100 text-green-800">
            <CheckCircle className="h-3 w-3 mr-1" />
            نشط
          </Badge>
        )
      case "expired":
        return (
          <Badge className="bg-red-100 text-red-800">
            <AlertTriangle className="h-3 w-3 mr-1" />
            منتهي
          </Badge>
        )
      case "pending_renewal":
        return (
          <Badge className="bg-yellow-100 text-yellow-800">
            <Clock className="h-3 w-3 mr-1" />
            يحتاج تجديد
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
                <Heart className="h-8 w-8 text-red-500" />
                إدارة سلامة الغذاء
              </h1>
              <p className="text-slate-600 mt-1">إدارة شاملة لفحوصات الجودة والشهادات الصحية</p>
            </div>
          </div>
          <Dialog open={isAddTestDialogOpen} onOpenChange={setIsAddTestDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-red-500 hover:bg-red-600">
                <Plus className="h-4 w-4 mr-2" />
                إضافة فحص جديد
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>إضافة فحص جودة جديد</DialogTitle>
                <DialogDescription>أدخل تفاصيل فحص الجودة</DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="productName">اسم المنتج</Label>
                  <Select onValueChange={(value) => setNewTest({ ...newTest, productName: value })}>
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
                  <Label htmlFor="testType">نوع الفحص</Label>
                  <Select onValueChange={(value: any) => setNewTest({ ...newTest, testType: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر نوع الفحص" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="microbiological">ميكروبيولوجي</SelectItem>
                      <SelectItem value="chemical">كيميائي</SelectItem>
                      <SelectItem value="physical">فيزيائي</SelectItem>
                      <SelectItem value="nutritional">غذائي</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="laboratory">المختبر</Label>
                  <Select onValueChange={(value) => setNewTest({ ...newTest, laboratory: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر المختبر" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="مختبر الجودة المعتمد">مختبر الجودة المعتمد</SelectItem>
                      <SelectItem value="مختبر سلامة الغذاء">مختبر سلامة الغذاء</SelectItem>
                      <SelectItem value="المختبر المركزي">المختبر المركزي</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cost">التكلفة (ر.س)</Label>
                  <Input
                    id="cost"
                    type="number"
                    value={newTest.cost}
                    onChange={(e) => setNewTest({ ...newTest, cost: Number(e.target.value) })}
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="testDate">تاريخ الفحص</Label>
                  <Input
                    id="testDate"
                    type="date"
                    value={newTest.testDate}
                    onChange={(e) => setNewTest({ ...newTest, testDate: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expiryDate">تاريخ انتهاء الصلاحية</Label>
                  <Input
                    id="expiryDate"
                    type="date"
                    value={newTest.expiryDate}
                    onChange={(e) => setNewTest({ ...newTest, expiryDate: e.target.value })}
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label htmlFor="notes">ملاحظات</Label>
                  <Textarea
                    id="notes"
                    value={newTest.notes}
                    onChange={(e) => setNewTest({ ...newTest, notes: e.target.value })}
                    placeholder="ملاحظات إضافية"
                    rows={3}
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsAddTestDialogOpen(false)}>
                  إلغاء
                </Button>
                <Button onClick={handleAddTest} className="bg-red-500 hover:bg-red-600">
                  إضافة الفحص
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
                  <p className="text-sm font-medium text-slate-600">إجمالي الفحوصات</p>
                  <p className="text-2xl font-bold text-slate-900">{totalTests}</p>
                </div>
                <FileText className="h-8 w-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">فحوصات ناجحة</p>
                  <p className="text-2xl font-bold text-green-600">{passedTests}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">فحوصات معلقة</p>
                  <p className="text-2xl font-bold text-yellow-600">{pendingTests}</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">شهادات نشطة</p>
                  <p className="text-2xl font-bold text-blue-600">{activeCertificates}</p>
                </div>
                <Award className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="tests" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="tests">فحوصات الجودة</TabsTrigger>
            <TabsTrigger value="certificates">الشهادات</TabsTrigger>
          </TabsList>

          <TabsContent value="tests" className="space-y-6">
            {/* Search and Filter */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                    <Input
                      placeholder="البحث في الفحوصات (المنتج، رقم الفحص، المختبر)"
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

            {/* Tests Table */}
            <Card>
              <CardHeader>
                <CardTitle>قائمة فحوصات الجودة</CardTitle>
                <CardDescription>عرض جميع فحوصات الجودة مع النتائج والشهادات</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>رقم الفحص</TableHead>
                      <TableHead>المنتج</TableHead>
                      <TableHead>نوع الفحص</TableHead>
                      <TableHead>تاريخ الفحص</TableHead>
                      <TableHead>المختبر</TableHead>
                      <TableHead>النتيجة</TableHead>
                      <TableHead>تاريخ الانتهاء</TableHead>
                      <TableHead>التكلفة</TableHead>
                      <TableHead>رقم الشهادة</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTests.map((test) => (
                      <TableRow key={test.id}>
                        <TableCell className="font-medium">{test.testNumber}</TableCell>
                        <TableCell>{test.productName}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{test.testType}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(test.testDate).toLocaleDateString("ar-SA")}
                          </div>
                        </TableCell>
                        <TableCell>{test.laboratory}</TableCell>
                        <TableCell>{getResultBadge(test.result)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(test.expiryDate).toLocaleDateString("ar-SA")}
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{test.cost.toLocaleString()} ر.س</TableCell>
                        <TableCell>{test.certificate || "-"}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Link href={`/food-safety/tests/${test.id}`}>
                              <Button size="sm" variant="outline">
                                عرض
                              </Button>
                            </Link>
                            <Link href={`/food-safety/tests/${test.id}/edit`}>
                              <Button size="sm" variant="outline">
                                تحديث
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

          <TabsContent value="certificates" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>قائمة الشهادات</CardTitle>
                <CardDescription>عرض جميع الشهادات الصحية وشهادات الجودة</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>رقم الشهادة</TableHead>
                      <TableHead>العنوان</TableHead>
                      <TableHead>النوع</TableHead>
                      <TableHead>الجهة المصدرة</TableHead>
                      <TableHead>تاريخ الإصدار</TableHead>
                      <TableHead>تاريخ الانتهاء</TableHead>
                      <TableHead>التكلفة</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {certificates.map((certificate) => (
                      <TableRow key={certificate.id}>
                        <TableCell className="font-medium">{certificate.certificateNumber}</TableCell>
                        <TableCell className="max-w-xs truncate">{certificate.title}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{certificate.certificateType}</Badge>
                        </TableCell>
                        <TableCell>{certificate.issuing_authority}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(certificate.issueDate).toLocaleDateString("ar-SA")}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(certificate.expiryDate).toLocaleDateString("ar-SA")}
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{certificate.cost.toLocaleString()} ر.س</TableCell>
                        <TableCell>{getStatusBadge(certificate.status)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button size="sm" variant="outline">
                              عرض
                            </Button>
                            <Button size="sm" variant="outline">
                              تجديد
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
