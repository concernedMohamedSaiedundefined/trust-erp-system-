"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/AuthContext"
import { useLanguage } from "@/contexts/LanguageContext"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import Header from "@/components/Header"
import {
  Users,
  Plus,
  Edit,
  Trash2,
  Shield,
  UserIcon,
  Mail,
  Phone,
  Building2,
  CheckCircle2,
  XCircle,
  Clock,
  Key,
  Search,
  Download,
  RefreshCw,
} from "lucide-react"
import { useRouter } from "next/navigation"

interface User {
  id: string
  username: string
  password: string
  email: string
  phone: string
  fullName: string
  role: "admin" | "manager" | "editor" | "viewer"
  department: string
  position: string
  permissions: {
    customers: { read: boolean; write: boolean; delete: boolean }
    suppliers: { read: boolean; write: boolean; delete: boolean }
    products: { read: boolean; write: boolean; delete: boolean }
    sales: { read: boolean; write: boolean; delete: boolean }
    purchases: { read: boolean; write: boolean; delete: boolean }
    warehouses: { read: boolean; write: boolean; delete: boolean }
    finance: { read: boolean; write: boolean; delete: boolean }
    reports: { read: boolean; write: boolean; delete: boolean }
    settings: { read: boolean; write: boolean; delete: boolean }
  }
  isActive: boolean
  isOnline: boolean
  lastSeen: string
  createdAt: string
  lastLogin: string
}

const defaultPermissions = {
  customers: { read: true, write: false, delete: false },
  suppliers: { read: true, write: false, delete: false },
  products: { read: true, write: false, delete: false },
  sales: { read: true, write: false, delete: false },
  purchases: { read: true, write: false, delete: false },
  warehouses: { read: true, write: false, delete: false },
  finance: { read: false, write: false, delete: false },
  reports: { read: true, write: false, delete: false },
  settings: { read: false, write: false, delete: false },
}

const rolePermissions = {
  admin: {
    customers: { read: true, write: true, delete: true },
    suppliers: { read: true, write: true, delete: true },
    products: { read: true, write: true, delete: true },
    sales: { read: true, write: true, delete: true },
    purchases: { read: true, write: true, delete: true },
    warehouses: { read: true, write: true, delete: true },
    finance: { read: true, write: true, delete: true },
    reports: { read: true, write: true, delete: true },
    settings: { read: true, write: true, delete: true },
  },
  manager: {
    customers: { read: true, write: true, delete: true },
    suppliers: { read: true, write: true, delete: true },
    products: { read: true, write: true, delete: true },
    sales: { read: true, write: true, delete: true },
    purchases: { read: true, write: true, delete: true },
    warehouses: { read: true, write: true, delete: false },
    finance: { read: true, write: true, delete: false },
    reports: { read: true, write: false, delete: false },
    settings: { read: true, write: false, delete: false },
  },
  editor: {
    customers: { read: true, write: true, delete: false },
    suppliers: { read: true, write: true, delete: false },
    products: { read: true, write: true, delete: false },
    sales: { read: true, write: true, delete: false },
    purchases: { read: true, write: true, delete: false },
    warehouses: { read: true, write: false, delete: false },
    finance: { read: true, write: false, delete: false },
    reports: { read: true, write: false, delete: false },
    settings: { read: false, write: false, delete: false },
  },
  viewer: {
    customers: { read: true, write: false, delete: false },
    suppliers: { read: true, write: false, delete: false },
    products: { read: true, write: false, delete: false },
    sales: { read: true, write: false, delete: false },
    purchases: { read: true, write: false, delete: false },
    warehouses: { read: true, write: false, delete: false },
    finance: { read: false, write: false, delete: false },
    reports: { read: true, write: false, delete: false },
    settings: { read: false, write: false, delete: false },
  },
}

export default function UsersPage() {
  const { user: currentUser } = useAuth()
  const { language, t } = useLanguage()
  const router = useRouter()

  const [users, setUsers] = useState<User[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [filterRole, setFilterRole] = useState<string>("all")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const [formData, setFormData] = useState<User>({
    id: "",
    username: "",
    password: "",
    email: "",
    phone: "",
    fullName: "",
    role: "viewer",
    department: "",
    position: "",
    permissions: defaultPermissions,
    isActive: true,
    isOnline: false,
    lastSeen: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    lastLogin: "",
  })

  useEffect(() => {
    if (currentUser?.role !== "admin") {
      router.push("/")
      return
    }

    loadUsers()
    // Simulate real-time updates every 30 seconds
    const interval = setInterval(() => {
      updateOnlineStatus()
    }, 30000)

    return () => clearInterval(interval)
  }, [currentUser, router])

  const loadUsers = () => {
    const savedUsers = localStorage.getItem("trust_users")
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers))
    } else {
      // Initialize with default users
      const defaultUsers: User[] = [
        {
          id: "1",
          username: "admin",
          password: "123456",
          email: "admin@trust-export.com",
          phone: "+966501234567",
          fullName: "أحمد محمد الإدريسي",
          role: "admin",
          department: "الإدارة العليا",
          position: "مدير عام",
          permissions: rolePermissions.admin,
          isActive: true,
          isOnline: true,
          lastSeen: new Date().toISOString(),
          createdAt: "2024-01-01T00:00:00.000Z",
          lastLogin: new Date().toISOString(),
        },
        {
          id: "2",
          username: "manager",
          password: "123456",
          email: "manager@trust-export.com",
          phone: "+966502345678",
          fullName: "سارة علي الأحمد",
          role: "manager",
          department: "المبيعات",
          position: "مدير المبيعات",
          permissions: rolePermissions.manager,
          isActive: true,
          isOnline: false,
          lastSeen: new Date(Date.now() - 3600000).toISOString(),
          createdAt: "2024-01-02T00:00:00.000Z",
          lastLogin: new Date(Date.now() - 3600000).toISOString(),
        },
        {
          id: "3",
          username: "editor",
          password: "123456",
          email: "editor@trust-export.com",
          phone: "+966503456789",
          fullName: "محمد خالد العتيبي",
          role: "editor",
          department: "المحاسبة",
          position: "محاسب",
          permissions: rolePermissions.editor,
          isActive: true,
          isOnline: false,
          lastSeen: new Date(Date.now() - 7200000).toISOString(),
          createdAt: "2024-01-03T00:00:00.000Z",
          lastLogin: new Date(Date.now() - 7200000).toISOString(),
        },
      ]
      setUsers(defaultUsers)
      localStorage.setItem("trust_users", JSON.stringify(defaultUsers))
    }
  }

  const updateOnlineStatus = () => {
    const currentUserData = localStorage.getItem("trust_user")
    if (currentUserData) {
      const currentUserInfo = JSON.parse(currentUserData)
      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentUserInfo.id ? { ...u, isOnline: true, lastSeen: new Date().toISOString() } : u,
        ),
      )
    }
  }

  const saveUsers = (updatedUsers: User[]) => {
    setUsers(updatedUsers)
    localStorage.setItem("trust_users", JSON.stringify(updatedUsers))
  }

  const handleAddUser = () => {
    setEditingUser(null)
    setFormData({
      id: "",
      username: "",
      password: "",
      email: "",
      phone: "",
      fullName: "",
      role: "viewer",
      department: "",
      position: "",
      permissions: defaultPermissions,
      isActive: true,
      isOnline: false,
      lastSeen: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      lastLogin: "",
    })
    setIsDialogOpen(true)
  }

  const handleEditUser = (user: User) => {
    setEditingUser(user)
    setFormData(user)
    setIsDialogOpen(true)
  }

  const handleDeleteUser = (userId: string) => {
    if (userId === currentUser?.id) {
      setMessage({
        type: "error",
        text: language === "ar" ? "لا يمكن حذف حسابك الحالي" : "Cannot delete your own account",
      })
      return
    }

    if (
      confirm(language === "ar" ? "هل أنت متأكد من حذف هذا المستخدم؟" : "Are you sure you want to delete this user?")
    ) {
      const updatedUsers = users.filter((u) => u.id !== userId)
      saveUsers(updatedUsers)
      setMessage({
        type: "success",
        text: language === "ar" ? "تم حذف المستخدم بنجاح" : "User deleted successfully",
      })
      setTimeout(() => setMessage(null), 3000)
    }
  }

  const handleSaveUser = () => {
    if (!formData.username || !formData.email || !formData.fullName) {
      setMessage({
        type: "error",
        text: language === "ar" ? "يرجى ملء جميع الحقول المطلوبة" : "Please fill all required fields",
      })
      return
    }

    if (!editingUser && !formData.password) {
      setMessage({
        type: "error",
        text: language === "ar" ? "يرجى إدخال كلمة المرور" : "Please enter a password",
      })
      return
    }

    // Check if username already exists (for new users)
    if (!editingUser && users.some((u) => u.username === formData.username)) {
      setMessage({
        type: "error",
        text: language === "ar" ? "اسم المستخدم موجود بالفعل" : "Username already exists",
      })
      return
    }

    if (editingUser) {
      // Update existing user
      const updatedUsers = users.map((u) => (u.id === editingUser.id ? { ...formData, id: editingUser.id } : u))
      saveUsers(updatedUsers)
      setMessage({
        type: "success",
        text: language === "ar" ? "تم تحديث المستخدم بنجاح" : "User updated successfully",
      })
    } else {
      // Add new user
      if (users.length >= 10) {
        setMessage({
          type: "error",
          text: language === "ar" ? "الحد الأقصى 10 مستخدمين" : "Maximum 10 users allowed",
        })
        return
      }

      const newUser: User = {
        ...formData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      }
      saveUsers([...users, newUser])
      setMessage({
        type: "success",
        text: language === "ar" ? "تم إضافة المستخدم بنجاح" : "User added successfully",
      })
    }

    setIsDialogOpen(false)
    setTimeout(() => setMessage(null), 3000)
  }

  const handleRoleChange = (role: "admin" | "manager" | "editor" | "viewer") => {
    setFormData({
      ...formData,
      role,
      permissions: rolePermissions[role],
    })
  }

  const handleToggleActive = (userId: string) => {
    const updatedUsers = users.map((u) => (u.id === userId ? { ...u, isActive: !u.isActive } : u))
    saveUsers(updatedUsers)
  }

  const handleExportUsers = () => {
    const dataStr = JSON.stringify(users, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `trust-users-${new Date().toISOString().split("T")[0]}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesRole = filterRole === "all" || user.role === filterRole
    const matchesStatus = filterStatus === "all" || (filterStatus === "active" ? user.isActive : !user.isActive)

    return matchesSearch && matchesRole && matchesStatus
  })

  if (currentUser?.role !== "admin") {
    return null
  }

  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 ${language === "ar" ? "rtl" : "ltr"}`}
    >
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-800 mb-2 flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl">
                <Users className="h-6 w-6 text-white" />
              </div>
              {language === "ar" ? "إدارة المستخدمين" : "User Management"}
            </h1>
            <p className="text-slate-600">
              {language === "ar"
                ? `${users.length} من 10 مستخدمين | يدعم التسجيل المتزامن للبيانات`
                : `${users.length} of 10 users | Supports concurrent data entry`}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleExportUsers}>
              <Download className="h-4 w-4 mr-2" />
              {language === "ar" ? "تصدير" : "Export"}
            </Button>
            <Button variant="outline" size="sm" onClick={loadUsers}>
              <RefreshCw className="h-4 w-4 mr-2" />
              {language === "ar" ? "تحديث" : "Refresh"}
            </Button>
            <Button
              onClick={handleAddUser}
              className="bg-gradient-to-r from-blue-600 to-cyan-600"
              disabled={users.length >= 10}
            >
              <Plus className="h-4 w-4 mr-2" />
              {language === "ar" ? "إضافة مستخدم" : "Add User"}
            </Button>
          </div>
        </div>

        {message && (
          <Alert
            className={`mb-6 ${message.type === "success" ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"}`}
          >
            {message.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 text-green-600" />
            ) : (
              <XCircle className="h-4 w-4 text-red-600" />
            )}
            <AlertDescription className={message.type === "success" ? "text-green-800" : "text-red-800"}>
              {message.text}
            </AlertDescription>
          </Alert>
        )}

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                <Input
                  placeholder={language === "ar" ? "البحث..." : "Search..."}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              <Select value={filterRole} onValueChange={setFilterRole}>
                <SelectTrigger>
                  <SelectValue placeholder={language === "ar" ? "الدور الوظيفي" : "Role"} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{language === "ar" ? "جميع الأدوار" : "All Roles"}</SelectItem>
                  <SelectItem value="admin">{language === "ar" ? "مدير" : "Admin"}</SelectItem>
                  <SelectItem value="manager">{language === "ar" ? "مدير قسم" : "Manager"}</SelectItem>
                  <SelectItem value="editor">{language === "ar" ? "محرر" : "Editor"}</SelectItem>
                  <SelectItem value="viewer">{language === "ar" ? "مشاهد" : "Viewer"}</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger>
                  <SelectValue placeholder={language === "ar" ? "الحالة" : "Status"} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{language === "ar" ? "جميع الحالات" : "All Status"}</SelectItem>
                  <SelectItem value="active">{language === "ar" ? "نشط" : "Active"}</SelectItem>
                  <SelectItem value="inactive">{language === "ar" ? "غير نشط" : "Inactive"}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Users Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUsers.map((user) => (
            <Card key={user.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        {user.fullName.charAt(0)}
                      </div>
                      {user.isOnline && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                      )}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{user.fullName}</CardTitle>
                      <p className="text-sm text-slate-500">@{user.username}</p>
                    </div>
                  </div>
                  <Badge
                    variant={user.role === "admin" ? "default" : user.role === "manager" ? "secondary" : "outline"}
                  >
                    {user.role === "admin"
                      ? language === "ar"
                        ? "مدير"
                        : "Admin"
                      : user.role === "manager"
                        ? language === "ar"
                          ? "مدير قسم"
                          : "Manager"
                        : user.role === "editor"
                          ? language === "ar"
                            ? "محرر"
                            : "Editor"
                          : language === "ar"
                            ? "مشاهد"
                            : "Viewer"}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Mail className="h-4 w-4" />
                  <span>{user.email}</span>
                </div>

                {user.phone && (
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Phone className="h-4 w-4" />
                    <span>{user.phone}</span>
                  </div>
                )}

                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Building2 className="h-4 w-4" />
                  <span>{user.department || language === "ar" ? "غير محدد" : "Not specified"}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Clock className="h-4 w-4" />
                  <span>
                    {user.isOnline
                      ? language === "ar"
                        ? "متصل الآن"
                        : "Online now"
                      : `${language === "ar" ? "آخر ظهور" : "Last seen"}: ${new Date(user.lastSeen).toLocaleString(language === "ar" ? "ar-SA" : "en-US")}`}
                  </span>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <Badge variant={user.isActive ? "default" : "secondary"} className="bg-transparent">
                    {user.isActive ? (
                      <>
                        <CheckCircle2 className="h-3 w-3 mr-1" />
                        {language === "ar" ? "نشط" : "Active"}
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3 w-3 mr-1" />
                        {language === "ar" ? "غير نشط" : "Inactive"}
                      </>
                    )}
                  </Badge>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleEditUser(user)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    {user.id !== currentUser?.id && (
                      <Button variant="outline" size="sm" onClick={() => handleDeleteUser(user.id)}>
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Add/Edit User Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className={`max-w-4xl max-h-[90vh] overflow-y-auto ${language === "ar" ? "rtl" : "ltr"}`}>
            <DialogHeader>
              <DialogTitle className="text-2xl">
                {editingUser
                  ? language === "ar"
                    ? "تعديل المستخدم"
                    : "Edit User"
                  : language === "ar"
                    ? "إضافة مستخدم جديد"
                    : "Add New User"}
              </DialogTitle>
              <DialogDescription>
                {language === "ar" ? "يرجى ملء جميع المعلومات المطلوبة" : "Please fill in all required information"}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6">
              {/* Basic Information */}
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <UserIcon className="h-5 w-5 text-blue-600" />
                  {language === "ar" ? "المعلومات الأساسية" : "Basic Information"}
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">
                      {language === "ar" ? "الاسم الكامل" : "Full Name"} <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder={language === "ar" ? "الاسم الكامل" : "Full name"}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="username">
                      {language === "ar" ? "اسم المستخدم" : "Username"} <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="username"
                      value={formData.username}
                      onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                      placeholder={language === "ar" ? "اسم المستخدم" : "Username"}
                      disabled={!!editingUser}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">
                      {language === "ar" ? "البريد الإلكتروني" : "Email"} <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={language === "ar" ? "البريد الإلكتروني" : "Email"}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">{language === "ar" ? "رقم الهاتف" : "Phone"}</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder={language === "ar" ? "رقم الهاتف" : "Phone"}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="department">{language === "ar" ? "القسم" : "Department"}</Label>
                    <Input
                      id="department"
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      placeholder={language === "ar" ? "القسم" : "Department"}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="position">{language === "ar" ? "المنصب" : "Position"}</Label>
                    <Input
                      id="position"
                      value={formData.position}
                      onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                      placeholder={language === "ar" ? "المنصب" : "Position"}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Security */}
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Key className="h-5 w-5 text-red-600" />
                  {language === "ar" ? "الأمان" : "Security"}
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="password">
                      {language === "ar" ? "كلمة المرور" : "Password"}
                      {!editingUser && <span className="text-red-500">*</span>}
                    </Label>
                    <Input
                      id="password"
                      type="password"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      placeholder={
                        editingUser
                          ? language === "ar"
                            ? "اتركه فارغاً للإبقاء على كلمة المرور الحالية"
                            : "Leave blank to keep current password"
                          : language === "ar"
                            ? "كلمة المرور"
                            : "Password"
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="role">{language === "ar" ? "الدور الوظيفي" : "Role"}</Label>
                    <Select value={formData.role} onValueChange={handleRoleChange}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="admin">{language === "ar" ? "مدير" : "Admin"}</SelectItem>
                        <SelectItem value="manager">{language === "ar" ? "مدير قسم" : "Manager"}</SelectItem>
                        <SelectItem value="editor">{language === "ar" ? "محرر" : "Editor"}</SelectItem>
                        <SelectItem value="viewer">{language === "ar" ? "مشاهد" : "Viewer"}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-4">
                  <Checkbox
                    id="isActive"
                    checked={formData.isActive}
                    onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked as boolean })}
                  />
                  <Label htmlFor="isActive" className="cursor-pointer">
                    {language === "ar" ? "الحساب نشط" : "Account Active"}
                  </Label>
                </div>
              </div>

              <Separator />

              {/* Permissions */}
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Shield className="h-5 w-5 text-green-600" />
                  {language === "ar" ? "الصلاحيات" : "Permissions"}
                </h3>
                <div className="space-y-4">
                  {Object.entries(formData.permissions).map(([module, perms]) => (
                    <div key={module} className="p-4 border rounded-lg">
                      <h4 className="font-semibold mb-3 capitalize">
                        {language === "ar"
                          ? module === "customers"
                            ? "العملاء"
                            : module === "suppliers"
                              ? "الموردين"
                              : module === "products"
                                ? "المنتجات"
                                : module === "sales"
                                  ? "المبيعات"
                                  : module === "purchases"
                                    ? "المشتريات"
                                    : module === "warehouses"
                                      ? "المخازن"
                                      : module === "finance"
                                        ? "المالية"
                                        : module === "reports"
                                          ? "التقارير"
                                          : "الإعدادات"
                          : module}
                      </h4>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="flex items-center gap-2">
                          <Checkbox
                            id={`${module}-read`}
                            checked={perms.read}
                            onCheckedChange={(checked) =>
                              setFormData({
                                ...formData,
                                permissions: {
                                  ...formData.permissions,
                                  [module]: { ...perms, read: checked as boolean },
                                },
                              })
                            }
                          />
                          <Label htmlFor={`${module}-read`} className="cursor-pointer">
                            {language === "ar" ? "قراءة" : "Read"}
                          </Label>
                        </div>

                        <div className="flex items-center gap-2">
                          <Checkbox
                            id={`${module}-write`}
                            checked={perms.write}
                            onCheckedChange={(checked) =>
                              setFormData({
                                ...formData,
                                permissions: {
                                  ...formData.permissions,
                                  [module]: { ...perms, write: checked as boolean },
                                },
                              })
                            }
                          />
                          <Label htmlFor={`${module}-write`} className="cursor-pointer">
                            {language === "ar" ? "كتابة" : "Write"}
                          </Label>
                        </div>

                        <div className="flex items-center gap-2">
                          <Checkbox
                            id={`${module}-delete`}
                            checked={perms.delete}
                            onCheckedChange={(checked) =>
                              setFormData({
                                ...formData,
                                permissions: {
                                  ...formData.permissions,
                                  [module]: { ...perms, delete: checked as boolean },
                                },
                              })
                            }
                          />
                          <Label htmlFor={`${module}-delete`} className="cursor-pointer">
                            {language === "ar" ? "حذف" : "Delete"}
                          </Label>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  {language === "ar" ? "إلغاء" : "Cancel"}
                </Button>
                <Button onClick={handleSaveUser} className="bg-gradient-to-r from-blue-600 to-cyan-600">
                  {editingUser
                    ? language === "ar"
                      ? "حفظ التعديلات"
                      : "Save Changes"
                    : language === "ar"
                      ? "إضافة المستخدم"
                      : "Add User"}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  )
}
