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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useAuth } from "@/contexts/AuthContext"
import { useLanguage } from "@/contexts/LanguageContext"
import { useData } from "@/contexts/DataContext"
import Header from "@/components/Header"
import FileUpload from "@/components/FileUpload"
import {
  FileText,
  Plus,
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  Trash2,
  MoreVertical,
  ArrowLeft,
  Globe,
  Printer,
  Share2,
  CheckCircle2,
} from "lucide-react"
import Link from "next/link"

interface FileRecord {
  id: string
  name: string
  category: string
  type: string
  size: number
  url: string
  uploadDate: string
  uploadedBy: string
  description?: string
  tags?: string[]
  status: "active" | "archived"
}

const sampleFiles: FileRecord[] = [
  {
    id: "1",
    name: "عقد توريد 2024",
    category: "contracts",
    type: "pdf",
    size: 2500000,
    url: "#",
    uploadDate: "2024-01-15",
    uploadedBy: "أحمد محمد",
    description: "عقد توريد المنتجات الزراعية للربع الأول 2024",
    tags: ["عقود", "توريد", "2024"],
    status: "active",
  },
  {
    id: "2",
    name: "فاتورة ضريبية 001",
    category: "invoices",
    type: "pdf",
    size: 1200000,
    url: "#",
    uploadDate: "2024-01-20",
    uploadedBy: "سارة أحمد",
    description: "فاتورة ضريبية رقم 001 - يناير 2024",
    tags: ["فواتير", "ضرائب"],
    status: "active",
  },
  {
    id: "3",
    name: "شهادة المنشأ",
    category: "certificates",
    type: "pdf",
    size: 800000,
    url: "#",
    uploadDate: "2024-01-22",
    uploadedBy: "محمد علي",
    description: "شهادة منشأ للمنتجات المصدرة",
    tags: ["شهادات", "تصدير"],
    status: "active",
  },
]

export default function FilesPage() {
  const [files, setFiles] = useState<FileRecord[]>(sampleFiles)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCategory, setFilterCategory] = useState<string>("all")
  const [selectedFile, setSelectedFile] = useState<FileRecord | null>(null)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false)

  const { user, hasPermission } = useAuth()
  const { language, toggleLanguage } = useLanguage()
  const { updateData } = useData()

  const categories = [
    { value: "all", label: language === "ar" ? "جميع الفئات" : "All Categories" },
    { value: "contracts", label: language === "ar" ? "العقود" : "Contracts" },
    { value: "invoices", label: language === "ar" ? "الفواتير" : "Invoices" },
    { value: "certificates", label: language === "ar" ? "الشهادات" : "Certificates" },
    { value: "reports", label: language === "ar" ? "التقارير" : "Reports" },
    { value: "other", label: language === "ar" ? "أخرى" : "Other" },
  ]

  const filteredFiles = files.filter((file) => {
    const matchesSearch =
      file.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      file.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      file.tags?.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesCategory = filterCategory === "all" || file.category === filterCategory

    return matchesSearch && matchesCategory
  })

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i]
  }

  const handleDeleteFile = (fileId: string) => {
    if (!hasPermission("delete")) {
      alert(language === "ar" ? "ليس لديك صلاحية للحذف" : "You don't have permission to delete")
      return
    }

    if (confirm(language === "ar" ? "هل أنت متأكد من حذف هذا الملف؟" : "Are you sure you want to delete this file?")) {
      const updatedFiles = files.filter((f) => f.id !== fileId)
      setFiles(updatedFiles)
      updateData("files", updatedFiles)
    }
  }

  const handleViewFile = (file: FileRecord) => {
    setSelectedFile(file)
    setIsViewDialogOpen(true)
  }

  const handlePrintFile = (file: FileRecord) => {
    const printWindow = window.open("", "_blank")
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html dir="${language === "ar" ? "rtl" : "ltr"}" lang="${language === "ar" ? "ar" : "en"}">
        <head>
          <meta charset="UTF-8">
          <title>${language === "ar" ? "طباعة" : "Print"} - ${file.name}</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              padding: 40px;
              direction: ${language === "ar" ? "rtl" : "ltr"};
            }
            .header {
              text-align: center;
              margin-bottom: 40px;
              border-bottom: 2px solid #333;
              padding-bottom: 20px;
            }
            .section {
              margin-bottom: 20px;
            }
            .label {
              font-weight: bold;
              color: #333;
            }
            .value {
              margin-top: 5px;
              color: #666;
            }
            .tags {
              display: flex;
              gap: 10px;
              margin-top: 10px;
            }
            .tag {
              background: #e0e0e0;
              padding: 5px 10px;
              border-radius: 5px;
              font-size: 12px;
            }
            @media print {
              body { padding: 20px; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>${language === "ar" ? "نظام إدارة الملفات" : "File Management System"}</h1>
            <h2>${file.name}</h2>
          </div>
          
          <div class="section">
            <div class="label">${language === "ar" ? "الفئة:" : "Category:"}</div>
            <div class="value">${categories.find((c) => c.value === file.category)?.label}</div>
          </div>
          
          <div class="section">
            <div class="label">${language === "ar" ? "نوع الملف:" : "File Type:"}</div>
            <div class="value">${file.type.toUpperCase()}</div>
          </div>
          
          <div class="section">
            <div class="label">${language === "ar" ? "حجم الملف:" : "File Size:"}</div>
            <div class="value">${formatFileSize(file.size)}</div>
          </div>
          
          <div class="section">
            <div class="label">${language === "ar" ? "تاريخ الرفع:" : "Upload Date:"}</div>
            <div class="value">${new Date(file.uploadDate).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US")}</div>
          </div>
          
          <div class="section">
            <div class="label">${language === "ar" ? "رفع بواسطة:" : "Uploaded By:"}</div>
            <div class="value">${file.uploadedBy}</div>
          </div>
          
          ${
            file.description
              ? `
          <div class="section">
            <div class="label">${language === "ar" ? "الوصف:" : "Description:"}</div>
            <div class="value">${file.description}</div>
          </div>
          `
              : ""
          }
          
          ${
            file.tags && file.tags.length > 0
              ? `
          <div class="section">
            <div class="label">${language === "ar" ? "الوسوم:" : "Tags:"}</div>
            <div class="tags">
              ${file.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
            </div>
          </div>
          `
              : ""
          }
          
          <div class="section" style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd;">
            <div class="label">${language === "ar" ? "تاريخ الطباعة:" : "Print Date:"}</div>
            <div class="value">${new Date().toLocaleString(language === "ar" ? "ar-SA" : "en-US")}</div>
          </div>
        </body>
        </html>
      `)
      printWindow.document.close()
      printWindow.print()
    }
  }

  const handleExportFileInfo = (file: FileRecord) => {
    const fileInfo = {
      ...file,
      exportedAt: new Date().toISOString(),
      exportedBy: user?.username,
    }

    const blob = new Blob([JSON.stringify(fileInfo, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${file.name}_info.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const totalFiles = files.length
  const totalSize = files.reduce((sum, file) => sum + file.size, 0)
  const activeFiles = files.filter((f) => f.status === "active").length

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
                <FileText className="h-8 w-8 text-blue-600" />
                {language === "ar" ? "إدارة الملفات" : "File Management"}
              </h1>
              <p className="text-slate-600 mt-1">
                {language === "ar"
                  ? "إدارة وتنظيم جميع ملفات ووثائق النظام"
                  : "Manage and organize all system files and documents"}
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
            {hasPermission("write") && (
              <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <Plus className="h-4 w-4 mr-2" />
                    {language === "ar" ? "رفع ملف جديد" : "Upload New File"}
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>{language === "ar" ? "رفع ملف جديد" : "Upload New File"}</DialogTitle>
                    <DialogDescription>
                      {language === "ar" ? "اختر الملفات للرفع وإدارتها" : "Select files to upload and manage"}
                    </DialogDescription>
                  </DialogHeader>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>{language === "ar" ? "الفئة" : "Category"}</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder={language === "ar" ? "اختر الفئة" : "Select Category"} />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.slice(1).map((cat) => (
                            <SelectItem key={cat.value} value={cat.value}>
                              {cat.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <FileUpload
                      onFilesChange={(uploadedFiles) => {
                        const newFiles = uploadedFiles.map((file: any) => ({
                          id: Date.now().toString() + Math.random(),
                          name: file.name,
                          category: "other",
                          type: file.name.split(".").pop() || "unknown",
                          size: file.size,
                          url: file.url || "#",
                          uploadDate: new Date().toISOString().split("T")[0],
                          uploadedBy: user?.username || "Unknown",
                          status: "active" as const,
                        }))

                        setFiles([...files, ...newFiles])
                        updateData("files", [...files, ...newFiles])
                        setIsUploadDialogOpen(false)
                      }}
                      maxFiles={10}
                      maxSize={50}
                    />
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-100">
                    {language === "ar" ? "إجمالي الملفات" : "Total Files"}
                  </p>
                  <p className="text-2xl font-bold">{totalFiles}</p>
                </div>
                <FileText className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-100">
                    {language === "ar" ? "الملفات النشطة" : "Active Files"}
                  </p>
                  <p className="text-2xl font-bold">{activeFiles}</p>
                </div>
                <CheckCircle2 className="h-8 w-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-purple-100">
                    {language === "ar" ? "المساحة المستخدمة" : "Storage Used"}
                  </p>
                  <p className="text-2xl font-bold">{formatFileSize(totalSize)}</p>
                </div>
                <Download className="h-8 w-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                <Input
                  placeholder={
                    language === "ar"
                      ? "البحث في الملفات (الاسم، الوصف، الوسوم)"
                      : "Search files (name, description, tags)"
                  }
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="w-64">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      {cat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                {language === "ar" ? "تصفية متقدمة" : "Advanced Filter"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Files Table */}
        <Card>
          <CardHeader>
            <CardTitle>{language === "ar" ? "قائمة الملفات" : "File List"}</CardTitle>
            <CardDescription>
              {language === "ar" ? "عرض وإدارة جميع الملفات المرفوعة" : "View and manage all uploaded files"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{language === "ar" ? "اسم الملف" : "File Name"}</TableHead>
                    <TableHead>{language === "ar" ? "الفئة" : "Category"}</TableHead>
                    <TableHead>{language === "ar" ? "النوع" : "Type"}</TableHead>
                    <TableHead>{language === "ar" ? "الحجم" : "Size"}</TableHead>
                    <TableHead>{language === "ar" ? "تاريخ الرفع" : "Upload Date"}</TableHead>
                    <TableHead>{language === "ar" ? "رفع بواسطة" : "Uploaded By"}</TableHead>
                    <TableHead>{language === "ar" ? "الحالة" : "Status"}</TableHead>
                    <TableHead>{language === "ar" ? "الإجراءات" : "Actions"}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredFiles.map((file) => (
                    <TableRow key={file.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{file.name}</p>
                          {file.description && <p className="text-sm text-slate-500">{file.description}</p>}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{categories.find((c) => c.value === file.category)?.label}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge>{file.type.toUpperCase()}</Badge>
                      </TableCell>
                      <TableCell>{formatFileSize(file.size)}</TableCell>
                      <TableCell>
                        {new Date(file.uploadDate).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US")}
                      </TableCell>
                      <TableCell>{file.uploadedBy}</TableCell>
                      <TableCell>
                        <Badge variant={file.status === "active" ? "default" : "secondary"}>
                          {file.status === "active"
                            ? language === "ar"
                              ? "نشط"
                              : "Active"
                            : language === "ar"
                              ? "أرشيف"
                              : "Archived"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>{language === "ar" ? "الإجراءات" : "Actions"}</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => handleViewFile(file)}>
                              <Eye className="h-4 w-4 mr-2" />
                              {language === "ar" ? "عرض" : "View"}
                            </DropdownMenuItem>
                            {hasPermission("write") && (
                              <DropdownMenuItem>
                                <Edit className="h-4 w-4 mr-2" />
                                {language === "ar" ? "تعديل" : "Edit"}
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem onClick={() => handlePrintFile(file)}>
                              <Printer className="h-4 w-4 mr-2" />
                              {language === "ar" ? "طباعة" : "Print"}
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleExportFileInfo(file)}>
                              <Share2 className="h-4 w-4 mr-2" />
                              {language === "ar" ? "تصدير معلومات" : "Export Info"}
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Download className="h-4 w-4 mr-2" />
                              {language === "ar" ? "تحميل" : "Download"}
                            </DropdownMenuItem>
                            {hasPermission("delete") && (
                              <>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={() => handleDeleteFile(file.id)} className="text-red-600">
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  {language === "ar" ? "حذف" : "Delete"}
                                </DropdownMenuItem>
                              </>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* View File Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>{language === "ar" ? "معاينة الملف" : "File Preview"}</DialogTitle>
            </DialogHeader>
            {selectedFile && (
              <div className="space-y-6">
                <div className="bg-slate-50 p-6 rounded-lg">
                  <h3 className="font-semibold text-lg mb-4">{selectedFile.name}</h3>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium text-slate-600">
                        {language === "ar" ? "الفئة" : "Category"}
                      </Label>
                      <p className="text-sm mt-1">{categories.find((c) => c.value === selectedFile.category)?.label}</p>
                    </div>

                    <div>
                      <Label className="text-sm font-medium text-slate-600">
                        {language === "ar" ? "نوع الملف" : "File Type"}
                      </Label>
                      <p className="text-sm mt-1">{selectedFile.type.toUpperCase()}</p>
                    </div>

                    <div>
                      <Label className="text-sm font-medium text-slate-600">
                        {language === "ar" ? "حجم الملف" : "File Size"}
                      </Label>
                      <p className="text-sm mt-1">{formatFileSize(selectedFile.size)}</p>
                    </div>

                    <div>
                      <Label className="text-sm font-medium text-slate-600">
                        {language === "ar" ? "تاريخ الرفع" : "Upload Date"}
                      </Label>
                      <p className="text-sm mt-1">
                        {new Date(selectedFile.uploadDate).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US")}
                      </p>
                    </div>

                    <div>
                      <Label className="text-sm font-medium text-slate-600">
                        {language === "ar" ? "رفع بواسطة" : "Uploaded By"}
                      </Label>
                      <p className="text-sm mt-1">{selectedFile.uploadedBy}</p>
                    </div>

                    <div>
                      <Label className="text-sm font-medium text-slate-600">
                        {language === "ar" ? "الحالة" : "Status"}
                      </Label>
                      <p className="text-sm mt-1">
                        <Badge variant={selectedFile.status === "active" ? "default" : "secondary"}>
                          {selectedFile.status === "active"
                            ? language === "ar"
                              ? "نشط"
                              : "Active"
                            : language === "ar"
                              ? "أرشيف"
                              : "Archived"}
                        </Badge>
                      </p>
                    </div>
                  </div>

                  {selectedFile.description && (
                    <div className="mt-4">
                      <Label className="text-sm font-medium text-slate-600">
                        {language === "ar" ? "الوصف" : "Description"}
                      </Label>
                      <p className="text-sm mt-1">{selectedFile.description}</p>
                    </div>
                  )}

                  {selectedFile.tags && selectedFile.tags.length > 0 && (
                    <div className="mt-4">
                      <Label className="text-sm font-medium text-slate-600">
                        {language === "ar" ? "الوسوم" : "Tags"}
                      </Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {selectedFile.tags.map((tag, index) => (
                          <Badge key={index} variant="outline">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => handlePrintFile(selectedFile)}>
                    <Printer className="h-4 w-4 mr-2" />
                    {language === "ar" ? "طباعة" : "Print"}
                  </Button>
                  <Button variant="outline" onClick={() => handleExportFileInfo(selectedFile)}>
                    <Share2 className="h-4 w-4 mr-2" />
                    {language === "ar" ? "تصدير" : "Export"}
                  </Button>
                  <Button>
                    <Download className="h-4 w-4 mr-2" />
                    {language === "ar" ? "تحميل" : "Download"}
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </main>
    </div>
  )
}
