"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useLanguage } from "@/contexts/LanguageContext"
import { Upload, File, ImageIcon, FileText, X, Download, Eye } from "lucide-react"

interface FileItem {
  id: string
  name: string
  size: number
  type: string
  url?: string
  uploadProgress?: number
}

interface FileUploadProps {
  onFilesChange: (files: FileItem[]) => void
  acceptedTypes?: string[]
  maxFiles?: number
  maxSize?: number // in MB
}

export default function FileUpload({
  onFilesChange,
  acceptedTypes = [".pdf", ".xlsx", ".xls", ".doc", ".docx", ".jpg", ".jpeg", ".png", ".gif"],
  maxFiles = 10,
  maxSize = 10,
}: FileUploadProps) {
  const [files, setFiles] = useState<FileItem[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { language } = useLanguage()

  const handleFileSelect = (selectedFiles: FileList) => {
    const newFiles: FileItem[] = []

    Array.from(selectedFiles).forEach((file) => {
      if (files.length + newFiles.length >= maxFiles) return
      if (file.size > maxSize * 1024 * 1024) return

      const fileItem: FileItem = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        name: file.name,
        size: file.size,
        type: file.type,
        uploadProgress: 0,
      }

      newFiles.push(fileItem)

      // Simulate file upload
      simulateUpload(fileItem, file)
    })

    const updatedFiles = [...files, ...newFiles]
    setFiles(updatedFiles)
    onFilesChange(updatedFiles)
  }

  const simulateUpload = (fileItem: FileItem, file: File) => {
    const interval = setInterval(() => {
      setFiles((prev) =>
        prev.map((f) => {
          if (f.id === fileItem.id) {
            const newProgress = (f.uploadProgress || 0) + Math.random() * 30
            if (newProgress >= 100) {
              clearInterval(interval)
              // Create object URL for preview
              const url = URL.createObjectURL(file)
              return { ...f, uploadProgress: 100, url }
            }
            return { ...f, uploadProgress: newProgress }
          }
          return f
        }),
      )
    }, 200)
  }

  const removeFile = (fileId: string) => {
    const updatedFiles = files.filter((f) => f.id !== fileId)
    setFiles(updatedFiles)
    onFilesChange(updatedFiles)
  }

  const getFileIcon = (type: string) => {
    if (type.startsWith("image/")) return <ImageIcon className="h-4 w-4" />
    if (type.includes("pdf")) return <FileText className="h-4 w-4" />
    return <File className="h-4 w-4" />
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      <Card
        className={`border-2 border-dashed transition-colors ${
          isDragging ? "border-blue-500 bg-blue-50" : "border-slate-300 hover:border-slate-400"
        }`}
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setIsDragging(false)
          const droppedFiles = e.dataTransfer.files
          if (droppedFiles.length > 0) {
            handleFileSelect(droppedFiles)
          }
        }}
      >
        <CardContent className="flex flex-col items-center justify-center py-8 text-center">
          <Upload className="h-12 w-12 text-slate-400 mb-4" />
          <h3 className="text-lg font-semibold text-slate-700 mb-2">
            {language === "ar" ? "رفع الملفات" : "Upload Files"}
          </h3>
          <p className="text-sm text-slate-500 mb-4">
            {language === "ar" ? "اسحب الملفات هنا أو انقر للاختيار" : "Drag files here or click to select"}
          </p>
          <Button onClick={() => fileInputRef.current?.click()} className="mb-2">
            {language === "ar" ? "اختيار الملفات" : "Choose Files"}
          </Button>
          <p className="text-xs text-slate-400">
            {language === "ar"
              ? `الحد الأقصى: ${maxFiles} ملفات، ${maxSize} ميجابايت لكل ملف`
              : `Max: ${maxFiles} files, ${maxSize}MB per file`}
          </p>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept={acceptedTypes.join(",")}
            onChange={(e) => {
              if (e.target.files) {
                handleFileSelect(e.target.files)
              }
            }}
            className="hidden"
          />
        </CardContent>
      </Card>

      {/* File List */}
      {files.length > 0 && (
        <div className="space-y-2">
          <h4 className="font-medium text-slate-700">
            {language === "ar" ? "الملفات المرفوعة" : "Uploaded Files"} ({files.length})
          </h4>
          {files.map((file) => (
            <Card key={file.id} className="p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">
                  {getFileIcon(file.type)}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-700 truncate">{file.name}</p>
                    <p className="text-xs text-slate-500">{formatFileSize(file.size)}</p>
                    {file.uploadProgress !== undefined && file.uploadProgress < 100 && (
                      <Progress value={file.uploadProgress} className="mt-1 h-1" />
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {file.uploadProgress === 100 && (
                    <Badge variant="secondary" className="text-xs">
                      {language === "ar" ? "مكتمل" : "Complete"}
                    </Badge>
                  )}
                  {file.url && file.type.startsWith("image/") && (
                    <Button size="sm" variant="outline">
                      <Eye className="h-3 w-3" />
                    </Button>
                  )}
                  {file.url && (
                    <Button size="sm" variant="outline">
                      <Download className="h-3 w-3" />
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => removeFile(file.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
