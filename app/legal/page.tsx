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
  Scale,
  Plus,
  Search,
  Filter,
  FileText,
  Calendar,
  AlertTriangle,
  CheckCircle,
  Clock,
  User,
  Building,
  ArrowLeft,
} from "lucide-react"
import Link from "next/link"

interface LegalCase {
  id: string
  caseNumber: string
  caseType: "contract" | "dispute" | "compliance" | "litigation" | "intellectual_property"
  title: string
  description: string
  status: "active" | "pending" | "resolved" | "closed"
  priority: "low" | "medium" | "high" | "urgent"
  lawyer: string
  client: string
  startDate: string
  expectedEndDate: string
  actualEndDate?: string
  cost: number
  notes: string
}

interface Contract {
  id: string
  contractNumber: string
  contractType: "supply" | "service" | "employment" | "partnership" | "lease"
  title: string
  party1: string
  party2: string
  value: number
  startDate: string
  endDate: string
  status: "draft" | "active" | "expired" | "terminated"
  renewalDate?: string
  lawyer: string
  notes: string
}

interface License {
  id: string
  licenseNumber: string
  licenseType: "business" | "export" | "import" | "health" | "safety" | "environmental"
  title: string
  issuingAuthority: string
  issueDate: string
  expiryDate: string
  status: "active" | "expired" | "pending_renewal" | "cancelled"
  cost: number
  renewalRequired: boolean
  notes: string
}

const sampleCases: LegalCase[] = [
  {
    id: "1",
    caseNumber: "LC-2024-001",
    caseType: "contract",
    title: "نزاع تعاقدي مع مورد التمور",
    description: "نزاع حول جودة التمور المورد وعدم مطابقتها للمواصفات المتفق عليها",
    status: "active",
    priority: "high",
    lawyer: "أحمد المحامي",
    client: "شركة النخيل للتمور",
    startDate: "2024-01-15",
    expectedEndDate: "2024-03-15",
    cost: 15000,
    notes: "تم رفع القضية أمام المحكمة التجارية",
  },
  {
    id: "2",
    caseNumber: "LC-2024-002",
    caseType: "compliance",
    title: "مراجعة الامتثال للوائح التصدير",
    description: "مراجعة شاملة للامتثال للوائح التصدير الجديدة",
    status: "pending",
    priority: "medium",
    lawyer: "سارة القانونية",
    client: "شركة تراست للتصدير",
    startDate: "2024-01-20",
    expectedEndDate: "2024-02-20",
    cost: 8000,
    notes: "في انتظار الحصول على الوثائق المطلوبة",
  },
]

const sampleContracts: Contract[] = [
  {
    id: "1",
    contractNumber: "CON-2024-001",
    contractType: "supply",
    title: "عقد توريد التمور",
    party1: "شركة تراست للتصدير",
    party2: "شركة النخيل للتمور",
    value: 500000,
    startDate: "2024-01-01",
    endDate: "2024-12-31",
    status: "active",
    renewalDate: "2024-11-01",
    lawyer: "أحمد المحامي",
    notes: "عقد سنوي قابل للتجديد",
  },
  {
    id: "2",
    contractNumber: "CON-2024-002",
    contractType: "service",
    title: "عقد خدمات الشحن",
    party1: "شركة تراست للتصدير",
    party2: "شركة النقل السريع",
    value: 200000,
    startDate: "2024-01-15",
    endDate: "2024-06-15",
    status: "active",
    lawyer: "سارة القانونية",
    notes: "عقد خدمات شحن لمدة 6 أشهر",
  },
]

const sampleLicenses: License[] = [
  {
    id: "1",
    licenseNumber: "EXP-2024-001",
    licenseType: "export",
    title: "رخصة التصدير الرئيسية",
    issuingAuthority: "وزارة التجارة",
    issueDate: "2024-01-01",
    expiryDate: "2024-12-31",
    status: "active",
    cost: 5000,
    renewalRequired: true,
    notes: "رخصة تصدير المنتجات الزراعية",
  },
  {
    id: "2",
    licenseNumber: "HEALTH-2024-001",
    licenseType: "health",
    title: "شهادة سلامة الغذاء",
    issuingAuthority: "هيئة الغذاء والدواء",
    issueDate: "2023-12-01",
    expiryDate: "2024-11-30",
    status: "active",
    cost: 3000,
    renewalRequired: true,
    notes: "شهادة سلامة للمنتجات الغذائية",
  },
]

export default function LegalPage() {
  const [cases, setCases] = useState<LegalCase[]>(sampleCases)
  const [contracts, setContracts] = useState<Contract[]>(sampleContracts)
  const [licenses, setLicenses] = useState<License[]>(sampleLicenses)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddCaseDialogOpen, setIsAddCaseDialogOpen] = useState(false)
  const [newCase, setNewCase] = useState({
    caseType: "contract" as const,
    title: "",
    description: "",
    priority: "medium" as const,
    lawyer: "",
    client: "",
    startDate: "",
    expectedEndDate: "",
    cost: 0,
    notes: "",
  })

  const filteredCases = cases.filter(
    (case_) =>
      case_.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      case_.caseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      case_.lawyer.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddCase = () => {
    const newCaseData: LegalCase = {
      id: Date.now().toString(),
      caseNumber: `LC-2024-${String(cases.length + 1).padStart(3, "0")}`,
      ...newCase,
      status: "pending",
    }
    setCases([...cases, newCaseData])
    setNewCase({
      caseType: "contract",
      title: "",
      description: "",
      priority: "medium",
      lawyer: "",
      client: "",
      startDate: "",
      expectedEndDate: "",
      cost: 0,
      notes: "",
    })
    setIsAddCaseDialogOpen(false)
  }

  const totalCases = cases.length
  const activeCases = cases.filter((c) => c.status === "active").length
  const totalContracts = contracts.length
  const activeContracts = contracts.filter((c) => c.status === "active").length

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <Badge className="bg-green-100 text-green-800">
            <CheckCircle className="h-3 w-3 mr-1" />
            نشط
          </Badge>
        )
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-800">
            <Clock className="h-3 w-3 mr-1" />
            معلق
          </Badge>
        )
      case "resolved":
        return (
          <Badge className="bg-blue-100 text-blue-800">
            <CheckCircle className="h-3 w-3 mr-1" />
            محلول
          </Badge>
        )
      case "closed":
        return (
          <Badge className="bg-gray-100 text-gray-800">
            <CheckCircle className="h-3 w-3 mr-1" />
            مغلق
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
                <Scale className="h-8 w-8 text-gray-600" />
                إدارة الشؤون القانونية
              </h1>
              <p className="text-slate-600 mt-1">إدارة شاملة للقضايا والعقود والتراخيص القانونية</p>
            </div>
          </div>
          <Dialog open={isAddCaseDialogOpen} onOpenChange={setIsAddCaseDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gray-600 hover:bg-gray-700">
                <Plus className="h-4 w-4 mr-2" />
                إضافة قضية جديدة
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>إضافة قضية قانونية جديدة</DialogTitle>
                <DialogDescription>أدخل تفاصيل القضية القانونية</DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="title">عنوان القضية</Label>
                  <Input
                    id="title"
                    value={newCase.title}
                    onChange={(e) => setNewCase({ ...newCase, title: e.target.value })}
                    placeholder="أدخل عنوان القضية"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="caseType">نوع القضية</Label>
                  <Select onValueChange={(value: any) => setNewCase({ ...newCase, caseType: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر نوع القضية" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="contract">تعاقدية</SelectItem>
                      <SelectItem value="dispute">نزاع</SelectItem>
                      <SelectItem value="compliance">امتثال</SelectItem>
                      <SelectItem value="litigation">تقاضي</SelectItem>
                      <SelectItem value="intellectual_property">ملكية فكرية</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="priority">الأولوية</Label>
                  <Select onValueChange={(value: any) => setNewCase({ ...newCase, priority: value })}>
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
                  <Label htmlFor="lawyer">المحامي المسؤول</Label>
                  <Input
                    id="lawyer"
                    value={newCase.lawyer}
                    onChange={(e) => setNewCase({ ...newCase, lawyer: e.target.value })}
                    placeholder="اسم المحامي"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="client">العميل/الطرف الآخر</Label>
                  <Input
                    id="client"
                    value={newCase.client}
                    onChange={(e) => setNewCase({ ...newCase, client: e.target.value })}
                    placeholder="اسم العميل أو الطرف الآخر"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cost">التكلفة المتوقعة (ر.س)</Label>
                  <Input
                    id="cost"
                    type="number"
                    value={newCase.cost}
                    onChange={(e) => setNewCase({ ...newCase, cost: Number(e.target.value) })}
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="startDate">تاريخ البداية</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={newCase.startDate}
                    onChange={(e) => setNewCase({ ...newCase, startDate: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expectedEndDate">تاريخ الانتهاء المتوقع</Label>
                  <Input
                    id="expectedEndDate"
                    type="date"
                    value={newCase.expectedEndDate}
                    onChange={(e) => setNewCase({ ...newCase, expectedEndDate: e.target.value })}
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label htmlFor="description">وصف القضية</Label>
                  <Textarea
                    id="description"
                    value={newCase.description}
                    onChange={(e) => setNewCase({ ...newCase, description: e.target.value })}
                    placeholder="وصف تفصيلي للقضية"
                    rows={3}
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label htmlFor="notes">ملاحظات</Label>
                  <Textarea
                    id="notes"
                    value={newCase.notes}
                    onChange={(e) => setNewCase({ ...newCase, notes: e.target.value })}
                    placeholder="ملاحظات إضافية"
                    rows={2}
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsAddCaseDialogOpen(false)}>
                  إلغاء
                </Button>
                <Button onClick={handleAddCase} className="bg-gray-600 hover:bg-gray-700">
                  إضافة القضية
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
                  <p className="text-sm font-medium text-slate-600">إجمالي القضايا</p>
                  <p className="text-2xl font-bold text-slate-900">{totalCases}</p>
                </div>
                <Scale className="h-8 w-8 text-gray-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">القضايا النشطة</p>
                  <p className="text-2xl font-bold text-green-600">{activeCases}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">إجمالي العقود</p>
                  <p className="text-2xl font-bold text-blue-600">{totalContracts}</p>
                </div>
                <FileText className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">العقود النشطة</p>
                  <p className="text-2xl font-bold text-purple-600">{activeContracts}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="cases" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="cases">القضايا</TabsTrigger>
            <TabsTrigger value="contracts">العقود</TabsTrigger>
            <TabsTrigger value="licenses">التراخيص</TabsTrigger>
          </TabsList>

          <TabsContent value="cases" className="space-y-6">
            {/* Search and Filter */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                    <Input
                      placeholder="البحث في القضايا (العنوان، رقم القضية، المحامي)"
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

            {/* Cases Table */}
            <Card>
              <CardHeader>
                <CardTitle>قائمة القضايا القانونية</CardTitle>
                <CardDescription>عرض جميع القضايا مع تفاصيل الحالة والتكاليف</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>رقم القضية</TableHead>
                      <TableHead>العنوان</TableHead>
                      <TableHead>النوع</TableHead>
                      <TableHead>الأولوية</TableHead>
                      <TableHead>المحامي</TableHead>
                      <TableHead>العميل</TableHead>
                      <TableHead>تاريخ البداية</TableHead>
                      <TableHead>التاريخ المتوقع</TableHead>
                      <TableHead>التكلفة</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredCases.map((case_) => (
                      <TableRow key={case_.id}>
                        <TableCell className="font-medium">{case_.caseNumber}</TableCell>
                        <TableCell className="max-w-xs">
                          <div>
                            <p className="font-medium truncate">{case_.title}</p>
                            <p className="text-sm text-slate-500 truncate">{case_.description}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{case_.caseType}</Badge>
                        </TableCell>
                        <TableCell>{getPriorityBadge(case_.priority)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {case_.lawyer}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Building className="h-3 w-3" />
                            {case_.client}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(case_.startDate).toLocaleDateString("ar-SA")}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(case_.expectedEndDate).toLocaleDateString("ar-SA")}
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{case_.cost.toLocaleString()} ر.س</TableCell>
                        <TableCell>{getStatusBadge(case_.status)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Link href={`/legal/cases/${case_.id}`}>
                              <Button size="sm" variant="outline">
                                عرض
                              </Button>
                            </Link>
                            <Link href={`/legal/cases/${case_.id}/edit`}>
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

          <TabsContent value="contracts" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>قائمة العقود</CardTitle>
                <CardDescription>عرض جميع العقود مع تفاصيل الأطراف والقيم</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>رقم العقد</TableHead>
                      <TableHead>العنوان</TableHead>
                      <TableHead>النوع</TableHead>
                      <TableHead>الطرف الأول</TableHead>
                      <TableHead>الطرف الثاني</TableHead>
                      <TableHead>القيمة</TableHead>
                      <TableHead>تاريخ البداية</TableHead>
                      <TableHead>تاريخ الانتهاء</TableHead>
                      <TableHead>المحامي</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {contracts.map((contract) => (
                      <TableRow key={contract.id}>
                        <TableCell className="font-medium">{contract.contractNumber}</TableCell>
                        <TableCell className="max-w-xs truncate">{contract.title}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{contract.contractType}</Badge>
                        </TableCell>
                        <TableCell>{contract.party1}</TableCell>
                        <TableCell>{contract.party2}</TableCell>
                        <TableCell className="font-medium">{contract.value.toLocaleString()} ر.س</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(contract.startDate).toLocaleDateString("ar-SA")}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(contract.endDate).toLocaleDateString("ar-SA")}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {contract.lawyer}
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(contract.status)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button size="sm" variant="outline">
                              عرض
                            </Button>
                            <Button size="sm" variant="outline">
                              تعديل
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

          <TabsContent value="licenses" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>قائمة التراخيص</CardTitle>
                <CardDescription>عرض جميع التراخيص مع تواريخ الانتهاء والتجديد</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>رقم الترخيص</TableHead>
                      <TableHead>العنوان</TableHead>
                      <TableHead>النوع</TableHead>
                      <TableHead>الجهة المصدرة</TableHead>
                      <TableHead>تاريخ الإصدار</TableHead>
                      <TableHead>تاريخ الانتهاء</TableHead>
                      <TableHead>التكلفة</TableHead>
                      <TableHead>يحتاج تجديد</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {licenses.map((license) => (
                      <TableRow key={license.id}>
                        <TableCell className="font-medium">{license.licenseNumber}</TableCell>
                        <TableCell className="max-w-xs truncate">{license.title}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{license.licenseType}</Badge>
                        </TableCell>
                        <TableCell>{license.issuingAuthority}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(license.issueDate).toLocaleDateString("ar-SA")}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(license.expiryDate).toLocaleDateString("ar-SA")}
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{license.cost.toLocaleString()} ر.س</TableCell>
                        <TableCell>
                          {license.renewalRequired ? (
                            <Badge className="bg-yellow-100 text-yellow-800">نعم</Badge>
                          ) : (
                            <Badge className="bg-gray-100 text-gray-800">لا</Badge>
                          )}
                        </TableCell>
                        <TableCell>{getStatusBadge(license.status)}</TableCell>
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
