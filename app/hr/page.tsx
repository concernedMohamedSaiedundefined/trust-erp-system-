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
  UserCheck,
  Plus,
  Search,
  Filter,
  Users,
  DollarSign,
  Calendar,
  Clock,
  Award,
  TrendingUp,
  ArrowLeft,
  Phone,
  Mail,
} from "lucide-react"
import Link from "next/link"

interface Employee {
  id: string
  name: string
  position: string
  department: string
  employmentStatus: "active" | "inactive" | "on_leave" | "terminated"
  nationalId: string
  phone: string
  email: string
  address: string
  salary: number
  bonuses: number
  penalties: number
  workHours: number
  overtimeHours: number
  hireDate: string
  contractType: "permanent" | "temporary" | "contract"
  emergencyContact: string
  emergencyPhone: string
}

interface Attendance {
  id: string
  employeeId: string
  employeeName: string
  date: string
  checkIn: string
  checkOut: string
  workHours: number
  overtimeHours: number
  status: "present" | "absent" | "late" | "half_day"
  notes: string
}

interface Payroll {
  id: string
  employeeId: string
  employeeName: string
  month: string
  year: number
  basicSalary: number
  bonuses: number
  overtime: number
  deductions: number
  netSalary: number
  status: "pending" | "paid" | "cancelled"
}

const sampleEmployees: Employee[] = [
  {
    id: "1",
    name: "أحمد محمد الإدريسي",
    position: "مدير عام",
    department: "الإدارة العليا",
    employmentStatus: "active",
    nationalId: "1234567890",
    phone: "+966501234567",
    email: "admin@trust-export.com",
    address: "الرياض، حي الملك فهد",
    salary: 25000,
    bonuses: 5000,
    penalties: 0,
    workHours: 176,
    overtimeHours: 8,
    hireDate: "2020-01-01",
    contractType: "permanent",
    emergencyContact: "فاطمة الإدريسي",
    emergencyPhone: "+966502345678",
  },
  {
    id: "2",
    name: "سارة علي الأحمد",
    position: "مدير المبيعات",
    department: "المبيعات",
    employmentStatus: "active",
    nationalId: "2345678901",
    phone: "+966502345678",
    email: "sara@trust-export.com",
    address: "الرياض، حي العليا",
    salary: 18000,
    bonuses: 3000,
    penalties: 0,
    workHours: 176,
    overtimeHours: 12,
    hireDate: "2021-03-15",
    contractType: "permanent",
    emergencyContact: "محمد الأحمد",
    emergencyPhone: "+966503456789",
  },
  {
    id: "3",
    name: "محمد خالد العتيبي",
    position: "محاسب رئيسي",
    department: "المحاسبة",
    employmentStatus: "active",
    nationalId: "3456789012",
    phone: "+966503456789",
    email: "mohammed@trust-export.com",
    address: "الرياض، حي النرجس",
    salary: 15000,
    bonuses: 2000,
    penalties: 500,
    workHours: 176,
    overtimeHours: 6,
    hireDate: "2021-06-01",
    contractType: "permanent",
    emergencyContact: "نورا العتيبي",
    emergencyPhone: "+966504567890",
  },
]

const sampleAttendance: Attendance[] = [
  {
    id: "1",
    employeeId: "1",
    employeeName: "أحمد محمد الإدريسي",
    date: "2024-01-25",
    checkIn: "08:00",
    checkOut: "17:30",
    workHours: 8.5,
    overtimeHours: 0.5,
    status: "present",
    notes: "",
  },
  {
    id: "2",
    employeeId: "2",
    employeeName: "سارة علي الأحمد",
    date: "2024-01-25",
    checkIn: "08:15",
    checkOut: "17:00",
    workHours: 7.75,
    overtimeHours: 0,
    status: "late",
    notes: "تأخير 15 دقيقة",
  },
]

const samplePayroll: Payroll[] = [
  {
    id: "1",
    employeeId: "1",
    employeeName: "أحمد محمد الإدريسي",
    month: "يناير",
    year: 2024,
    basicSalary: 25000,
    bonuses: 5000,
    overtime: 800,
    deductions: 1000,
    netSalary: 29800,
    status: "paid",
  },
  {
    id: "2",
    employeeId: "2",
    employeeName: "سارة علي الأحمد",
    month: "يناير",
    year: 2024,
    basicSalary: 18000,
    bonuses: 3000,
    overtime: 1200,
    deductions: 500,
    netSalary: 21700,
    status: "pending",
  },
]

export default function HRPage() {
  const [employees, setEmployees] = useState<Employee[]>(sampleEmployees)
  const [attendance, setAttendance] = useState<Attendance[]>(sampleAttendance)
  const [payroll, setPayroll] = useState<Payroll[]>(samplePayroll)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddEmployeeDialogOpen, setIsAddEmployeeDialogOpen] = useState(false)
  const [newEmployee, setNewEmployee] = useState({
    name: "",
    position: "",
    department: "",
    nationalId: "",
    phone: "",
    email: "",
    address: "",
    salary: 0,
    hireDate: "",
    contractType: "permanent" as const,
    emergencyContact: "",
    emergencyPhone: "",
  })

  const filteredEmployees = employees.filter(
    (employee) =>
      employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.department.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddEmployee = () => {
    const employee: Employee = {
      id: Date.now().toString(),
      ...newEmployee,
      employmentStatus: "active",
      bonuses: 0,
      penalties: 0,
      workHours: 0,
      overtimeHours: 0,
    }
    setEmployees([...employees, employee])
    setNewEmployee({
      name: "",
      position: "",
      department: "",
      nationalId: "",
      phone: "",
      email: "",
      address: "",
      salary: 0,
      hireDate: "",
      contractType: "permanent",
      emergencyContact: "",
      emergencyPhone: "",
    })
    setIsAddEmployeeDialogOpen(false)
  }

  const totalEmployees = employees.length
  const activeEmployees = employees.filter((e) => e.employmentStatus === "active").length
  const totalSalaries = employees.reduce((sum, e) => sum + e.salary, 0)
  const totalBonuses = employees.reduce((sum, e) => sum + e.bonuses, 0)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800">نشط</Badge>
      case "inactive":
        return <Badge className="bg-gray-100 text-gray-800">غير نشط</Badge>
      case "on_leave":
        return <Badge className="bg-yellow-100 text-yellow-800">في إجازة</Badge>
      case "terminated":
        return <Badge className="bg-red-100 text-red-800">منتهي الخدمة</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getAttendanceStatusBadge = (status: string) => {
    switch (status) {
      case "present":
        return <Badge className="bg-green-100 text-green-800">حاضر</Badge>
      case "absent":
        return <Badge className="bg-red-100 text-red-800">غائب</Badge>
      case "late":
        return <Badge className="bg-yellow-100 text-yellow-800">متأخر</Badge>
      case "half_day":
        return <Badge className="bg-orange-100 text-orange-800">نصف يوم</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getPayrollStatusBadge = (status: string) => {
    switch (status) {
      case "paid":
        return <Badge className="bg-green-100 text-green-800">مدفوع</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800">معلق</Badge>
      case "cancelled":
        return <Badge className="bg-red-100 text-red-800">ملغي</Badge>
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
                <UserCheck className="h-8 w-8 text-pink-600" />
                إدارة الموارد البشرية
              </h1>
              <p className="text-slate-600 mt-1">إدارة شاملة للموظفين والرواتب والحضور</p>
            </div>
          </div>
          <Dialog open={isAddEmployeeDialogOpen} onOpenChange={setIsAddEmployeeDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-pink-600 hover:bg-pink-700">
                <Plus className="h-4 w-4 mr-2" />
                إضافة موظف جديد
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>إضافة موظف جديد</DialogTitle>
                <DialogDescription>أدخل تفاصيل الموظف الجديد</DialogDescription>
              </DialogHeader>
              <Tabs defaultValue="personal" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="personal">البيانات الشخصية</TabsTrigger>
                  <TabsTrigger value="employment">بيانات التوظيف</TabsTrigger>
                  <TabsTrigger value="emergency">جهة الاتصال الطارئ</TabsTrigger>
                </TabsList>
                <TabsContent value="personal" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">الاسم الكامل</Label>
                      <Input
                        id="name"
                        value={newEmployee.name}
                        onChange={(e) => setNewEmployee({ ...newEmployee, name: e.target.value })}
                        placeholder="أدخل الاسم الكامل"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="nationalId">رقم الهوية الوطنية</Label>
                      <Input
                        id="nationalId"
                        value={newEmployee.nationalId}
                        onChange={(e) => setNewEmployee({ ...newEmployee, nationalId: e.target.value })}
                        placeholder="1234567890"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">رقم الهاتف</Label>
                      <Input
                        id="phone"
                        value={newEmployee.phone}
                        onChange={(e) => setNewEmployee({ ...newEmployee, phone: e.target.value })}
                        placeholder="+966501234567"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">البريد الإلكتروني</Label>
                      <Input
                        id="email"
                        type="email"
                        value={newEmployee.email}
                        onChange={(e) => setNewEmployee({ ...newEmployee, email: e.target.value })}
                        placeholder="example@trust-export.com"
                      />
                    </div>
                    <div className="col-span-2 space-y-2">
                      <Label htmlFor="address">العنوان</Label>
                      <Textarea
                        id="address"
                        value={newEmployee.address}
                        onChange={(e) => setNewEmployee({ ...newEmployee, address: e.target.value })}
                        placeholder="أدخل العنوان الكامل"
                        rows={3}
                      />
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="employment" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="position">المنصب</Label>
                      <Input
                        id="position"
                        value={newEmployee.position}
                        onChange={(e) => setNewEmployee({ ...newEmployee, position: e.target.value })}
                        placeholder="أدخل المنصب"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="department">القسم</Label>
                      <Select onValueChange={(value) => setNewEmployee({ ...newEmployee, department: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="اختر القسم" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="الإدارة العليا">الإدارة العليا</SelectItem>
                          <SelectItem value="المبيعات">المبيعات</SelectItem>
                          <SelectItem value="المحاسبة">المحاسبة</SelectItem>
                          <SelectItem value="المشتريات">المشتريات</SelectItem>
                          <SelectItem value="المخازن">المخازن</SelectItem>
                          <SelectItem value="الشحن">الشحن</SelectItem>
                          <SelectItem value="الموارد البشرية">الموارد البشرية</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="salary">الراتب الأساسي (ر.س)</Label>
                      <Input
                        id="salary"
                        type="number"
                        value={newEmployee.salary}
                        onChange={(e) => setNewEmployee({ ...newEmployee, salary: Number(e.target.value) })}
                        placeholder="0"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="hireDate">تاريخ التوظيف</Label>
                      <Input
                        id="hireDate"
                        type="date"
                        value={newEmployee.hireDate}
                        onChange={(e) => setNewEmployee({ ...newEmployee, hireDate: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contractType">نوع العقد</Label>
                      <Select onValueChange={(value: any) => setNewEmployee({ ...newEmployee, contractType: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="اختر نوع العقد" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="permanent">دائم</SelectItem>
                          <SelectItem value="temporary">مؤقت</SelectItem>
                          <SelectItem value="contract">تعاقد</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="emergency" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="emergencyContact">اسم جهة الاتصال الطارئ</Label>
                      <Input
                        id="emergencyContact"
                        value={newEmployee.emergencyContact}
                        onChange={(e) => setNewEmployee({ ...newEmployee, emergencyContact: e.target.value })}
                        placeholder="أدخل اسم جهة الاتصال"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="emergencyPhone">رقم هاتف الطوارئ</Label>
                      <Input
                        id="emergencyPhone"
                        value={newEmployee.emergencyPhone}
                        onChange={(e) => setNewEmployee({ ...newEmployee, emergencyPhone: e.target.value })}
                        placeholder="+966501234567"
                      />
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
              <div className="flex justify-end gap-2 mt-6">
                <Button variant="outline" onClick={() => setIsAddEmployeeDialogOpen(false)}>
                  إلغاء
                </Button>
                <Button onClick={handleAddEmployee} className="bg-pink-600 hover:bg-pink-700">
                  إضافة الموظف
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
                  <p className="text-sm font-medium text-slate-600">إجمالي الموظفين</p>
                  <p className="text-2xl font-bold text-slate-900">{totalEmployees}</p>
                </div>
                <Users className="h-8 w-8 text-pink-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">الموظفين النشطين</p>
                  <p className="text-2xl font-bold text-green-600">{activeEmployees}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">إجمالي الرواتب</p>
                  <p className="text-2xl font-bold text-blue-600">{totalSalaries.toLocaleString()} ر.س</p>
                </div>
                <DollarSign className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">إجمالي المكافآت</p>
                  <p className="text-2xl font-bold text-purple-600">{totalBonuses.toLocaleString()} ر.س</p>
                </div>
                <Award className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="employees" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="employees">الموظفين</TabsTrigger>
            <TabsTrigger value="attendance">الحضور والانصراف</TabsTrigger>
            <TabsTrigger value="payroll">الرواتب</TabsTrigger>
            <TabsTrigger value="reports">التقارير</TabsTrigger>
          </TabsList>

          <TabsContent value="employees" className="space-y-6">
            {/* Search and Filter */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                    <Input
                      placeholder="البحث في الموظفين (الاسم، المنصب، القسم)"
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

            {/* Employees Table */}
            <Card>
              <CardHeader>
                <CardTitle>قائمة الموظفين</CardTitle>
                <CardDescription>عرض جميع الموظفين مع تفاصيل التوظيف والرواتب</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>الاسم</TableHead>
                      <TableHead>المنصب</TableHead>
                      <TableHead>القسم</TableHead>
                      <TableHead>معلومات الاتصال</TableHead>
                      <TableHead>الراتب الأساسي</TableHead>
                      <TableHead>المكافآت</TableHead>
                      <TableHead>الجزاءات</TableHead>
                      <TableHead>ساعات العمل</TableHead>
                      <TableHead>تاريخ التوظيف</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredEmployees.map((employee) => (
                      <TableRow key={employee.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{employee.name}</p>
                            <p className="text-sm text-slate-500">هوية: {employee.nationalId}</p>
                          </div>
                        </TableCell>
                        <TableCell>{employee.position}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{employee.department}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-sm">
                              <Phone className="h-3 w-3" />
                              {employee.phone}
                            </div>
                            <div className="flex items-center gap-1 text-sm">
                              <Mail className="h-3 w-3" />
                              {employee.email}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{employee.salary.toLocaleString()} ر.س</TableCell>
                        <TableCell className="text-green-600 font-medium">
                          {employee.bonuses.toLocaleString()} ر.س
                        </TableCell>
                        <TableCell className="text-red-600 font-medium">
                          {employee.penalties.toLocaleString()} ر.س
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{employee.workHours} ساعة</p>
                            <p className="text-sm text-orange-600">إضافي: {employee.overtimeHours}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(employee.hireDate).toLocaleDateString("ar-SA")}
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(employee.employmentStatus)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Link href={`/hr/${employee.id}`}>
                              <Button size="sm" variant="outline">
                                عرض
                              </Button>
                            </Link>
                            <Link href={`/hr/${employee.id}/edit`}>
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

          <TabsContent value="attendance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>سجل الحضور والانصراف</CardTitle>
                <CardDescription>تتبع حضور الموظفين وساعات العمل</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>التاريخ</TableHead>
                      <TableHead>اسم الموظف</TableHead>
                      <TableHead>وقت الحضور</TableHead>
                      <TableHead>وقت الانصراف</TableHead>
                      <TableHead>ساعات العمل</TableHead>
                      <TableHead>الساعات الإضافية</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>ملاحظات</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {attendance.map((record) => (
                      <TableRow key={record.id}>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(record.date).toLocaleDateString("ar-SA")}
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{record.employeeName}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {record.checkIn}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {record.checkOut}
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{record.workHours} ساعة</TableCell>
                        <TableCell className="text-orange-600">{record.overtimeHours} ساعة</TableCell>
                        <TableCell>{getAttendanceStatusBadge(record.status)}</TableCell>
                        <TableCell className="max-w-xs truncate">{record.notes || "-"}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Link href={`/hr/${record.employeeId}/edit`}>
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

          <TabsContent value="payroll" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>كشف الرواتب</CardTitle>
                <CardDescription>إدارة رواتب الموظفين والمكافآت والخصومات</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>اسم الموظف</TableHead>
                      <TableHead>الشهر</TableHead>
                      <TableHead>السنة</TableHead>
                      <TableHead>الراتب الأساسي</TableHead>
                      <TableHead>المكافآت</TableHead>
                      <TableHead>الساعات الإضافية</TableHead>
                      <TableHead>الخصومات</TableHead>
                      <TableHead>صافي الراتب</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {payroll.map((record) => (
                      <TableRow key={record.id}>
                        <TableCell className="font-medium">{record.employeeName}</TableCell>
                        <TableCell>{record.month}</TableCell>
                        <TableCell>{record.year}</TableCell>
                        <TableCell>{record.basicSalary.toLocaleString()} ر.س</TableCell>
                        <TableCell className="text-green-600">{record.bonuses.toLocaleString()} ر.س</TableCell>
                        <TableCell className="text-orange-600">{record.overtime.toLocaleString()} ر.س</TableCell>
                        <TableCell className="text-red-600">{record.deductions.toLocaleString()} ر.س</TableCell>
                        <TableCell className="font-bold text-blue-600">
                          {record.netSalary.toLocaleString()} ر.س
                        </TableCell>
                        <TableCell>{getPayrollStatusBadge(record.status)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Link href={`/hr/${record.employeeId}`}>
                              <Button size="sm" variant="outline">
                                عرض
                              </Button>
                            </Link>
                            <Link href={`/hr/${record.employeeId}/edit`}>
                              <Button size="sm" variant="outline">
                                طباعة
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

          <TabsContent value="reports" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>تقرير تكلفة الموظفين</CardTitle>
                  <CardDescription>إجمالي تكاليف الموارد البشرية</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                      <span className="font-medium">إجمالي الرواتب</span>
                      <span className="font-bold text-blue-600">{totalSalaries.toLocaleString()} ر.س</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                      <span className="font-medium">إجمالي المكافآت</span>
                      <span className="font-bold text-green-600">{totalBonuses.toLocaleString()} ر.س</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                      <span className="font-medium">إجمالي التكلفة</span>
                      <span className="font-bold text-purple-600">
                        {(totalSalaries + totalBonuses).toLocaleString()} ر.س
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>إحصائيات الحضور</CardTitle>
                  <CardDescription>معدلات الحضور والغياب</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                      <span className="font-medium">معدل الحضور</span>
                      <span className="font-bold text-green-600">95%</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                      <span className="font-medium">معدل الغياب</span>
                      <span className="font-bold text-red-600">5%</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                      <span className="font-medium">الساعات الإضافية</span>
                      <span className="font-bold text-orange-600">26 ساعة</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
