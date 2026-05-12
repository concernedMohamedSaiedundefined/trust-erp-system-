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
import { useAuth } from "@/contexts/AuthContext"
import { useLanguage } from "@/contexts/LanguageContext"
import { useData } from "@/contexts/DataContext"
import Header from "@/components/Header"
import ExportDialog from "@/components/ExportDialog"
import {
  Building2,
  Plus,
  Search,
  Filter,
  DollarSign,
  TrendingUp,
  ArrowLeft,
  Edit,
  Trash2,
  Eye,
  Calendar,
  Globe,
  Phone,
  Mail,
} from "lucide-react"
import Link from "next/link"

interface BankAccount {
  id: string
  bankName: string
  accountNumber: string
  accountType: "current" | "savings" | "foreign_currency" | "investment"
  currency: "SAR" | "USD" | "EUR" | "EGP" | "AED"
  balance: number
  availableBalance: number
  iban: string
  swiftCode: string
  branchName: string
  branchCode: string
  accountManager: string
  managerPhone: string
  managerEmail: string
  openingDate: string
  status: "active" | "inactive" | "frozen" | "closed"
  monthlyFees: number
  interestRate: number
  overdraftLimit: number
  notes: string
  createdBy: string
  createdAt: string
  updatedAt: string
}

interface BankTransaction {
  id: string
  accountId: string
  accountName: string
  transactionType: "deposit" | "withdrawal" | "transfer_in" | "transfer_out" | "fee" | "interest"
  amount: number
  currency: string
  description: string
  referenceNumber: string
  transactionDate: string
  valueDate: string
  balanceAfter: number
  status: "completed" | "pending" | "failed" | "cancelled"
  category: string
  notes: string
  createdBy: string
  createdAt: string
}

const sampleBankAccounts: BankAccount[] = [
  {
    id: "1",
    bankName: "البنك الأهلي السعودي",
    accountNumber: "1234567890123456",
    accountType: "current",
    currency: "SAR",
    balance: 2500000,
    availableBalance: 2450000,
    iban: "SA1234567890123456789012",
    swiftCode: "NCBKSARI",
    branchName: "فرع الملك فهد",
    branchCode: "001",
    accountManager: "أحمد محمد السعيد",
    managerPhone: "+966112345678",
    managerEmail: "ahmed.saeed@ncb.com",
    openingDate: "2020-01-15",
    status: "active",
    monthlyFees: 50,
    interestRate: 0,
    overdraftLimit: 100000,
    notes: "الحساب الرئيسي للشركة",
    createdBy: "admin",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-25T10:30:00Z",
  },
  {
    id: "2",
    bankName: "بنك الرياض",
    accountNumber: "9876543210987654",
    accountType: "savings",
    currency: "SAR",
    balance: 1800000,
    availableBalance: 1800000,
    iban: "SA9876543210987654321098",
    swiftCode: "RIBLSARI",
    branchName: "فرع العليا",
    branchCode: "025",
    accountManager: "فاطمة علي الأحمد",
    managerPhone: "+966112987654",
    managerEmail: "fatima.ahmed@riyadbank.com",
    openingDate: "2021-03-10",
    status: "active",
    monthlyFees: 25,
    interestRate: 2.5,
    overdraftLimit: 0,
    notes: "حساب توفير للاحتياطي",
    createdBy: "admin",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-20T14:15:00Z",
  },
  {
    id: "3",
    bankName: "البنك السعودي للاستثمار",
    accountNumber: "5555666677778888",
    accountType: "foreign_currency",
    currency: "USD",
    balance: 150000,
    availableBalance: 145000,
    iban: "SA5555666677778888999900",
    swiftCode: "SIBCSARI",
    branchName: "فرع الدولي",
    branchCode: "100",
    accountManager: "محمد خالد العتيبي",
    managerPhone: "+966113456789",
    managerEmail: "mohammed.otaibi@saib.com",
    openingDate: "2022-06-01",
    status: "active",
    monthlyFees: 100,
    interestRate: 1.5,
    overdraftLimit: 25000,
    notes: "حساب العملات الأجنبية للتصدير",
    createdBy: "manager",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-22T09:45:00Z",
  },
]

const sampleTransactions: BankTransaction[] = [
  {
    id: "1",
    accountId: "1",
    accountName: "البنك الأهلي السعودي - الحساب الجاري",
    transactionType: "deposit",
    amount: 125000,
    currency: "SAR",
    description: "إيداع من مبيعات العملاء",
    referenceNumber: "DEP-2024-001",
    transactionDate: "2024-01-25",
    valueDate: "2024-01-25",
    balanceAfter: 2500000,
    status: "completed",
    category: "مبيعات",
    notes: "دفعة من عدة عملاء",
    createdBy: "admin",
    createdAt: "2024-01-25T10:30:00Z",
  },
  {
    id: "2",
    accountId: "1",
    accountName: "البنك الأهلي السعودي - الحساب الجاري",
    transactionType: "withdrawal",
    amount: 45000,
    currency: "SAR",
    description: "سحب لدفع رواتب الموظفين",
    referenceNumber: "WTH-2024-001",
    transactionDate: "2024-01-20",
    valueDate: "2024-01-20",
    balanceAfter: 2375000,
    status: "completed",
    category: "رواتب",
    notes: "رواتب شهر يناير",
    createdBy: "admin",
    createdAt: "2024-01-20T14:15:00Z",
  },
]

export default function BanksPage() {
  const [accounts, setAccounts] = useState<BankAccount[]>(sampleBankAccounts)
  const [transactions, setTransactions] = useState<BankTransaction[]>(sampleTransactions)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCurrency, setFilterCurrency] = useState<string>("all")
  const [selectedAccount, setSelectedAccount] = useState<BankAccount | null>(null)
  const [isAddAccountDialogOpen, setIsAddAccountDialogOpen] = useState(false)
  const [isViewAccountDialogOpen, setIsViewAccountDialogOpen] = useState(false)
  const [isEditAccountDialogOpen, setIsEditAccountDialogOpen] = useState(false)
  const [isAddTransactionDialogOpen, setIsAddTransactionDialogOpen] = useState(false)

  const { user, hasPermission } = useAuth()
  const { language, toggleLanguage } = useLanguage()
  const { updateData } = useData()

  const [newAccount, setNewAccount] = useState({
    bankName: "",
    accountNumber: "",
    accountType: "current" as const,
    currency: "SAR" as const,
    iban: "",
    swiftCode: "",
    branchName: "",
    branchCode: "",
    accountManager: "",
    managerPhone: "",
    managerEmail: "",
    openingDate: "",
    monthlyFees: 0,
    interestRate: 0,
    overdraftLimit: 0,
    notes: "",
  })

  const [newTransaction, setNewTransaction] = useState({
    accountId: "",
    transactionType: "deposit" as const,
    amount: 0,
    description: "",
    referenceNumber: "",
    transactionDate: new Date().toISOString().split("T")[0],
    category: "",
    notes: "",
  })

  const filteredAccounts = accounts.filter((account) => {
    const matchesSearch =
      account.bankName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      account.accountNumber.includes(searchTerm) ||
      account.iban.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCurrency = filterCurrency === "all" || account.currency === filterCurrency

    return matchesSearch && matchesCurrency
  })

  const handleAddAccount = () => {
    if (!newAccount.bankName || !newAccount.accountNumber || !newAccount.iban) {
      alert(language === "ar" ? "يرجى ملء جميع الحقول المطلوبة" : "Please fill all required fields")
      return
    }

    const account: BankAccount = {
      id: Date.now().toString(),
      ...newAccount,
      balance: 0,
      availableBalance: 0,
      status: "active",
      createdBy: user?.username || "unknown",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    const updatedAccounts = [...accounts, account]
    setAccounts(updatedAccounts)
    updateData("bankAccounts", updatedAccounts)

    setNewAccount({
      bankName: "",
      accountNumber: "",
      accountType: "current",
      currency: "SAR",
      iban: "",
      swiftCode: "",
      branchName: "",
      branchCode: "",
      accountManager: "",
      managerPhone: "",
      managerEmail: "",
      openingDate: "",
      monthlyFees: 0,
      interestRate: 0,
      overdraftLimit: 0,
      notes: "",
    })
    setIsAddAccountDialogOpen(false)
  }

  const handleAddTransaction = () => {
    if (!newTransaction.accountId || !newTransaction.description || newTransaction.amount <= 0) {
      alert(language === "ar" ? "يرجى ملء جميع الحقول المطلوبة" : "Please fill all required fields")
      return
    }

    const selectedAccount = accounts.find((acc) => acc.id === newTransaction.accountId)
    if (!selectedAccount) return

    const balanceChange =
      newTransaction.transactionType === "deposit" || newTransaction.transactionType === "transfer_in"
        ? newTransaction.amount
        : -newTransaction.amount

    const newBalance = selectedAccount.balance + balanceChange

    const transaction: BankTransaction = {
      id: Date.now().toString(),
      ...newTransaction,
      accountName: `${selectedAccount.bankName} - ${selectedAccount.accountType}`,
      currency: selectedAccount.currency,
      valueDate: newTransaction.transactionDate,
      balanceAfter: newBalance,
      status: "completed",
      createdBy: user?.username || "unknown",
      createdAt: new Date().toISOString(),
    }

    setTransactions([...transactions, transaction])

    // Update account balance
    const updatedAccounts = accounts.map((acc) =>
      acc.id === newTransaction.accountId
        ? { ...acc, balance: newBalance, availableBalance: newBalance, updatedAt: new Date().toISOString() }
        : acc,
    )
    setAccounts(updatedAccounts)
    updateData("bankAccounts", updatedAccounts)

    setNewTransaction({
      accountId: "",
      transactionType: "deposit",
      amount: 0,
      description: "",
      referenceNumber: "",
      transactionDate: new Date().toISOString().split("T")[0],
      category: "",
      notes: "",
    })
    setIsAddTransactionDialogOpen(false)
  }

  const handleDeleteAccount = (accountId: string) => {
    if (!hasPermission("delete")) {
      alert(language === "ar" ? "ليس لديك صلاحية للحذف" : "You don't have permission to delete")
      return
    }

    if (
      confirm(language === "ar" ? "هل أنت متأكد من حذف هذا الحساب؟" : "Are you sure you want to delete this account?")
    ) {
      const updatedAccounts = accounts.filter((acc) => acc.id !== accountId)
      setAccounts(updatedAccounts)
      updateData("bankAccounts", updatedAccounts)
    }
  }

  const totalBalance = accounts.reduce((sum, acc) => {
    if (acc.currency === "SAR") return sum + acc.balance
    if (acc.currency === "USD") return sum + acc.balance * 3.75 // USD to SAR
    if (acc.currency === "EUR") return sum + acc.balance * 4.1 // EUR to SAR
    if (acc.currency === "EGP") return sum + acc.balance * 0.12 // EGP to SAR
    if (acc.currency === "AED") return sum + acc.balance * 1.02 // AED to SAR
    return sum
  }, 0)

  const totalAccounts = accounts.length
  const activeAccounts = accounts.filter((acc) => acc.status === "active").length
  const monthlyIncome = transactions
    .filter(
      (t) =>
        (t.transactionType === "deposit" || t.transactionType === "transfer_in") &&
        new Date(t.transactionDate).getMonth() === new Date().getMonth(),
    )
    .reduce((sum, t) => sum + t.amount, 0)

  const getAccountTypeBadge = (type: string) => {
    const types = {
      current: { label: language === "ar" ? "جاري" : "Current", color: "bg-blue-100 text-blue-800" },
      savings: { label: language === "ar" ? "توفير" : "Savings", color: "bg-green-100 text-green-800" },
      foreign_currency: {
        label: language === "ar" ? "عملات أجنبية" : "Foreign Currency",
        color: "bg-purple-100 text-purple-800",
      },
      investment: { label: language === "ar" ? "استثماري" : "Investment", color: "bg-orange-100 text-orange-800" },
    }
    const typeInfo = types[type as keyof typeof types] || { label: type, color: "bg-gray-100 text-gray-800" }
    return <Badge className={typeInfo.color}>{typeInfo.label}</Badge>
  }

  const getStatusBadge = (status: string) => {
    const statuses = {
      active: { label: language === "ar" ? "نشط" : "Active", color: "bg-green-100 text-green-800" },
      inactive: { label: language === "ar" ? "غير نشط" : "Inactive", color: "bg-gray-100 text-gray-800" },
      frozen: { label: language === "ar" ? "مجمد" : "Frozen", color: "bg-yellow-100 text-yellow-800" },
      closed: { label: language === "ar" ? "مغلق" : "Closed", color: "bg-red-100 text-red-800" },
    }
    const statusInfo = statuses[status as keyof typeof statuses] || {
      label: status,
      color: "bg-gray-100 text-gray-800",
    }
    return <Badge className={statusInfo.color}>{statusInfo.label}</Badge>
  }

  const getTransactionTypeBadge = (type: string) => {
    const types = {
      deposit: { label: language === "ar" ? "إيداع" : "Deposit", color: "bg-green-100 text-green-800" },
      withdrawal: { label: language === "ar" ? "سحب" : "Withdrawal", color: "bg-red-100 text-red-800" },
      transfer_in: { label: language === "ar" ? "تحويل وارد" : "Transfer In", color: "bg-blue-100 text-blue-800" },
      transfer_out: {
        label: language === "ar" ? "تحويل صادر" : "Transfer Out",
        color: "bg-orange-100 text-orange-800",
      },
      fee: { label: language === "ar" ? "رسوم" : "Fee", color: "bg-gray-100 text-gray-800" },
      interest: { label: language === "ar" ? "فوائد" : "Interest", color: "bg-purple-100 text-purple-800" },
    }
    const typeInfo = types[type as keyof typeof types] || { label: type, color: "bg-gray-100 text-gray-800" }
    return <Badge className={typeInfo.color}>{typeInfo.label}</Badge>
  }

  const formatCurrency = (amount: number, currency: string) => {
    const symbols = {
      SAR: "ر.س",
      USD: "$",
      EUR: "€",
      EGP: "ج.م",
      AED: "د.إ",
    }
    return `${amount.toLocaleString()} ${symbols[currency as keyof typeof symbols] || currency}`
  }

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
                <Building2 className="h-8 w-8 text-blue-600" />
                {language === "ar" ? "إدارة البنوك والحسابات" : "Bank & Account Management"}
              </h1>
              <p className="text-slate-600 mt-1">
                {language === "ar"
                  ? "إدارة شاملة للحسابات البنكية والمعاملات المالية"
                  : "Comprehensive bank account and financial transaction management"}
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
            <ExportDialog
              data={filteredAccounts}
              filename="bank_accounts"
              title={language === "ar" ? "قائمة الحسابات البنكية" : "Bank Accounts List"}
            />
            {hasPermission("write") && (
              <>
                <Dialog open={isAddTransactionDialogOpen} onOpenChange={setIsAddTransactionDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="bg-green-600 hover:bg-green-700 text-white">
                      <Plus className="h-4 w-4 mr-2" />
                      {language === "ar" ? "إضافة معاملة" : "Add Transaction"}
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>
                        {language === "ar" ? "إضافة معاملة بنكية جديدة" : "Add New Bank Transaction"}
                      </DialogTitle>
                      <DialogDescription>
                        {language === "ar" ? "أدخل تفاصيل المعاملة البنكية" : "Enter bank transaction details"}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid grid-cols-2 gap-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="accountId">{language === "ar" ? "الحساب البنكي *" : "Bank Account *"}</Label>
                        <Select onValueChange={(value) => setNewTransaction({ ...newTransaction, accountId: value })}>
                          <SelectTrigger>
                            <SelectValue placeholder={language === "ar" ? "اختر الحساب" : "Select account"} />
                          </SelectTrigger>
                          <SelectContent>
                            {accounts.map((account) => (
                              <SelectItem key={account.id} value={account.id}>
                                {account.bankName} - {account.accountNumber.slice(-4)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="transactionType">
                          {language === "ar" ? "نوع المعاملة *" : "Transaction Type *"}
                        </Label>
                        <Select
                          onValueChange={(value: any) =>
                            setNewTransaction({ ...newTransaction, transactionType: value })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder={language === "ar" ? "اختر النوع" : "Select type"} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="deposit">{language === "ar" ? "إيداع" : "Deposit"}</SelectItem>
                            <SelectItem value="withdrawal">{language === "ar" ? "سحب" : "Withdrawal"}</SelectItem>
                            <SelectItem value="transfer_in">
                              {language === "ar" ? "تحويل وارد" : "Transfer In"}
                            </SelectItem>
                            <SelectItem value="transfer_out">
                              {language === "ar" ? "تحويل صادر" : "Transfer Out"}
                            </SelectItem>
                            <SelectItem value="fee">{language === "ar" ? "رسوم" : "Fee"}</SelectItem>
                            <SelectItem value="interest">{language === "ar" ? "فوائد" : "Interest"}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="amount">{language === "ar" ? "المبلغ *" : "Amount *"}</Label>
                        <Input
                          id="amount"
                          type="number"
                          step="0.01"
                          value={newTransaction.amount}
                          onChange={(e) => setNewTransaction({ ...newTransaction, amount: Number(e.target.value) })}
                          placeholder="0.00"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="transactionDate">
                          {language === "ar" ? "تاريخ المعاملة *" : "Transaction Date *"}
                        </Label>
                        <Input
                          id="transactionDate"
                          type="date"
                          value={newTransaction.transactionDate}
                          onChange={(e) => setNewTransaction({ ...newTransaction, transactionDate: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="referenceNumber">{language === "ar" ? "رقم المرجع" : "Reference Number"}</Label>
                        <Input
                          id="referenceNumber"
                          value={newTransaction.referenceNumber}
                          onChange={(e) => setNewTransaction({ ...newTransaction, referenceNumber: e.target.value })}
                          placeholder={language === "ar" ? "رقم المرجع" : "Reference number"}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="category">{language === "ar" ? "الفئة" : "Category"}</Label>
                        <Input
                          id="category"
                          value={newTransaction.category}
                          onChange={(e) => setNewTransaction({ ...newTransaction, category: e.target.value })}
                          placeholder={language === "ar" ? "فئة المعاملة" : "Transaction category"}
                        />
                      </div>
                      <div className="col-span-2 space-y-2">
                        <Label htmlFor="description">{language === "ar" ? "الوصف *" : "Description *"}</Label>
                        <Textarea
                          id="description"
                          value={newTransaction.description}
                          onChange={(e) => setNewTransaction({ ...newTransaction, description: e.target.value })}
                          placeholder={language === "ar" ? "وصف المعاملة" : "Transaction description"}
                          rows={3}
                          required
                        />
                      </div>
                      <div className="col-span-2 space-y-2">
                        <Label htmlFor="notes">{language === "ar" ? "ملاحظات" : "Notes"}</Label>
                        <Textarea
                          id="notes"
                          value={newTransaction.notes}
                          onChange={(e) => setNewTransaction({ ...newTransaction, notes: e.target.value })}
                          placeholder={language === "ar" ? "ملاحظات إضافية" : "Additional notes"}
                          rows={2}
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" onClick={() => setIsAddTransactionDialogOpen(false)}>
                        {language === "ar" ? "إلغاء" : "Cancel"}
                      </Button>
                      <Button onClick={handleAddTransaction} className="bg-green-600 hover:bg-green-700">
                        {language === "ar" ? "إضافة المعاملة" : "Add Transaction"}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>

                <Dialog open={isAddAccountDialogOpen} onOpenChange={setIsAddAccountDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Plus className="h-4 w-4 mr-2" />
                      {language === "ar" ? "إضافة حساب بنكي" : "Add Bank Account"}
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>{language === "ar" ? "إضافة حساب بنكي جديد" : "Add New Bank Account"}</DialogTitle>
                      <DialogDescription>
                        {language === "ar" ? "أدخل تفاصيل الحساب البنكي الجديد" : "Enter new bank account details"}
                      </DialogDescription>
                    </DialogHeader>

                    <Tabs defaultValue="basic" className="w-full">
                      <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="basic">
                          {language === "ar" ? "البيانات الأساسية" : "Basic Info"}
                        </TabsTrigger>
                        <TabsTrigger value="manager">
                          {language === "ar" ? "مدير الحساب" : "Account Manager"}
                        </TabsTrigger>
                        <TabsTrigger value="settings">{language === "ar" ? "الإعدادات" : "Settings"}</TabsTrigger>
                      </TabsList>

                      <TabsContent value="basic" className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="bankName">{language === "ar" ? "اسم البنك *" : "Bank Name *"}</Label>
                            <Select onValueChange={(value) => setNewAccount({ ...newAccount, bankName: value })}>
                              <SelectTrigger>
                                <SelectValue placeholder={language === "ar" ? "اختر البنك" : "Select bank"} />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="البنك الأهلي السعودي">البنك الأهلي السعودي</SelectItem>
                                <SelectItem value="بنك الرياض">بنك الرياض</SelectItem>
                                <SelectItem value="البنك السعودي للاستثمار">البنك السعودي للاستثمار</SelectItem>
                                <SelectItem value="البنك السعودي الفرنسي">البنك السعودي الفرنسي</SelectItem>
                                <SelectItem value="بنك ساب">بنك ساب</SelectItem>
                                <SelectItem value="البنك العربي الوطني">البنك العربي الوطني</SelectItem>
                                <SelectItem value="بنك الجزيرة">بنك الجزيرة</SelectItem>
                                <SelectItem value="البنك الأول">البنك الأول</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="accountType">{language === "ar" ? "نوع الحساب *" : "Account Type *"}</Label>
                            <Select
                              onValueChange={(value: any) => setNewAccount({ ...newAccount, accountType: value })}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder={language === "ar" ? "اختر النوع" : "Select type"} />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="current">{language === "ar" ? "جاري" : "Current"}</SelectItem>
                                <SelectItem value="savings">{language === "ar" ? "توفير" : "Savings"}</SelectItem>
                                <SelectItem value="foreign_currency">
                                  {language === "ar" ? "عملات أجنبية" : "Foreign Currency"}
                                </SelectItem>
                                <SelectItem value="investment">
                                  {language === "ar" ? "استثماري" : "Investment"}
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="accountNumber">
                              {language === "ar" ? "رقم الحساب *" : "Account Number *"}
                            </Label>
                            <Input
                              id="accountNumber"
                              value={newAccount.accountNumber}
                              onChange={(e) => setNewAccount({ ...newAccount, accountNumber: e.target.value })}
                              placeholder="1234567890123456"
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="currency">{language === "ar" ? "العملة *" : "Currency *"}</Label>
                            <Select onValueChange={(value: any) => setNewAccount({ ...newAccount, currency: value })}>
                              <SelectTrigger>
                                <SelectValue placeholder={language === "ar" ? "اختر العملة" : "Select currency"} />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="SAR">ريال سعودي (SAR)</SelectItem>
                                <SelectItem value="USD">دولار أمريكي (USD)</SelectItem>
                                <SelectItem value="EUR">يورو (EUR)</SelectItem>
                                <SelectItem value="EGP">جنيه مصري (EGP)</SelectItem>
                                <SelectItem value="AED">درهم إماراتي (AED)</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="iban">{language === "ar" ? "رقم الآيبان *" : "IBAN *"}</Label>
                            <Input
                              id="iban"
                              value={newAccount.iban}
                              onChange={(e) => setNewAccount({ ...newAccount, iban: e.target.value })}
                              placeholder="SA1234567890123456789012"
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="swiftCode">{language === "ar" ? "رمز السويفت" : "SWIFT Code"}</Label>
                            <Input
                              id="swiftCode"
                              value={newAccount.swiftCode}
                              onChange={(e) => setNewAccount({ ...newAccount, swiftCode: e.target.value })}
                              placeholder="NCBKSARI"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="branchName">{language === "ar" ? "اسم الفرع" : "Branch Name"}</Label>
                            <Input
                              id="branchName"
                              value={newAccount.branchName}
                              onChange={(e) => setNewAccount({ ...newAccount, branchName: e.target.value })}
                              placeholder={language === "ar" ? "فرع الملك فهد" : "King Fahd Branch"}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="branchCode">{language === "ar" ? "رمز الفرع" : "Branch Code"}</Label>
                            <Input
                              id="branchCode"
                              value={newAccount.branchCode}
                              onChange={(e) => setNewAccount({ ...newAccount, branchCode: e.target.value })}
                              placeholder="001"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="openingDate">
                              {language === "ar" ? "تاريخ فتح الحساب" : "Opening Date"}
                            </Label>
                            <Input
                              id="openingDate"
                              type="date"
                              value={newAccount.openingDate}
                              onChange={(e) => setNewAccount({ ...newAccount, openingDate: e.target.value })}
                            />
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="manager" className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="accountManager">
                              {language === "ar" ? "اسم مدير الحساب" : "Account Manager Name"}
                            </Label>
                            <Input
                              id="accountManager"
                              value={newAccount.accountManager}
                              onChange={(e) => setNewAccount({ ...newAccount, accountManager: e.target.value })}
                              placeholder={language === "ar" ? "أحمد محمد السعيد" : "Ahmed Mohammed Al-Saeed"}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="managerPhone">
                              {language === "ar" ? "هاتف مدير الحساب" : "Manager Phone"}
                            </Label>
                            <Input
                              id="managerPhone"
                              value={newAccount.managerPhone}
                              onChange={(e) => setNewAccount({ ...newAccount, managerPhone: e.target.value })}
                              placeholder="+966112345678"
                            />
                          </div>
                          <div className="col-span-2 space-y-2">
                            <Label htmlFor="managerEmail">
                              {language === "ar" ? "بريد مدير الحساب" : "Manager Email"}
                            </Label>
                            <Input
                              id="managerEmail"
                              type="email"
                              value={newAccount.managerEmail}
                              onChange={(e) => setNewAccount({ ...newAccount, managerEmail: e.target.value })}
                              placeholder="manager@bank.com"
                            />
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="settings" className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="monthlyFees">{language === "ar" ? "الرسوم الشهرية" : "Monthly Fees"}</Label>
                            <Input
                              id="monthlyFees"
                              type="number"
                              step="0.01"
                              value={newAccount.monthlyFees}
                              onChange={(e) => setNewAccount({ ...newAccount, monthlyFees: Number(e.target.value) })}
                              placeholder="0.00"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="interestRate">
                              {language === "ar" ? "معدل الفائدة (%)" : "Interest Rate (%)"}
                            </Label>
                            <Input
                              id="interestRate"
                              type="number"
                              step="0.01"
                              value={newAccount.interestRate}
                              onChange={(e) => setNewAccount({ ...newAccount, interestRate: Number(e.target.value) })}
                              placeholder="0.00"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="overdraftLimit">
                              {language === "ar" ? "حد السحب على المكشوف" : "Overdraft Limit"}
                            </Label>
                            <Input
                              id="overdraftLimit"
                              type="number"
                              value={newAccount.overdraftLimit}
                              onChange={(e) => setNewAccount({ ...newAccount, overdraftLimit: Number(e.target.value) })}
                              placeholder="0"
                            />
                          </div>
                          <div className="col-span-2 space-y-2">
                            <Label htmlFor="notes">{language === "ar" ? "ملاحظات" : "Notes"}</Label>
                            <Textarea
                              id="notes"
                              value={newAccount.notes}
                              onChange={(e) => setNewAccount({ ...newAccount, notes: e.target.value })}
                              placeholder={language === "ar" ? "ملاحظات إضافية" : "Additional notes"}
                              rows={3}
                            />
                          </div>
                        </div>
                      </TabsContent>
                    </Tabs>

                    <div className="flex justify-end gap-2 mt-6">
                      <Button variant="outline" onClick={() => setIsAddAccountDialogOpen(false)}>
                        {language === "ar" ? "إلغاء" : "Cancel"}
                      </Button>
                      <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                        {language === "ar" ? "إضافة الحساب" : "Add Account"}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-100">
                    {language === "ar" ? "إجمالي الأرصدة" : "Total Balance"}
                  </p>
                  <p className="text-2xl font-bold">{formatCurrency(totalBalance, "SAR")}</p>
                </div>
                <DollarSign className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-100">
                    {language === "ar" ? "إجمالي الحسابات" : "Total Accounts"}
                  </p>
                  <p className="text-2xl font-bold">{totalAccounts}</p>
                </div>
                <Building2 className="h-8 w-8 text-green-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-purple-100">
                    {language === "ar" ? "الحسابات النشطة" : "Active Accounts"}
                  </p>
                  <p className="text-2xl font-bold">{activeAccounts}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-orange-100">
                    {language === "ar" ? "الإيرادات الشهرية" : "Monthly Income"}
                  </p>
                  <p className="text-2xl font-bold">{formatCurrency(monthlyIncome, "SAR")}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-orange-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="accounts" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="accounts">{language === "ar" ? "الحسابات البنكية" : "Bank Accounts"}</TabsTrigger>
            <TabsTrigger value="transactions">
              {language === "ar" ? "المعاملات البنكية" : "Bank Transactions"}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="accounts" className="space-y-6">
            {/* Search and Filter */}
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row items-center gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                    <Input
                      placeholder={
                        language === "ar"
                          ? "البحث في الحسابات (اسم البنك، رقم الحساب، الآيبان)"
                          : "Search accounts (bank name, account number, IBAN)"
                      }
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={filterCurrency} onValueChange={setFilterCurrency}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{language === "ar" ? "جميع العملات" : "All Currencies"}</SelectItem>
                      <SelectItem value="SAR">ريال سعودي (SAR)</SelectItem>
                      <SelectItem value="USD">دولار أمريكي (USD)</SelectItem>
                      <SelectItem value="EUR">يورو (EUR)</SelectItem>
                      <SelectItem value="EGP">جنيه مصري (EGP)</SelectItem>
                      <SelectItem value="AED">درهم إماراتي (AED)</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    {language === "ar" ? "تصفية متقدمة" : "Advanced Filter"}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Accounts Table */}
            <Card>
              <CardHeader>
                <CardTitle>{language === "ar" ? "قائمة الحسابات البنكية" : "Bank Accounts List"}</CardTitle>
                <CardDescription>
                  {language === "ar"
                    ? "عرض جميع الحسابات البنكية مع الأرصدة والتفاصيل"
                    : "View all bank accounts with balances and details"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>{language === "ar" ? "البنك" : "Bank"}</TableHead>
                        <TableHead>{language === "ar" ? "رقم الحساب" : "Account Number"}</TableHead>
                        <TableHead>{language === "ar" ? "النوع" : "Type"}</TableHead>
                        <TableHead>{language === "ar" ? "العملة" : "Currency"}</TableHead>
                        <TableHead>{language === "ar" ? "الرصيد" : "Balance"}</TableHead>
                        <TableHead>{language === "ar" ? "الرصيد المتاح" : "Available Balance"}</TableHead>
                        <TableHead>{language === "ar" ? "مدير الحساب" : "Account Manager"}</TableHead>
                        <TableHead>{language === "ar" ? "الحالة" : "Status"}</TableHead>
                        <TableHead>{language === "ar" ? "الإجراءات" : "Actions"}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredAccounts.map((account) => (
                        <TableRow key={account.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{account.bankName}</p>
                              <p className="text-sm text-slate-500">{account.branchName}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="font-mono">{account.accountNumber}</p>
                              <p className="text-sm text-slate-500">{account.iban}</p>
                            </div>
                          </TableCell>
                          <TableCell>{getAccountTypeBadge(account.accountType)}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{account.currency}</Badge>
                          </TableCell>
                          <TableCell className="font-bold text-green-600">
                            {formatCurrency(account.balance, account.currency)}
                          </TableCell>
                          <TableCell className="font-medium">
                            {formatCurrency(account.availableBalance, account.currency)}
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <p className="text-sm font-medium">{account.accountManager}</p>
                              <div className="flex items-center gap-1 text-xs text-slate-500">
                                <Phone className="h-3 w-3" />
                                {account.managerPhone}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>{getStatusBadge(account.status)}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  setSelectedAccount(account)
                                  setIsViewAccountDialogOpen(true)
                                }}
                              >
                                <Eye className="h-3 w-3" />
                              </Button>
                              {hasPermission("write") && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    setSelectedAccount(account)
                                    setIsEditAccountDialogOpen(true)
                                  }}
                                >
                                  <Edit className="h-3 w-3" />
                                </Button>
                              )}
                              {hasPermission("delete") && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleDeleteAccount(account.id)}
                                  className="text-red-600 hover:text-red-700"
                                >
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transactions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{language === "ar" ? "المعاملات البنكية الأخيرة" : "Recent Bank Transactions"}</CardTitle>
                <CardDescription>
                  {language === "ar"
                    ? "عرض جميع المعاملات البنكية مع التفاصيل"
                    : "View all bank transactions with details"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>{language === "ar" ? "التاريخ" : "Date"}</TableHead>
                        <TableHead>{language === "ar" ? "الحساب" : "Account"}</TableHead>
                        <TableHead>{language === "ar" ? "النوع" : "Type"}</TableHead>
                        <TableHead>{language === "ar" ? "المبلغ" : "Amount"}</TableHead>
                        <TableHead>{language === "ar" ? "الوصف" : "Description"}</TableHead>
                        <TableHead>{language === "ar" ? "المرجع" : "Reference"}</TableHead>
                        <TableHead>{language === "ar" ? "الرصيد بعد المعاملة" : "Balance After"}</TableHead>
                        <TableHead>{language === "ar" ? "الحالة" : "Status"}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {transactions.map((transaction) => (
                        <TableRow key={transaction.id}>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {new Date(transaction.transactionDate).toLocaleDateString(
                                language === "ar" ? "ar-SA" : "en-US",
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium text-sm">{transaction.accountName}</p>
                              <p className="text-xs text-slate-500">{transaction.currency}</p>
                            </div>
                          </TableCell>
                          <TableCell>{getTransactionTypeBadge(transaction.transactionType)}</TableCell>
                          <TableCell
                            className={`font-bold ${
                              transaction.transactionType === "deposit" || transaction.transactionType === "transfer_in"
                                ? "text-green-600"
                                : "text-red-600"
                            }`}
                          >
                            {transaction.transactionType === "withdrawal" ||
                            transaction.transactionType === "transfer_out"
                              ? "-"
                              : "+"}
                            {formatCurrency(transaction.amount, transaction.currency)}
                          </TableCell>
                          <TableCell className="max-w-xs truncate">{transaction.description}</TableCell>
                          <TableCell className="font-mono text-sm">{transaction.referenceNumber}</TableCell>
                          <TableCell className="font-medium">
                            {formatCurrency(transaction.balanceAfter, transaction.currency)}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                transaction.status === "completed"
                                  ? "default"
                                  : transaction.status === "pending"
                                    ? "secondary"
                                    : "destructive"
                              }
                            >
                              {transaction.status === "completed"
                                ? language === "ar"
                                  ? "مكتملة"
                                  : "Completed"
                                : transaction.status === "pending"
                                  ? language === "ar"
                                    ? "معلقة"
                                    : "Pending"
                                  : language === "ar"
                                    ? "فاشلة"
                                    : "Failed"}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* View Account Dialog */}
        <Dialog open={isViewAccountDialogOpen} onOpenChange={setIsViewAccountDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{language === "ar" ? "تفاصيل الحساب البنكي" : "Bank Account Details"}</DialogTitle>
            </DialogHeader>
            {selectedAccount && (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Building2 className="h-8 w-8 text-blue-600" />
                  <div>
                    <h3 className="font-semibold text-lg">{selectedAccount.bankName}</h3>
                    <p className="text-sm text-slate-500">{selectedAccount.branchName}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-slate-600">
                      {language === "ar" ? "رقم الحساب" : "Account Number"}
                    </Label>
                    <p className="text-sm font-mono">{selectedAccount.accountNumber}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-slate-600">{language === "ar" ? "النوع" : "Type"}</Label>
                    <div className="mt-1">{getAccountTypeBadge(selectedAccount.accountType)}</div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-slate-600">
                      {language === "ar" ? "الآيبان" : "IBAN"}
                    </Label>
                    <p className="text-sm font-mono">{selectedAccount.iban}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-slate-600">
                      {language === "ar" ? "رمز السويفت" : "SWIFT Code"}
                    </Label>
                    <p className="text-sm">{selectedAccount.swiftCode}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-slate-600">
                      {language === "ar" ? "الرصيد" : "Balance"}
                    </Label>
                    <p className="text-sm font-bold text-green-600">
                      {formatCurrency(selectedAccount.balance, selectedAccount.currency)}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-slate-600">
                      {language === "ar" ? "الرصيد المتاح" : "Available Balance"}
                    </Label>
                    <p className="text-sm font-medium">
                      {formatCurrency(selectedAccount.availableBalance, selectedAccount.currency)}
                    </p>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-slate-600">
                    {language === "ar" ? "مدير الحساب" : "Account Manager"}
                  </Label>
                  <div className="mt-1 space-y-1">
                    <p className="text-sm font-medium">{selectedAccount.accountManager}</p>
                    <div className="flex items-center gap-4 text-sm text-slate-500">
                      <div className="flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        {selectedAccount.managerPhone}
                      </div>
                      <div className="flex items-center gap-1">
                        <Mail className="h-3 w-3" />
                        {selectedAccount.managerEmail}
                      </div>
                    </div>
                  </div>
                </div>
                {selectedAccount.notes && (
                  <div>
                    <Label className="text-sm font-medium text-slate-600">
                      {language === "ar" ? "ملاحظات" : "Notes"}
                    </Label>
                    <p className="text-sm">{selectedAccount.notes}</p>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </main>
    </div>
  )
}
