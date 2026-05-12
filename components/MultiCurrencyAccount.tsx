"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useLanguage } from "@/contexts/LanguageContext"
import { Plus, ArrowUpDown, Calendar, Globe } from "lucide-react"

interface CurrencyAccount {
  id: string
  accountType: "customer" | "supplier"
  entityId: string
  entityName: string
  currency: "SAR" | "USD" | "EGP" | "EUR" | "AED"
  balance: number
  creditLimit: number
  exchangeRate: number
  lastTransaction: string
  status: "active" | "inactive" | "frozen"
  notes: string
}

interface CurrencyTransaction {
  id: string
  accountId: string
  transactionType: "debit" | "credit" | "exchange"
  amount: number
  currency: string
  exchangeRate?: number
  convertedAmount?: number
  convertedCurrency?: string
  description: string
  referenceNumber: string
  transactionDate: string
  balanceAfter: number
}

interface MultiCurrencyAccountProps {
  entityType: "customer" | "supplier"
  entityId: string
  entityName: string
}

export default function MultiCurrencyAccount({ entityType, entityId, entityName }: MultiCurrencyAccountProps) {
  const { language } = useLanguage()

  const [accounts, setAccounts] = useState<CurrencyAccount[]>([
    {
      id: "1",
      accountType: entityType,
      entityId,
      entityName,
      currency: "SAR",
      balance: 125000,
      creditLimit: 200000,
      exchangeRate: 1,
      lastTransaction: "2024-01-25",
      status: "active",
      notes: "الحساب الرئيسي بالريال السعودي",
    },
    {
      id: "2",
      accountType: entityType,
      entityId,
      entityName,
      currency: "USD",
      balance: 15000,
      creditLimit: 25000,
      exchangeRate: 3.75,
      lastTransaction: "2024-01-20",
      status: "active",
      notes: "حساب العملاء بالخارج - دولار أمريكي",
    },
    {
      id: "3",
      accountType: entityType,
      entityId,
      entityName,
      currency: "EGP",
      balance: 85000,
      creditLimit: 150000,
      exchangeRate: 0.12,
      lastTransaction: "2024-01-22",
      status: "active",
      notes: "حساب العملاء والموردين المصريين",
    },
  ])

  const [transactions, setTransactions] = useState<CurrencyTransaction[]>([
    {
      id: "1",
      accountId: "1",
      transactionType: "credit",
      amount: 25000,
      currency: "SAR",
      description: "دفعة من العميل - فاتورة INV-2024-001",
      referenceNumber: "PAY-2024-001",
      transactionDate: "2024-01-25",
      balanceAfter: 125000,
    },
    {
      id: "2",
      accountId: "2",
      transactionType: "debit",
      amount: 5000,
      currency: "USD",
      exchangeRate: 3.75,
      convertedAmount: 18750,
      convertedCurrency: "SAR",
      description: "مبيعات للعملاء بالخارج",
      referenceNumber: "INV-2024-002",
      transactionDate: "2024-01-20",
      balanceAfter: 15000,
    },
    {
      id: "3",
      accountId: "3",
      transactionType: "exchange",
      amount: 10000,
      currency: "EGP",
      exchangeRate: 0.12,
      convertedAmount: 1200,
      convertedCurrency: "SAR",
      description: "تحويل عملة من الجنيه المصري للريال",
      referenceNumber: "EXC-2024-001",
      transactionDate: "2024-01-22",
      balanceAfter: 85000,
    },
  ])

  const [isAddAccountDialogOpen, setIsAddAccountDialogOpen] = useState(false)
  const [isAddTransactionDialogOpen, setIsAddTransactionDialogOpen] = useState(false)
  const [newAccount, setNewAccount] = useState({
    currency: "SAR" as const,
    creditLimit: 0,
    notes: "",
  })
  const [newTransaction, setNewTransaction] = useState({
    accountId: "",
    transactionType: "debit" as const,
    amount: 0,
    description: "",
    referenceNumber: "",
    transactionDate: new Date().toISOString().split("T")[0],
  })

  const exchangeRates = {
    SAR: 1,
    USD: 3.75,
    EGP: 0.12,
    EUR: 4.1,
    AED: 1.02,
  }

  const handleAddAccount = () => {
    if (!newAccount.currency) {
      alert(language === "ar" ? "يرجى اختيار العملة" : "Please select currency")
      return
    }

    const account: CurrencyAccount = {
      id: Date.now().toString(),
      accountType: entityType,
      entityId,
      entityName,
      ...newAccount,
      balance: 0,
      exchangeRate: exchangeRates[newAccount.currency],
      lastTransaction: new Date().toISOString().split("T")[0],
      status: "active",
    }

    setAccounts([...accounts, account])
    setNewAccount({
      currency: "SAR",
      creditLimit: 0,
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

    const balanceChange = newTransaction.transactionType === "credit" ? newTransaction.amount : -newTransaction.amount
    const newBalance = selectedAccount.balance + balanceChange

    const transaction: CurrencyTransaction = {
      id: Date.now().toString(),
      ...newTransaction,
      currency: selectedAccount.currency,
      exchangeRate: selectedAccount.exchangeRate,
      convertedAmount: newTransaction.amount * selectedAccount.exchangeRate,
      convertedCurrency: "SAR",
      balanceAfter: newBalance,
    }

    setTransactions([...transactions, transaction])

    // Update account balance
    const updatedAccounts = accounts.map((acc) =>
      acc.id === newTransaction.accountId
        ? { ...acc, balance: newBalance, lastTransaction: newTransaction.transactionDate }
        : acc,
    )
    setAccounts(updatedAccounts)

    setNewTransaction({
      accountId: "",
      transactionType: "debit",
      amount: 0,
      description: "",
      referenceNumber: "",
      transactionDate: new Date().toISOString().split("T")[0],
    })
    setIsAddTransactionDialogOpen(false)
  }

  const getTotalBalanceInSAR = () => {
    return accounts.reduce((total, account) => {
      return total + account.balance * account.exchangeRate
    }, 0)
  }

  const getCurrencyBadge = (currency: string) => {
    const colors = {
      SAR: "bg-green-100 text-green-800",
      USD: "bg-blue-100 text-blue-800",
      EGP: "bg-yellow-100 text-yellow-800",
      EUR: "bg-purple-100 text-purple-800",
      AED: "bg-orange-100 text-orange-800",
    }
    return <Badge className={colors[currency as keyof typeof colors] || "bg-gray-100 text-gray-800"}>{currency}</Badge>
  }

  const getStatusBadge = (status: string) => {
    const statuses = {
      active: { label: language === "ar" ? "نشط" : "Active", color: "bg-green-100 text-green-800" },
      inactive: { label: language === "ar" ? "غير نشط" : "Inactive", color: "bg-gray-100 text-gray-800" },
      frozen: { label: language === "ar" ? "مجمد" : "Frozen", color: "bg-red-100 text-red-800" },
    }
    const statusInfo = statuses[status as keyof typeof statuses] || {
      label: status,
      color: "bg-gray-100 text-gray-800",
    }
    return <Badge className={statusInfo.color}>{statusInfo.label}</Badge>
  }

  const getTransactionTypeBadge = (type: string) => {
    const types = {
      debit: { label: language === "ar" ? "مدين" : "Debit", color: "bg-red-100 text-red-800" },
      credit: { label: language === "ar" ? "دائن" : "Credit", color: "bg-green-100 text-green-800" },
      exchange: { label: language === "ar" ? "تحويل عملة" : "Exchange", color: "bg-blue-100 text-blue-800" },
    }
    const typeInfo = types[type as keyof typeof types] || {
      label: type,
      color: "bg-gray-100 text-gray-800",
    }
    return <Badge className={typeInfo.color}>{typeInfo.label}</Badge>
  }

  const formatCurrency = (amount: number, currency: string) => {
    const symbols = {
      SAR: "ر.س",
      USD: "$",
      EGP: "ج.م",
      EUR: "€",
      AED: "د.إ",
    }
    return `${amount.toLocaleString()} ${symbols[currency as keyof typeof symbols] || currency}`
  }

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            {language === "ar" ? "الحسابات متعددة العملات" : "Multi-Currency Accounts"}
          </CardTitle>
          <CardDescription>
            {entityName} - {language === "ar" ? "إجمالي الرصيد:" : "Total Balance:"}{" "}
            {formatCurrency(getTotalBalanceInSAR(), "SAR")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-center">
                <p className="text-sm text-slate-600">{language === "ar" ? "عدد الحسابات" : "Accounts"}</p>
                <p className="text-2xl font-bold">{accounts.length}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-slate-600">{language === "ar" ? "العملات" : "Currencies"}</p>
                <div className="flex gap-1 mt-1">
                  {[...new Set(accounts.map((acc) => acc.currency))].map((currency) => (
                    <Badge key={currency} variant="outline" className="text-xs">
                      {currency}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Dialog open={isAddTransactionDialogOpen} onOpenChange={setIsAddTransactionDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    {language === "ar" ? "معاملة" : "Transaction"}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{language === "ar" ? "إضافة معاملة جديدة" : "Add New Transaction"}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>{language === "ar" ? "الحساب" : "Account"}</Label>
                      <Select onValueChange={(value) => setNewTransaction({ ...newTransaction, accountId: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder={language === "ar" ? "اختر الحساب" : "Select account"} />
                        </SelectTrigger>
                        <SelectContent>
                          {accounts.map((account) => (
                            <SelectItem key={account.id} value={account.id}>
                              {account.currency} - {formatCurrency(account.balance, account.currency)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>{language === "ar" ? "نوع المعاملة" : "Transaction Type"}</Label>
                        <Select
                          onValueChange={(value: any) =>
                            setNewTransaction({ ...newTransaction, transactionType: value })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="debit">{language === "ar" ? "مدين" : "Debit"}</SelectItem>
                            <SelectItem value="credit">{language === "ar" ? "دائن" : "Credit"}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>{language === "ar" ? "المبلغ" : "Amount"}</Label>
                        <Input
                          type="number"
                          step="0.01"
                          value={newTransaction.amount}
                          onChange={(e) => setNewTransaction({ ...newTransaction, amount: Number(e.target.value) })}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>{language === "ar" ? "الوصف" : "Description"}</Label>
                      <Input
                        value={newTransaction.description}
                        onChange={(e) => setNewTransaction({ ...newTransaction, description: e.target.value })}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>{language === "ar" ? "رقم المرجع" : "Reference"}</Label>
                        <Input
                          value={newTransaction.referenceNumber}
                          onChange={(e) => setNewTransaction({ ...newTransaction, referenceNumber: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>{language === "ar" ? "التاريخ" : "Date"}</Label>
                        <Input
                          type="date"
                          value={newTransaction.transactionDate}
                          onChange={(e) => setNewTransaction({ ...newTransaction, transactionDate: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" onClick={() => setIsAddTransactionDialogOpen(false)}>
                        {language === "ar" ? "إلغاء" : "Cancel"}
                      </Button>
                      <Button onClick={handleAddTransaction}>{language === "ar" ? "إضافة" : "Add"}</Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>

              <Dialog open={isAddAccountDialogOpen} onOpenChange={setIsAddAccountDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    {language === "ar" ? "حساب جديد" : "New Account"}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>
                      {language === "ar" ? "إضافة حساب بعملة جديدة" : "Add New Currency Account"}
                    </DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>{language === "ar" ? "العملة" : "Currency"}</Label>
                      <Select onValueChange={(value: any) => setNewAccount({ ...newAccount, currency: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder={language === "ar" ? "اختر العملة" : "Select currency"} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="SAR">ريال سعودي (SAR)</SelectItem>
                          <SelectItem value="USD">دولار أمريكي (USD)</SelectItem>
                          <SelectItem value="EGP">جنيه مصري (EGP)</SelectItem>
                          <SelectItem value="EUR">يورو (EUR)</SelectItem>
                          <SelectItem value="AED">درهم إماراتي (AED)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>{language === "ar" ? "حد الائتمان" : "Credit Limit"}</Label>
                      <Input
                        type="number"
                        value={newAccount.creditLimit}
                        onChange={(e) => setNewAccount({ ...newAccount, creditLimit: Number(e.target.value) })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>{language === "ar" ? "ملاحظات" : "Notes"}</Label>
                      <Input
                        value={newAccount.notes}
                        onChange={(e) => setNewAccount({ ...newAccount, notes: e.target.value })}
                      />
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" onClick={() => setIsAddAccountDialogOpen(false)}>
                        {language === "ar" ? "إلغاء" : "Cancel"}
                      </Button>
                      <Button onClick={handleAddAccount}>{language === "ar" ? "إضافة" : "Add"}</Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Accounts and Transactions Tabs */}
      <Tabs defaultValue="accounts" className="space-y-4">
        <TabsList>
          <TabsTrigger value="accounts">{language === "ar" ? "الحسابات" : "Accounts"}</TabsTrigger>
          <TabsTrigger value="transactions">{language === "ar" ? "المعاملات" : "Transactions"}</TabsTrigger>
        </TabsList>

        <TabsContent value="accounts">
          <Card>
            <CardHeader>
              <CardTitle>{language === "ar" ? "حسابات العملات" : "Currency Accounts"}</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{language === "ar" ? "العملة" : "Currency"}</TableHead>
                    <TableHead>{language === "ar" ? "الرصيد" : "Balance"}</TableHead>
                    <TableHead>{language === "ar" ? "المعادل بالريال" : "SAR Equivalent"}</TableHead>
                    <TableHead>{language === "ar" ? "حد الائتمان" : "Credit Limit"}</TableHead>
                    <TableHead>{language === "ar" ? "سعر الصرف" : "Exchange Rate"}</TableHead>
                    <TableHead>{language === "ar" ? "آخر معاملة" : "Last Transaction"}</TableHead>
                    <TableHead>{language === "ar" ? "الحالة" : "Status"}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {accounts.map((account) => (
                    <TableRow key={account.id}>
                      <TableCell>{getCurrencyBadge(account.currency)}</TableCell>
                      <TableCell className={`font-bold ${account.balance >= 0 ? "text-green-600" : "text-red-600"}`}>
                        {formatCurrency(account.balance, account.currency)}
                      </TableCell>
                      <TableCell className="font-medium">
                        {formatCurrency(account.balance * account.exchangeRate, "SAR")}
                      </TableCell>
                      <TableCell>{formatCurrency(account.creditLimit, account.currency)}</TableCell>
                      <TableCell className="font-mono text-sm">
                        1 {account.currency} = {account.exchangeRate} SAR
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(account.lastTransaction).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US")}
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(account.status)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions">
          <Card>
            <CardHeader>
              <CardTitle>{language === "ar" ? "المعاملات الأخيرة" : "Recent Transactions"}</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{language === "ar" ? "التاريخ" : "Date"}</TableHead>
                    <TableHead>{language === "ar" ? "النوع" : "Type"}</TableHead>
                    <TableHead>{language === "ar" ? "المبلغ" : "Amount"}</TableHead>
                    <TableHead>{language === "ar" ? "المعادل بالريال" : "SAR Equivalent"}</TableHead>
                    <TableHead>{language === "ar" ? "الوصف" : "Description"}</TableHead>
                    <TableHead>{language === "ar" ? "المرجع" : "Reference"}</TableHead>
                    <TableHead>{language === "ar" ? "الرصيد بعد المعاملة" : "Balance After"}</TableHead>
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
                      <TableCell>{getTransactionTypeBadge(transaction.transactionType)}</TableCell>
                      <TableCell
                        className={`font-bold ${
                          transaction.transactionType === "credit" ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {transaction.transactionType === "debit" ? "-" : "+"}
                        {formatCurrency(transaction.amount, transaction.currency)}
                      </TableCell>
                      <TableCell className="font-medium">
                        {transaction.convertedAmount && transaction.convertedCurrency ? (
                          <div className="flex items-center gap-1">
                            <ArrowUpDown className="h-3 w-3" />
                            {formatCurrency(transaction.convertedAmount, transaction.convertedCurrency)}
                          </div>
                        ) : (
                          "-"
                        )}
                      </TableCell>
                      <TableCell className="max-w-xs truncate">{transaction.description}</TableCell>
                      <TableCell className="font-mono text-sm">{transaction.referenceNumber}</TableCell>
                      <TableCell className="font-medium">
                        {formatCurrency(transaction.balanceAfter, transaction.currency)}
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
  )
}
