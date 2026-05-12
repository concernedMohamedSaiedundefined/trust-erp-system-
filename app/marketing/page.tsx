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
  Megaphone,
  Plus,
  Search,
  Filter,
  Target,
  TrendingUp,
  Users,
  Eye,
  ArrowLeft,
  Calendar,
  DollarSign,
} from "lucide-react"
import Link from "next/link"

interface Campaign {
  id: string
  campaignName: string
  campaignType: "digital" | "print" | "social" | "email" | "exhibition"
  description: string
  startDate: string
  endDate: string
  budget: number
  spent: number
  status: "planning" | "active" | "paused" | "completed"
  targetAudience: string
  channels: string[]
  impressions: number
  clicks: number
  conversions: number
  roi: number
}

interface Lead {
  id: string
  leadSource: string
  customerName: string
  company: string
  email: string
  phone: string
  product: string
  status: "new" | "contacted" | "qualified" | "converted" | "lost"
  value: number
  createdDate: string
  lastContact: string
  notes: string
}

const sampleCampaigns: Campaign[] = [
  {
    id: "1",
    campaignName: "حملة تسويق التمور الرمضانية",
    campaignType: "digital",
    description: "حملة تسويقية لترويج التمور خلال شهر رمضان",
    startDate: "2024-02-01",
    endDate: "2024-04-30",
    budget: 50000,
    spent: 32000,
    status: "active",
    targetAudience: "العائلات في دول الخليج",
    channels: ["Facebook", "Instagram", "Google Ads"],
    impressions: 250000,
    clicks: 12500,
    conversions: 450,
    roi: 2.8,
  },
  {
    id: "2",
    campaignName: "معرض الغذاء الدولي 2024",
    campaignType: "exhibition",
    description: "المشاركة في معرض الغذاء الدولي في دبي",
    startDate: "2024-03-15",
    endDate: "2024-03-18",
    budget: 80000,
    spent: 75000,
    status: "completed",
    targetAudience: "تجار الجملة والموزعين",
    channels: ["Exhibition", "Print Materials"],
    impressions: 15000,
    clicks: 0,
    conversions: 25,
    roi: 3.2,
  },
]

const sampleLeads: Lead[] = [
  {
    id: "1",
    leadSource: "Google Ads",
    customerName: "أحمد محمد الشمري",
    company: "شركة الشمري للتجارة",
    email: "ahmed@shamri-trading.com",
    phone: "+966501234567",
    product: "تمر المجهول",
    status: "qualified",
    value: 45000,
    createdDate: "2024-01-20",
    lastContact: "2024-01-25",
    notes: "مهتم بطلبية كبيرة للموسم القادم",
  },
  {
    id: "2",
    leadSource: "Facebook",
    customerName: "فاطمة علي الزهراني",
    company: "متجر الزهراني",
    email: "fatima@zahrani-store.com",
    phone: "+966502345678",
    product: "برتقال أبو صرة",
    status: "new",
    value: 15000,
    createdDate: "2024-01-24",
    lastContact: "2024-01-24",
    notes: "استفسار عن أسعار الجملة",
  },
]

export default function MarketingPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>(sampleCampaigns)
  const [leads, setLeads] = useState<Lead[]>(sampleLeads)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddCampaignDialogOpen, setIsAddCampaignDialogOpen] = useState(false)
  const [newCampaign, setNewCampaign] = useState({
    campaignName: "",
    campaignType: "digital" as const,
    description: "",
    startDate: "",
    endDate: "",
    budget: 0,
    targetAudience: "",
  })

  const filteredCampaigns = campaigns.filter(
    (campaign) =>
      campaign.campaignName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      campaign.targetAudience.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddCampaign = () => {
    const campaign: Campaign = {
      id: Date.now().toString(),
      ...newCampaign,
      spent: 0,
      status: "planning",
      channels: [],
      impressions: 0,
      clicks: 0,
      conversions: 0,
      roi: 0,
    }
    setCampaigns([...campaigns, campaign])
    setNewCampaign({
      campaignName: "",
      campaignType: "digital",
      description: "",
      startDate: "",
      endDate: "",
      budget: 0,
      targetAudience: "",
    })
    setIsAddCampaignDialogOpen(false)
  }

  const totalCampaigns = campaigns.length
  const activeCampaigns = campaigns.filter((c) => c.status === "active").length
  const totalBudget = campaigns.reduce((sum, c) => sum + c.budget, 0)
  const totalLeads = leads.length

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "planning":
        return <Badge className="bg-blue-100 text-blue-800">تخطيط</Badge>
      case "active":
        return <Badge className="bg-green-100 text-green-800">نشط</Badge>
      case "paused":
        return <Badge className="bg-yellow-100 text-yellow-800">متوقف</Badge>
      case "completed":
        return <Badge className="bg-gray-100 text-gray-800">مكتمل</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getLeadStatusBadge = (status: string) => {
    switch (status) {
      case "new":
        return <Badge className="bg-blue-100 text-blue-800">جديد</Badge>
      case "contacted":
        return <Badge className="bg-yellow-100 text-yellow-800">تم التواصل</Badge>
      case "qualified":
        return <Badge className="bg-orange-100 text-orange-800">مؤهل</Badge>
      case "converted":
        return <Badge className="bg-green-100 text-green-800">تم التحويل</Badge>
      case "lost":
        return <Badge className="bg-red-100 text-red-800">مفقود</Badge>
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
                <Megaphone className="h-8 w-8 text-orange-600" />
                إدارة التسويق
              </h1>
              <p className="text-slate-600 mt-1">إدارة الحملات التسويقية والعملاء المحتملين</p>
            </div>
          </div>
          <Dialog open={isAddCampaignDialogOpen} onOpenChange={setIsAddCampaignDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-orange-600 hover:bg-orange-700">
                <Plus className="h-4 w-4 mr-2" />
                إضافة حملة جديدة
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>إضافة حملة تسويقية جديدة</DialogTitle>
                <DialogDescription>أدخل تفاصيل الحملة التسويقية</DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="campaignName">اسم الحملة</Label>
                  <Input
                    id="campaignName"
                    value={newCampaign.campaignName}
                    onChange={(e) => setNewCampaign({ ...newCampaign, campaignName: e.target.value })}
                    placeholder="أدخل اسم الحملة"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="campaignType">نوع الحملة</Label>
                  <Select onValueChange={(value: any) => setNewCampaign({ ...newCampaign, campaignType: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر نوع الحملة" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="digital">رقمية</SelectItem>
                      <SelectItem value="print">مطبوعة</SelectItem>
                      <SelectItem value="social">وسائل التواصل</SelectItem>
                      <SelectItem value="email">بريد إلكتروني</SelectItem>
                      <SelectItem value="exhibition">معرض</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="budget">الميزانية (ر.س)</Label>
                  <Input
                    id="budget"
                    type="number"
                    value={newCampaign.budget}
                    onChange={(e) => setNewCampaign({ ...newCampaign, budget: Number(e.target.value) })}
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="targetAudience">الجمهور المستهدف</Label>
                  <Input
                    id="targetAudience"
                    value={newCampaign.targetAudience}
                    onChange={(e) => setNewCampaign({ ...newCampaign, targetAudience: e.target.value })}
                    placeholder="وصف الجمهور المستهدف"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="startDate">تاريخ البداية</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={newCampaign.startDate}
                    onChange={(e) => setNewCampaign({ ...newCampaign, startDate: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">تاريخ النهاية</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={newCampaign.endDate}
                    onChange={(e) => setNewCampaign({ ...newCampaign, endDate: e.target.value })}
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label htmlFor="description">وصف الحملة</Label>
                  <Textarea
                    id="description"
                    value={newCampaign.description}
                    onChange={(e) => setNewCampaign({ ...newCampaign, description: e.target.value })}
                    placeholder="وصف تفصيلي للحملة"
                    rows={3}
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsAddCampaignDialogOpen(false)}>
                  إلغاء
                </Button>
                <Button onClick={handleAddCampaign} className="bg-orange-600 hover:bg-orange-700">
                  إضافة الحملة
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
                  <p className="text-sm font-medium text-slate-600">إجمالي الحملات</p>
                  <p className="text-2xl font-bold text-slate-900">{totalCampaigns}</p>
                </div>
                <Target className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">حملات نشطة</p>
                  <p className="text-2xl font-bold text-green-600">{activeCampaigns}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">إجمالي الميزانية</p>
                  <p className="text-2xl font-bold text-blue-600">{totalBudget.toLocaleString()} ر.س</p>
                </div>
                <DollarSign className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">العملاء المحتملين</p>
                  <p className="text-2xl font-bold text-purple-600">{totalLeads}</p>
                </div>
                <Users className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="campaigns" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="campaigns">الحملات التسويقية</TabsTrigger>
            <TabsTrigger value="leads">العملاء المحتملين</TabsTrigger>
          </TabsList>

          <TabsContent value="campaigns" className="space-y-6">
            {/* Search and Filter */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                    <Input
                      placeholder="البحث في الحملات (الاسم، الجمهور المستهدف)"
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

            {/* Campaigns Table */}
            <Card>
              <CardHeader>
                <CardTitle>قائمة الحملات التسويقية</CardTitle>
                <CardDescription>عرض جميع الحملات مع الأداء والنتائج</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>اسم الحملة</TableHead>
                      <TableHead>النوع</TableHead>
                      <TableHead>الفترة</TableHead>
                      <TableHead>الميزانية</TableHead>
                      <TableHead>المصروف</TableHead>
                      <TableHead>الانطباعات</TableHead>
                      <TableHead>النقرات</TableHead>
                      <TableHead>التحويلات</TableHead>
                      <TableHead>العائد</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredCampaigns.map((campaign) => (
                      <TableRow key={campaign.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{campaign.campaignName}</p>
                            <p className="text-sm text-slate-500 truncate max-w-xs">{campaign.description}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{campaign.campaignType}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {new Date(campaign.startDate).toLocaleDateString("ar-SA")}
                            </div>
                            <div className="text-slate-500">
                              إلى {new Date(campaign.endDate).toLocaleDateString("ar-SA")}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{campaign.budget.toLocaleString()} ر.س</TableCell>
                        <TableCell className="text-orange-600">{campaign.spent.toLocaleString()} ر.س</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {campaign.impressions.toLocaleString()}
                          </div>
                        </TableCell>
                        <TableCell>{campaign.clicks.toLocaleString()}</TableCell>
                        <TableCell className="font-medium text-green-600">{campaign.conversions}</TableCell>
                        <TableCell className="font-bold">{campaign.roi.toFixed(1)}x</TableCell>
                        <TableCell>{getStatusBadge(campaign.status)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Link href={`/marketing/campaigns/${campaign.id}`}>
                              <Button size="sm" variant="outline">
                                عرض
                              </Button>
                            </Link>
                            <Link href={`/marketing/campaigns/${campaign.id}/edit`}>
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

          <TabsContent value="leads" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>العملاء المحتملين</CardTitle>
                <CardDescription>إدارة العملاء المحتملين ومتابعة حالة التحويل</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>المصدر</TableHead>
                      <TableHead>اسم العميل</TableHead>
                      <TableHead>الشركة</TableHead>
                      <TableHead>معلومات الاتصال</TableHead>
                      <TableHead>المنتج</TableHead>
                      <TableHead>القيمة المتوقعة</TableHead>
                      <TableHead>تاريخ الإنشاء</TableHead>
                      <TableHead>آخر تواصل</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {leads.map((lead) => (
                      <TableRow key={lead.id}>
                        <TableCell>
                          <Badge variant="outline">{lead.leadSource}</Badge>
                        </TableCell>
                        <TableCell className="font-medium">{lead.customerName}</TableCell>
                        <TableCell>{lead.company}</TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>{lead.email}</div>
                            <div className="text-slate-500">{lead.phone}</div>
                          </div>
                        </TableCell>
                        <TableCell>{lead.product}</TableCell>
                        <TableCell className="font-medium text-green-600">{lead.value.toLocaleString()} ر.س</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(lead.createdDate).toLocaleDateString("ar-SA")}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(lead.lastContact).toLocaleDateString("ar-SA")}
                          </div>
                        </TableCell>
                        <TableCell>{getLeadStatusBadge(lead.status)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button size="sm" variant="outline">
                              متابعة
                            </Button>
                            <Button size="sm" variant="outline">
                              تحويل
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
