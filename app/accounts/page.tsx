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
  DollarSign,
  Plus,
  Search,
  Filter,
  TrendingUp,
  TrendingDown,
  Calendar,
  FileText,
  PieChart,
  BarChart3,
  ArrowLeft,
  CreditCard,
  Wallet,
} from "lucide-react"
import Link from "next/link"

interface Account {
  id: string
  accountName: string
  accountNumber: string
  accountType: "assets" | "liabilities" | "equity" | "revenue" | "expenses"
  balance: number
  currency: string
  status: "active" | "inactive"
  description: string
  parentAccount?: string
  createdDate: string
}

interface Transaction {
  id: string
  accountId: string
  accountName: string
  transactionType: "debit" | "credit"
  amount: number
  description: string
  referenceNumber: string
  transactionDate: string
  createdBy: string
  balanceAfter: number
}

const sampleAccounts: Account[] = [
  {
    id: "1",
    accountName: "حساب المبيعات",
    accountNumber: "4001",
    accountType: "revenue",
    balance: 1040000,
    currency: "SAR",
    status: "active",
    description: "حساب إيرادات المبيعات الرئيسي",
    createdDate: "2024-01-01",
  },
  {
    id: "2",
    accountName: "حساب المشتريات",
    accountNumber: "5001",
    accountType: "expenses",
    balance: -345000,
    currency: "SAR",
    status: "active",
    description: "حساب مصروفات المشتريات",
    createdDate: "2024-01-01",
  },
  {
    id: "3",
    accountName: "الخزينة",
    accountNumber: "1001",
    accountType: "assets",
    balance: 454000,
    currency: "SAR",
    status: "active",
    description: "حساب النقدية في الخزينة",
    createdDate: "2024-01-01",
  },
  {
    id: "4",
    accountName: "حساب الضرائب",
    accountNumber: "2001",
    accountType: "liabilities",
    balance: -156000,
    currency: "SAR",
    status: "active",
    description: "حساب الضرائب المستحقة",
    createdDate: "2024-01-01",
  },
]

const sampleTransactions: Transaction[] = [
  {
    id: "1",
    accountId: "1",
    accountName: "حساب المبيعات",
    transactionType: "credit",
    amount: 24875,
    description: "مبيعات تمر المجهول - فاتورة INV-2024-001",
    referenceNumber: "INV-2024-001",
    transactionDate: "2024-01-25",
    createdBy: "سارة علي الأحمد",
    balanceAfter: 1040000,
  },
  {
    id: "2",
    accountId: "2",
    accountName: "حساب المشتريات",
    transactionType: "debit",
    amount: 175000,
    description: "شراء تمر المجهول من شركة النخيل",
    referenceNumber: "PUR-2024-001",
    transactionDate: "2024-01-10",
    createdBy: "فاطمة أحمد الزهراني",
    balanceAfter: -345000,
  },
]

export default function AccountsPage() {
  const [accounts, setAccounts] = useState<Account[]>(sampleAccounts)
  const [transactions, setTransactions] = useState<Transaction[]>(sampleTransactions)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddAccountDialogOpen, setIsAddAccountDialogOpen] = useState(false)
  const [isAddTransactionDialogOpen, setIsAddTransactionDialogOpen] = useState(false)
  const [newAccount, setNewAccount] = useState({
    accountName: "",
    accountNumber: "",
    accountType: "assets" as const,
    currency: "SAR",
    description: "",
    parentAccount: "",
  })
  const [newTransaction, setNewTransaction] = useState({
    accountId: "",
    transactionType: "debit" as const,
    amount: 0,
    description: "",
    referenceNumber: "",
    transactionDate: "",
  })

  const filteredAccounts = accounts.filter(
    (account) =>
      account.accountName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      account.accountNumber.includes(searchTerm) ||
      account.description.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddAccount = () => {
    const account: Account = {
      id: Date.now().toString(),
      ...newAccount,
      balance: 0,
      status: "active",
      createdDate: new Date().toISOString().split("T")[0],
    }
    setAccounts([...accounts, account])
    setNewAccount({
      accountName: "",
      accountNumber: "",
      accountType: "assets",
      currency: "SAR",
      description: "",
      parentAccount: "",
    })
    setIsAddAccountDialogOpen(false)
  }

  const handleAddTransaction = () => {
    const selectedAccount = accounts.find((acc) => acc.id === newTransaction.accountId)
    if (!selectedAccount) return

    const balanceChange = newTransaction.transactionType === "debit" ? newTransaction.amount : -newTransaction.amount
    const newBalance = selectedAccount.balance + balanceChange

    const transaction: Transaction = {
      id: Date.now().toString(),
      ...newTransaction,
      accountName: selectedAccount.accountName,
      createdBy: "المستخدم الحالي",
      balanceAfter: newBalance,
    }

    setTransactions([...transactions, transaction])

    // Update account balance
    setAccounts(accounts.map((acc) => (acc.id === newTransaction.accountId ? { ...acc, balance: newBalance } : acc)))

    setNewTransaction({
      accountId: "",
      transactionType: "debit",
      amount: 0,
      description: "",
      referenceNumber: "",
      transactionDate: "",
    })
    setIsAddTransactionDialogOpen(false)
  }

  const totalAssets = accounts.filter((acc) => acc.accountType === "assets").reduce((sum, acc) => sum + acc.balance, 0)
  const totalLiabilities = accounts
    .filter((acc) => acc.accountType === "liabilities")
    .reduce((sum, acc) => sum + Math.abs(acc.balance), 0)
  const totalRevenue = accounts
    .filter((acc) => acc.accountType === "revenue")
    .reduce((sum, acc) => sum + acc.balance, 0)
  const totalExpenses = accounts
    .filter((acc) => acc.accountType === "expenses")
    .reduce((sum, acc) => sum + Math.abs(acc.balance), 0)

  const getAccountTypeBadge = (type: string) => {
    switch (type) {
      case "assets":
        return <Badge className="bg-green-100 text-green-800">أصول</Badge>
      case "liabilities":
        return <Badge className="bg-red-100 text-red-800">خصوم</Badge>
      case "equity":
        return <Badge className="bg-blue-100 text-blue-800">حقوق ملكية</Badge>
      case "revenue":
        return <Badge className="bg-purple-100 text-purple-800">إيرادات</Badge>
      case "expenses":
        return <Badge className="bg-orange-100 text-orange-800">مصروفات</Badge>
      default:
        return <Badge variant="secondary">{type}</Badge>
    }
  }

  const getTransactionTypeBadge = (type: string) => {
    switch (type) {
      case "debit":
        return <Badge className="bg-red-100 text-red-800">مدين</Badge>
      case "credit":
        return <Badge className="bg-green-100 text-green-800">دائن</Badge>
      default:
        return <Badge variant="secondary">{type}</Badge>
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
                <DollarSign className="h-8 w-8 text-yellow-600" />
                إدارة الحسابات العامة
              </h1>
              <p className="text-slate-600 mt-1">إدارة شاملة للحسابات المالية والمعاملات</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Dialog open={isAddAccountDialogOpen} onOpenChange={setIsAddAccountDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-yellow-600 hover:bg-yellow-700">
                  <Plus className="h-4 w-4 mr-2" />
                  إضافة حساب جديد
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>إضافة حساب جديد</DialogTitle>
                  <DialogDescription>أدخل تفاصيل الحساب الجديد</DialogDescription>
                </DialogHeader>
                <div className="grid grid-cols-2 gap-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="accountName">اسم الحساب</Label>
                    <Input
                      id="accountName"
                      value={newAccount.accountName}
                      onChange={(e) => setNewAccount({ ...newAccount, accountName: e.target.value })}
                      placeholder="أدخل اسم الحساب"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="accountNumber">رقم الحساب</Label>
                    <Input
                      id="accountNumber"
                      value={newAccount.accountNumber}
                      onChange={(e) => setNewAccount({ ...newAccount, accountNumber: e.target.value })}
                      placeholder="مثال: 1001"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="accountType">نوع الحساب</Label>
                    <Select onValueChange={(value: any) => setNewAccount({ ...newAccount, accountType: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="اختر نوع الحساب" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="assets">أصول</SelectItem>
                        <SelectItem value="liabilities">خصوم</SelectItem>
                        <SelectItem value="equity">حقوق ملكية</SelectItem>
                        <SelectItem value="revenue">إيرادات</SelectItem>
                        <SelectItem value="expenses">مصروفات</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="currency">العملة</Label>
                    <Select onValueChange={(value) => setNewAccount({ ...newAccount, currency: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="اختر العملة" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="SAR">ريال سعودي (SAR)</SelectItem>
                        <SelectItem value="USD">دولار أمريكي (USD)</SelectItem>
                        <SelectItem value="EUR">يورو (EUR)</SelectItem>
                        <SelectItem value="AED">درهم إماراتي (AED)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="parentAccount">الحساب الرئيسي</Label>
                    <Select onValueChange={(value) => setNewAccount({ ...newAccount, parentAccount: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="اختر الحساب الرئيسي (اختياري)" />
                      </SelectTrigger>
                      <SelectContent>
                        {accounts.map((account) => (
                          <SelectItem key={account.id} value={account.id}>
                            {account.accountName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="description">الوصف</Label>
                    <Textarea
                      id="description"
                      value={newAccount.description}
                      onChange={(e) => setNewAccount({ ...newAccount, description: e.target.value })}
                      placeholder="وصف الحساب وغرضه"
                      rows={3}
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsAddAccountDialogOpen(false)}>
                    إلغاء
                  </Button>
                  <Button onClick={handleAddAccount} className="bg-yellow-600 hover:bg-yellow-700">
                    إضافة الحساب
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
            <Dialog open={isAddTransactionDialogOpen} onOpenChange={setIsAddTransactionDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  إضافة معاملة
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>إضافة معاملة جديدة</DialogTitle>
                  <DialogDescription>أدخل تفاصيل المعاملة المالية</DialogDescription>
                </DialogHeader>
                <div className="grid grid-cols-2 gap-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="accountId">الحساب</Label>
                    <Select onValueChange={(value) => setNewTransaction({ ...newTransaction, accountId: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="اختر الحساب" />
                      </SelectTrigger>
                      <SelectContent>
                        {accounts.map((account) => (
                          <SelectItem key={account.id} value={account.id}>
                            {account.accountName} - {account.accountNumber}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="transactionType">نوع المعاملة</Label>
                    <Select
                      onValueChange={(value: any) => setNewTransaction({ ...newTransaction, transactionType: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="اختر نوع المعاملة" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="debit">مدين</SelectItem>
                        <SelectItem value="credit">دائن</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="amount">المبلغ</Label>
                    <Input
                      id="amount"
                      type="number"
                      step="0.01"
                      value={newTransaction.amount}
                      onChange={(e) => setNewTransaction({ ...newTransaction, amount: Number(e.target.value) })}
                      placeholder="0.00"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="transactionDate">تاريخ المعاملة</Label>
                    <Input
                      id="transactionDate"
                      type="date"
                      value={newTransaction.transactionDate}
                      onChange={(e) => setNewTransaction({ ...newTransaction, transactionDate: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="referenceNumber">رقم المرجع</Label>
                    <Input
                      id="referenceNumber"
                      value={newTransaction.referenceNumber}
                      onChange={(e) => setNewTransaction({ ...newTransaction, referenceNumber: e.target.value })}
                      placeholder="مثال: INV-2024-001"
                    />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="description">الوصف</Label>
                    <Textarea
                      id="description"
                      value={newTransaction.description}
                      onChange={(e) => setNewTransaction({ ...newTransaction, description: e.target.value })}
                      placeholder="وصف المعاملة"
                      rows={3}
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsAddTransactionDialogOpen(false)}>
                    إلغاء
                  </Button>
                  <Button onClick={handleAddTransaction} className="bg-blue-600 hover:bg-blue-700">
                    إضافة المعاملة
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Financial Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">إجمالي الأصول</p>
                  <p className="text-2xl font-bold text-green-600">{totalAssets.toLocaleString()} ر.س</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">إجمالي الخصوم</p>
                  <p className="text-2xl font-bold text-red-600">{totalLiabilities.toLocaleString()} ر.س</p>
                </div>
                <TrendingDown className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">إجمالي الإيرادات</p>
                  <p className="text-2xl font-bold text-purple-600">{totalRevenue.toLocaleString()} ر.س</p>
                </div>
                <Wallet className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">إجمالي المصروفات</p>
                  <p className="text-2xl font-bold text-orange-600">{totalExpenses.toLocaleString()} ر.س</p>
                </div>
                <CreditCard className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="accounts" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="accounts">دليل الحسابات</TabsTrigger>
            <TabsTrigger value="transactions">المعاملات</TabsTrigger>
            <TabsTrigger value="reports">التقارير المالية</TabsTrigger>
            <TabsTrigger value="analysis">التحليل المالي</TabsTrigger>
          </TabsList>

          <TabsContent value="accounts" className="space-y-6">
            {/* Search and Filter */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                    <Input
                      placeholder="البحث في الحسابات (الاسم، الرقم، الوصف)"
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

            {/* Accounts Table */}
            <Card>
              <CardHeader>
                <CardTitle>دليل الحسابات</CardTitle>
                <CardDescription>عرض جميع الحسابات المالية مع الأرصدة الحالية</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>رقم الحساب</TableHead>
                      <TableHead>اسم الحساب</TableHead>
                      <TableHead>نوع الحساب</TableHead>
                      <TableHead>الرصيد الحالي</TableHead>
                      <TableHead>العملة</TableHead>
                      <TableHead>الوصف</TableHead>
                      <TableHead>تاريخ الإنشاء</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAccounts.map((account) => (
                      <TableRow key={account.id}>
                        <TableCell className="font-medium">{account.accountNumber}</TableCell>
                        <TableCell>{account.accountName}</TableCell>
                        <TableCell>{getAccountTypeBadge(account.accountType)}</TableCell>
                        <TableCell className={`font-bold ${account.balance >= 0 ? "text-green-600" : "text-red-600"}`}>
                          {account.balance.toLocaleString()} {account.currency}
                        </TableCell>
                        <TableCell>{account.currency}</TableCell>
                        <TableCell className="max-w-xs truncate">{account.description}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(account.createdDate).toLocaleDateString("ar-SA")}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={account.status === "active" ? "default" : "secondary"}>
                            {account.status === "active" ? "نشط" : "غير نشط"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Link href={`/accounts/${account.id}`}>
                              <Button size="sm" variant="outline">
                                عرض
                              </Button>
                            </Link>
                            <Link href={`/accounts/${account.id}/edit`}>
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

          <TabsContent value="transactions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>المعاملات المالية</CardTitle>
                <CardDescription>عرض جميع المعاملات المالية الحديثة</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>التاريخ</TableHead>
                      <TableHead>الحساب</TableHead>
                      <TableHead>نوع المعاملة</TableHead>
                      <TableHead>المبلغ</TableHead>
                      <TableHead>الوصف</TableHead>
                      <TableHead>رقم المرجع</TableHead>
                      <TableHead>الرصيد بعد المعاملة</TableHead>
                      <TableHead>المستخدم</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactions.map((transaction) => (
                      <TableRow key={transaction.id}>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(transaction.transactionDate).toLocaleDateString("ar-SA")}
                          </div>
                        </TableCell>
                        <TableCell>{transaction.accountName}</TableCell>
                        <TableCell>{getTransactionTypeBadge(transaction.transactionType)}</TableCell>
                        <TableCell
                          className={`font-bold ${
                            transaction.transactionType === "credit" ? "text-green-600" : "text-red-600"
                          }`}
                        >
                          {transaction.amount.toLocaleString()} ر.س
                        </TableCell>
                        <TableCell className="max-w-xs truncate">{transaction.description}</TableCell>
                        <TableCell>{transaction.referenceNumber}</TableCell>
                        <TableCell className="font-medium">{transaction.balanceAfter.toLocaleString()} ر.س</TableCell>
                        <TableCell>{transaction.createdBy}</TableCell>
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

          <TabsContent value="reports" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    الميزانية العمومية
                  </CardTitle>
                  <CardDescription>عرض الأصول والخصوم وحقوق الملكية</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                      <span className="font-medium">إجمالي الأصول</span>
                      <span className="font-bold text-green-600">{totalAssets.toLocaleString()} ر.س</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                      <span className="font-medium">إجمالي الخصوم</span>
                      <span className="font-bold text-red-600">{totalLiabilities.toLocaleString()} ر.س</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                      <span className="font-medium">حقوق الملكية</span>
                      <span className="font-bold text-blue-600">
                        {(totalAssets - totalLiabilities).toLocaleString()} ر.س
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    قائمة الدخل
                  </CardTitle>
                  <CardDescription>عرض الإيرادات والمصروفات والأرباح</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                      <span className="font-medium">إجمالي الإيرادات</span>
                      <span className="font-bold text-purple-600">{totalRevenue.toLocaleString()} ر.س</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                      <span className="font-medium">إجمالي المصروفات</span>
                      <span className="font-bold text-orange-600">{totalExpenses.toLocaleString()} ر.س</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                      <span className="font-medium">صافي الربح</span>
                      <span className="font-bold text-green-600">
                        {(totalRevenue - totalExpenses).toLocaleString()} ر.س
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analysis" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5" />
                  التحليل المالي
                </CardTitle>
                <CardDescription>تحليل الأداء المالي والنسب المالية</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <BarChart3 className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-600">التحليل المالي قيد التطوير</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
