"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { useLanguage } from "@/contexts/LanguageContext"
import { Download, FileText, Table, AlertCircle, CheckCircle } from "lucide-react"

interface ExportDialogProps {
  data: any[]
  filename: string
  title?: string
}

export default function ExportDialog({ data, filename, title }: ExportDialogProps) {
  const [format, setFormat] = useState<"csv" | "excel" | "pdf">("csv")
  const [isExporting, setIsExporting] = useState(false)
  const [exportSuccess, setExportSuccess] = useState(false)
  const { language } = useLanguage()

  const exportData = async () => {
    if (!data || data.length === 0) {
      alert(language === "ar" ? "لا توجد بيانات للتصدير" : "No data to export")
      return
    }

    setIsExporting(true)
    setExportSuccess(false)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000)) // Simulate processing

      if (format === "csv") {
        exportToCSV()
      } else if (format === "excel") {
        exportToExcel()
      } else if (format === "pdf") {
        exportToPDF()
      }

      setExportSuccess(true)
      setTimeout(() => setExportSuccess(false), 3000)
    } catch (error) {
      console.error("Export error:", error)
      alert(language === "ar" ? "حدث خطأ أثناء التصدير" : "Export error occurred")
    } finally {
      setIsExporting(false)
    }
  }

  const exportToCSV = () => {
    const headers = Object.keys(data[0])
    const csvContent = [
      headers.join(","),
      ...data.map((row) =>
        headers
          .map((header) => {
            const value = String(row[header] || "")
            return value.includes(",") || value.includes('"') || value.includes("\n")
              ? `"${value.replace(/"/g, '""')}"`
              : value
          })
          .join(","),
      ),
    ].join("\n")

    const BOM = "\uFEFF"
    const blob = new Blob([BOM + csvContent], { type: "text/csv;charset=utf-8;" })
    downloadFile(blob, `${filename}_${getCurrentDate()}.csv`)
  }

  const exportToExcel = () => {
    const headers = Object.keys(data[0])
    const excelContent = [
      headers.join("\t"),
      ...data.map((row) => headers.map((header) => String(row[header] || "")).join("\t")),
    ].join("\n")

    const BOM = "\uFEFF"
    const blob = new Blob([BOM + excelContent], {
      type: "application/vnd.ms-excel;charset=utf-8;",
    })
    downloadFile(blob, `${filename}_${getCurrentDate()}.xls`)
  }

  const exportToPDF = () => {
    const headers = Object.keys(data[0])
    const htmlContent = `
      <!DOCTYPE html>
      <html dir="${language === "ar" ? "rtl" : "ltr"}" lang="${language === "ar" ? "ar" : "en"}">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title || filename}</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap');
          
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          body { 
            font-family: 'Cairo', Arial, sans-serif;
            margin: 20px;
            direction: ${language === "ar" ? "rtl" : "ltr"};
            background: white;
            color: #333;
            line-height: 1.6;
          }
          
          .header {
            text-align: center;
            margin-bottom: 30px;
            padding: 20px;
            border-bottom: 3px solid #e11d48;
          }
          
          .header h1 { 
            color: #e11d48;
            font-size: 28px;
            font-weight: 700;
            margin-bottom: 10px;
          }
          
          .header .subtitle {
            color: #666;
            font-size: 14px;
          }
          
          .info-section {
            display: flex;
            justify-content: space-between;
            margin-bottom: 20px;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 8px;
          }
          
          .info-item {
            font-size: 14px;
          }
          
          .info-label {
            font-weight: 600;
            color: #374151;
          }
          
          table { 
            width: 100%; 
            border-collapse: collapse; 
            margin: 20px 0;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            border-radius: 8px;
            overflow: hidden;
          }
          
          th, td { 
            border: 1px solid #e5e7eb; 
            padding: 12px 8px; 
            text-align: ${language === "ar" ? "right" : "left"};
            font-size: 13px;
          }
          
          th { 
            background: linear-gradient(135deg, #e11d48, #be185d);
            color: white;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }
          
          tr:nth-child(even) { 
            background-color: #f9fafb; 
          }
          
          tr:hover {
            background-color: #f3f4f6;
          }
          
          .footer {
            margin-top: 40px;
            padding: 20px;
            text-align: center;
            border-top: 2px solid #e5e7eb;
            background: #f8f9fa;
          }
          
          .footer p {
            font-size: 12px;
            color: #6b7280;
            margin: 5px 0;
          }
          
          .stats {
            display: flex;
            justify-content: space-around;
            margin: 20px 0;
            padding: 15px;
            background: #fef3f2;
            border-radius: 8px;
          }
          
          .stat-item {
            text-align: center;
          }
          
          .stat-number {
            font-size: 24px;
            font-weight: 700;
            color: #e11d48;
          }
          
          .stat-label {
            font-size: 12px;
            color: #666;
            margin-top: 5px;
          }
          
          @media print {
            body { margin: 0; }
            .no-print { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>${title || filename}</h1>
          <div class="subtitle">${language === "ar" ? "نظام إدارة الشركات المتكامل" : "Integrated Company Management System"}</div>
        </div>
        
        <div class="info-section">
          <div class="info-item">
            <span class="info-label">${language === "ar" ? "تاريخ التصدير:" : "Export Date:"}</span>
            ${new Date().toLocaleDateString(language === "ar" ? "ar-SA" : "en-US")}
          </div>
          <div class="info-item">
            <span class="info-label">${language === "ar" ? "عدد السجلات:" : "Total Records:"}</span>
            ${data.length}
          </div>
          <div class="info-item">
            <span class="info-label">${language === "ar" ? "الوقت:" : "Time:"}</span>
            ${new Date().toLocaleTimeString(language === "ar" ? "ar-SA" : "en-US")}
          </div>
        </div>
        
        <table>
          <thead>
            <tr>
              ${headers.map((header) => `<th>${header}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${data
              .map((row) => `<tr>${headers.map((header) => `<td>${String(row[header] || "")}</td>`).join("")}</tr>`)
              .join("")}
          </tbody>
        </table>
        
        <div class="footer">
          <p><strong>${language === "ar" ? "شركة تراست للتصدير والاستيراد" : "Trust Import & Export Company"}</strong></p>
          <p>${language === "ar" ? "تم إنشاؤه بواسطة نظام إدارة الشركات المتكامل" : "Generated by Integrated Company Management System"}</p>
          <p>${language === "ar" ? "جميع الحقوق محفوظة" : "All Rights Reserved"} © ${new Date().getFullYear()}</p>
        </div>
      </body>
      </html>
    `

    const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8;" })
    downloadFile(blob, `${filename}_${getCurrentDate()}.html`)
  }

  const downloadFile = (blob: Blob, fileName: string) => {
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = fileName
    link.style.display = "none"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const getCurrentDate = () => {
    return new Date().toISOString().split("T")[0]
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2 bg-transparent">
          <Download className="h-4 w-4" />
          {language === "ar" ? "تصدير" : "Export"}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            {language === "ar" ? "تصدير البيانات" : "Export Data"}
          </DialogTitle>
          <DialogDescription>
            {language === "ar" ? "اختر تنسيق التصدير المطلوب" : "Choose the export format"}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-sm font-medium">{language === "ar" ? "تنسيق الملف" : "File Format"}</Label>
            <Select value={format} onValueChange={(value: "csv" | "excel" | "pdf") => setFormat(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="csv">
                  <div className="flex items-center gap-2">
                    <Table className="h-4 w-4" />
                    CSV {language === "ar" ? "(الأفضل للبيانات)" : "(Best for data)"}
                  </div>
                </SelectItem>
                <SelectItem value="excel">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Excel {language === "ar" ? "(جداول بيانات)" : "(Spreadsheet)"}
                  </div>
                </SelectItem>
                <SelectItem value="pdf">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    HTML/PDF {language === "ar" ? "(للطباعة)" : "(For printing)"}
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {format === "pdf" && (
            <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <AlertCircle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-amber-800">
                {language === "ar"
                  ? "سيتم تصدير الملف كـ HTML. افتحه في المتصفح واستخدم Ctrl+P للطباعة كـ PDF"
                  : "File will be exported as HTML. Open in browser and use Ctrl+P to print as PDF"}
              </p>
            </div>
          )}

          {exportSuccess && (
            <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <p className="text-sm text-green-800">
                {language === "ar" ? "تم التصدير بنجاح!" : "Export completed successfully!"}
              </p>
            </div>
          )}

          <div className="flex justify-between items-center pt-4">
            <p className="text-sm text-slate-600">
              {data?.length || 0} {language === "ar" ? "عنصر للتصدير" : "items to export"}
            </p>
            <Button
              onClick={exportData}
              disabled={isExporting || !data || data.length === 0}
              className="bg-rose-600 hover:bg-rose-700"
            >
              {isExporting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  {language === "ar" ? "جاري التصدير..." : "Exporting..."}
                </>
              ) : (
                <>
                  <Download className="h-4 w-4 mr-2" />
                  {language === "ar" ? "تصدير الآن" : "Export Now"}
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
