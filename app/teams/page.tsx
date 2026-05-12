"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/AuthContext"
import { useLanguage } from "@/contexts/LanguageContext"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import Header from "@/components/Header"
import { Users, Plus, Edit, Trash2, Shield, CheckCircle2, XCircle } from "lucide-react"
import { useRouter } from "next/navigation"

interface Team {
  id: string
  name: string
  description: string
  type: "sales" | "finance" | "operations" | "management" | "custom"
  leaderId: string
  members: string[]
  createdAt: string
  color: string
}

export default function TeamsPage() {
  const { user, users } = useAuth()
  const { language } = useLanguage()
  const router = useRouter()

  const [teams, setTeams] = useState<Team[]>([])
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingTeam, setEditingTeam] = useState<Team | null>(null)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const [selectedMembers, setSelectedMembers] = useState<string[]>([])

  const [formData, setFormData] = useState<Omit<Team, "id" | "createdAt">>({
    name: "",
    description: "",
    type: "custom",
    leaderId: "",
    members: [],
    color: "#3b82f6",
  })

  useEffect(() => {
    if (user?.role !== "admin") {
      router.push("/")
      return
    }

    loadTeams()
  }, [user, router])

  const loadTeams = () => {
    const savedTeams = localStorage.getItem("trust_teams")
    if (savedTeams) {
      setTeams(JSON.parse(savedTeams))
    } else {
      // Initialize default teams
      const defaultTeams: Team[] = [
        {
          id: "1",
          name: language === "ar" ? "فريق المبيعات" : "Sales Team",
          description:
            language === "ar" ? "مسؤول عن إدارة المبيعات والعملاء" : "Responsible for sales and customer management",
          type: "sales",
          leaderId: users.find((u) => u.role === "manager")?.id || "",
          members: users.filter((u) => u.role === "manager" || u.role === "editor").map((u) => u.id),
          createdAt: new Date().toISOString(),
          color: "#3b82f6",
        },
        {
          id: "2",
          name: language === "ar" ? "فريق المالية" : "Finance Team",
          description: language === "ar" ? "إدارة الحسابات والتقارير المالية" : "Manage accounts and financial reports",
          type: "finance",
          leaderId: users.find((u) => u.role === "admin")?.id || "",
          members: users.filter((u) => u.role === "admin" || u.role === "manager").map((u) => u.id),
          createdAt: new Date().toISOString(),
          color: "#10b981",
        },
      ]
      setTeams(defaultTeams)
      localStorage.setItem("trust_teams", JSON.stringify(defaultTeams))
    }
  }

  const saveTeams = (updatedTeams: Team[]) => {
    setTeams(updatedTeams)
    localStorage.setItem("trust_teams", JSON.stringify(updatedTeams))
  }

  const handleAddTeam = () => {
    setEditingTeam(null)
    setFormData({
      name: "",
      description: "",
      type: "custom",
      leaderId: "",
      members: [],
      color: "#3b82f6",
    })
    setSelectedMembers([])
    setIsDialogOpen(true)
  }

  const handleEditTeam = (team: Team) => {
    setEditingTeam(team)
    setFormData({
      name: team.name,
      description: team.description,
      type: team.type,
      leaderId: team.leaderId,
      members: team.members,
      color: team.color,
    })
    setSelectedMembers(team.members)
    setIsDialogOpen(true)
  }

  const handleDeleteTeam = (teamId: string) => {
    if (confirm(language === "ar" ? "هل أنت متأكد من حذف هذا الفريق؟" : "Are you sure you want to delete this team?")) {
      const updatedTeams = teams.filter((t) => t.id !== teamId)
      saveTeams(updatedTeams)
      setMessage({
        type: "success",
        text: language === "ar" ? "تم حذف الفريق بنجاح" : "Team deleted successfully",
      })
      setTimeout(() => setMessage(null), 3000)
    }
  }

  const handleSaveTeam = () => {
    if (!formData.name || !formData.leaderId || selectedMembers.length === 0) {
      setMessage({
        type: "error",
        text: language === "ar" ? "يرجى ملء جميع الحقول المطلوبة" : "Please fill all required fields",
      })
      return
    }

    const teamData = {
      ...formData,
      members: selectedMembers,
    }

    if (editingTeam) {
      // Update existing team
      const updatedTeams = teams.map((t) =>
        t.id === editingTeam.id ? { ...teamData, id: editingTeam.id, createdAt: editingTeam.createdAt } : t,
      )
      saveTeams(updatedTeams)
      setMessage({
        type: "success",
        text: language === "ar" ? "تم تحديث الفريق بنجاح" : "Team updated successfully",
      })
    } else {
      // Add new team
      const newTeam: Team = {
        ...teamData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      }
      saveTeams([...teams, newTeam])
      setMessage({
        type: "success",
        text: language === "ar" ? "تم إضافة الفريق بنجاح" : "Team added successfully",
      })
    }

    setIsDialogOpen(false)
    setTimeout(() => setMessage(null), 3000)
  }

  const handleToggleMember = (userId: string) => {
    setSelectedMembers((prev) => (prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]))
  }

  const teamColors = [
    { value: "#3b82f6", label: language === "ar" ? "أزرق" : "Blue" },
    { value: "#10b981", label: language === "ar" ? "أخضر" : "Green" },
    { value: "#f59e0b", label: language === "ar" ? "برتقالي" : "Orange" },
    { value: "#ef4444", label: language === "ar" ? "أحمر" : "Red" },
    { value: "#8b5cf6", label: language === "ar" ? "بنفسجي" : "Purple" },
    { value: "#ec4899", label: language === "ar" ? "وردي" : "Pink" },
  ]

  if (user?.role !== "admin") {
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
              {language === "ar" ? "إدارة الفرق" : "Teams Management"}
            </h1>
            <p className="text-slate-600">
              {language === "ar"
                ? `${teams.length} فريق | يمكنك إنشاء فرق مخصصة للمستخدمين`
                : `${teams.length} teams | Create custom teams for users`}
            </p>
          </div>

          <Button onClick={handleAddTeam} className="bg-gradient-to-r from-blue-600 to-cyan-600">
            <Plus className="h-4 w-4 mr-2" />
            {language === "ar" ? "إضافة فريق" : "Add Team"}
          </Button>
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

        {/* Teams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teams.map((team) => {
            const leader = users.find((u) => u.id === team.leaderId)
            const teamMembers = users.filter((u) => team.members.includes(u.id))

            return (
              <Card
                key={team.id}
                className="hover:shadow-lg transition-shadow"
                style={{ borderTopColor: team.color, borderTopWidth: "4px" }}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">{team.name}</CardTitle>
                      <CardDescription className="text-sm">{team.description}</CardDescription>
                    </div>
                    <Badge style={{ backgroundColor: team.color }} className="text-white">
                      {team.type === "sales"
                        ? language === "ar"
                          ? "مبيعات"
                          : "Sales"
                        : team.type === "finance"
                          ? language === "ar"
                            ? "مالية"
                            : "Finance"
                          : team.type === "operations"
                            ? language === "ar"
                              ? "عمليات"
                              : "Operations"
                            : team.type === "management"
                              ? language === "ar"
                                ? "إدارة"
                                : "Management"
                              : language === "ar"
                                ? "مخصص"
                                : "Custom"}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Team Leader */}
                  {leader && (
                    <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback style={{ backgroundColor: team.color }} className="text-white">
                          {leader.fullName?.charAt(0) || leader.username.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm">{leader.fullName || leader.username}</span>
                          <Shield className="h-4 w-4 text-amber-600" />
                        </div>
                        <p className="text-xs text-slate-500">{language === "ar" ? "قائد الفريق" : "Team Leader"}</p>
                      </div>
                    </div>
                  )}

                  {/* Team Members */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-slate-700">
                        {language === "ar" ? "الأعضاء" : "Members"}
                      </span>
                      <Badge variant="secondary">{teamMembers.length}</Badge>
                    </div>

                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {teamMembers.slice(0, 3).map((member) => (
                        <div key={member.id} className="flex items-center gap-2 text-sm">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback className="text-xs bg-slate-200">
                              {member.fullName?.charAt(0) || member.username.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-slate-700">{member.fullName || member.username}</span>
                        </div>
                      ))}
                      {teamMembers.length > 3 && (
                        <p className="text-xs text-slate-500 pl-8">
                          {language === "ar" ? `+${teamMembers.length - 3} آخرين` : `+${teamMembers.length - 3} more`}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2 border-t">
                    <Button variant="outline" size="sm" onClick={() => handleEditTeam(team)} className="flex-1">
                      <Edit className="h-4 w-4 mr-2" />
                      {language === "ar" ? "تعديل" : "Edit"}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteTeam(team.id)}
                      className="flex-1 text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      {language === "ar" ? "حذف" : "Delete"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Add/Edit Team Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className={`max-w-3xl max-h-[90vh] overflow-y-auto ${language === "ar" ? "rtl" : "ltr"}`}>
            <DialogHeader>
              <DialogTitle className="text-2xl">
                {editingTeam
                  ? language === "ar"
                    ? "تعديل الفريق"
                    : "Edit Team"
                  : language === "ar"
                    ? "إضافة فريق جديد"
                    : "Add New Team"}
              </DialogTitle>
              <DialogDescription>
                {language === "ar" ? "قم بتعبئة معلومات الفريق" : "Fill in the team information"}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2 col-span-2">
                  <Label htmlFor="name">
                    {language === "ar" ? "اسم الفريق" : "Team Name"} <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={language === "ar" ? "اسم الفريق" : "Team name"}
                  />
                </div>

                <div className="space-y-2 col-span-2">
                  <Label htmlFor="description">{language === "ar" ? "الوصف" : "Description"}</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder={language === "ar" ? "وصف الفريق" : "Team description"}
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="type">{language === "ar" ? "نوع الفريق" : "Team Type"}</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value: any) => setFormData({ ...formData, type: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sales">{language === "ar" ? "مبيعات" : "Sales"}</SelectItem>
                      <SelectItem value="finance">{language === "ar" ? "مالية" : "Finance"}</SelectItem>
                      <SelectItem value="operations">{language === "ar" ? "عمليات" : "Operations"}</SelectItem>
                      <SelectItem value="management">{language === "ar" ? "إدارة" : "Management"}</SelectItem>
                      <SelectItem value="custom">{language === "ar" ? "مخصص" : "Custom"}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="color">{language === "ar" ? "اللون" : "Color"}</Label>
                  <Select value={formData.color} onValueChange={(value) => setFormData({ ...formData, color: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {teamColors.map((color) => (
                        <SelectItem key={color.value} value={color.value}>
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded" style={{ backgroundColor: color.value }}></div>
                            {color.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2 col-span-2">
                  <Label htmlFor="leader">
                    {language === "ar" ? "قائد الفريق" : "Team Leader"} <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.leaderId}
                    onValueChange={(value) => setFormData({ ...formData, leaderId: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={language === "ar" ? "اختر قائد الفريق" : "Select team leader"} />
                    </SelectTrigger>
                    <SelectContent>
                      {users.map((user) => (
                        <SelectItem key={user.id} value={user.id}>
                          {user.fullName || user.username} ({user.role})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Members Selection */}
              <div className="space-y-3">
                <Label>
                  {language === "ar" ? "أعضاء الفريق" : "Team Members"} <span className="text-red-500">*</span>
                </Label>
                <div className="border rounded-lg p-4 max-h-60 overflow-y-auto space-y-3">
                  {users.map((user) => (
                    <div key={user.id} className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded">
                      <Checkbox
                        id={`member-${user.id}`}
                        checked={selectedMembers.includes(user.id)}
                        onCheckedChange={() => handleToggleMember(user.id)}
                      />
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-slate-200 text-xs">
                          {user.fullName?.charAt(0) || user.username.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{user.fullName || user.username}</p>
                        <p className="text-xs text-slate-500">{user.email}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {user.role}
                      </Badge>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-slate-500">
                  {language === "ar"
                    ? `تم اختيار ${selectedMembers.length} عضو`
                    : `${selectedMembers.length} members selected`}
                </p>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  {language === "ar" ? "إلغاء" : "Cancel"}
                </Button>
                <Button onClick={handleSaveTeam} className="bg-gradient-to-r from-blue-600 to-cyan-600">
                  {editingTeam
                    ? language === "ar"
                      ? "حفظ التعديلات"
                      : "Save Changes"
                    : language === "ar"
                      ? "إضافة الفريق"
                      : "Add Team"}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  )
}
