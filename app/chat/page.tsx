"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { useAuth } from "@/contexts/AuthContext"
import { useLanguage } from "@/contexts/LanguageContext"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import Header from "@/components/Header"
import {
  MessageSquare,
  Send,
  Users,
  Phone,
  Video,
  MoreVertical,
  Paperclip,
  Smile,
  Search,
  Pin,
  Download,
  Trash2,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { format } from "date-fns"
import { ar, enUS } from "date-fns/locale"

interface Message {
  id: string
  senderId: string
  senderName: string
  content: string
  timestamp: string
  type: "text" | "file" | "image"
  fileName?: string
  fileUrl?: string
  isRead: boolean
  isPinned: boolean
}

interface ChatRoom {
  id: string
  name: string
  type: "general" | "team" | "department"
  members: string[]
  lastMessage?: Message
  unreadCount: number
  createdAt: string
}

export default function ChatPage() {
  const { user, users } = useAuth()
  const { language } = useLanguage()
  const router = useRouter()
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const [chatRooms, setChatRooms] = useState<ChatRoom[]>([])
  const [selectedRoom, setSelectedRoom] = useState<ChatRoom | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [typingUsers, setTypingUsers] = useState<string[]>([])

  useEffect(() => {
    if (!user) {
      router.push("/")
      return
    }

    loadChatRooms()
    loadMessages()

    // Simulate real-time updates
    const interval = setInterval(() => {
      simulateIncomingMessages()
      updateTypingStatus()
    }, 5000)

    return () => clearInterval(interval)
  }, [user, router])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const loadChatRooms = () => {
    const savedRooms = localStorage.getItem("trust_chat_rooms")
    if (savedRooms) {
      setChatRooms(JSON.parse(savedRooms))
    } else {
      // Initialize default rooms
      const defaultRooms: ChatRoom[] = [
        {
          id: "1",
          name: language === "ar" ? "القناة العامة" : "General Channel",
          type: "general",
          members: users.map((u) => u.id),
          unreadCount: 0,
          createdAt: new Date().toISOString(),
        },
        {
          id: "2",
          name: language === "ar" ? "فريق المبيعات" : "Sales Team",
          type: "team",
          members: users.filter((u) => u.role === "manager" || u.role === "editor").map((u) => u.id),
          unreadCount: 0,
          createdAt: new Date().toISOString(),
        },
        {
          id: "3",
          name: language === "ar" ? "قسم المالية" : "Finance Department",
          type: "department",
          members: users.filter((u) => u.role === "admin" || u.role === "manager").map((u) => u.id),
          unreadCount: 0,
          createdAt: new Date().toISOString(),
        },
      ]
      setChatRooms(defaultRooms)
      localStorage.setItem("trust_chat_rooms", JSON.stringify(defaultRooms))
      if (defaultRooms.length > 0) {
        setSelectedRoom(defaultRooms[0])
      }
    }
  }

  const loadMessages = () => {
    if (!selectedRoom) return

    const savedMessages = localStorage.getItem(`trust_messages_${selectedRoom.id}`)
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages))
    } else {
      // Initialize with welcome message
      const welcomeMessage: Message = {
        id: "1",
        senderId: "system",
        senderName: "النظام",
        content:
          language === "ar"
            ? `مرحباً بك في ${selectedRoom.name}! يمكنك بدء المحادثة الآن.`
            : `Welcome to ${selectedRoom.name}! You can start chatting now.`,
        timestamp: new Date().toISOString(),
        type: "text",
        isRead: true,
        isPinned: false,
      }
      setMessages([welcomeMessage])
      localStorage.setItem(`trust_messages_${selectedRoom.id}`, JSON.stringify([welcomeMessage]))
    }
  }

  const simulateIncomingMessages = () => {
    if (!selectedRoom || !user) return

    // 20% chance of receiving a message
    if (Math.random() > 0.8) {
      const otherUsers = users.filter((u) => u.id !== user.id && selectedRoom.members.includes(u.id))
      if (otherUsers.length > 0) {
        const randomUser = otherUsers[Math.floor(Math.random() * otherUsers.length)]
        const sampleMessages = [
          language === "ar" ? "تم تحديث البيانات" : "Data has been updated",
          language === "ar" ? "يرجى مراجعة التقرير" : "Please review the report",
          language === "ar" ? "تم إكمال المهمة" : "Task completed",
          language === "ar" ? "هل يمكنك المساعدة؟" : "Can you help?",
          language === "ar" ? "شكراً على الدعم" : "Thanks for the support",
        ]

        const newMsg: Message = {
          id: Date.now().toString(),
          senderId: randomUser.id,
          senderName: randomUser.fullName || randomUser.username,
          content: sampleMessages[Math.floor(Math.random() * sampleMessages.length)],
          timestamp: new Date().toISOString(),
          type: "text",
          isRead: false,
          isPinned: false,
        }

        setMessages((prev) => {
          const updated = [...prev, newMsg]
          localStorage.setItem(`trust_messages_${selectedRoom.id}`, JSON.stringify(updated))
          return updated
        })

        // Update unread count
        setChatRooms((prev) =>
          prev.map((room) =>
            room.id === selectedRoom.id ? { ...room, unreadCount: room.unreadCount + 1, lastMessage: newMsg } : room,
          ),
        )
      }
    }
  }

  const updateTypingStatus = () => {
    if (!selectedRoom || !user) return

    // Simulate typing indicators
    if (Math.random() > 0.7) {
      const otherUsers = users.filter((u) => u.id !== user.id && selectedRoom.members.includes(u.id))
      if (otherUsers.length > 0) {
        const randomUser = otherUsers[Math.floor(Math.random() * otherUsers.length)]
        setTypingUsers([randomUser.fullName || randomUser.username])
        setTimeout(() => setTypingUsers([]), 3000)
      }
    }
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedRoom || !user) return

    const message: Message = {
      id: Date.now().toString(),
      senderId: user.id,
      senderName: user.fullName || user.username,
      content: newMessage,
      timestamp: new Date().toISOString(),
      type: "text",
      isRead: true,
      isPinned: false,
    }

    const updatedMessages = [...messages, message]
    setMessages(updatedMessages)
    localStorage.setItem(`trust_messages_${selectedRoom.id}`, JSON.stringify(updatedMessages))

    // Update last message in room
    setChatRooms((prev) => prev.map((room) => (room.id === selectedRoom.id ? { ...room, lastMessage: message } : room)))

    setNewMessage("")
    setIsTyping(false)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handlePinMessage = (messageId: string) => {
    const updatedMessages = messages.map((msg) => (msg.id === messageId ? { ...msg, isPinned: !msg.isPinned } : msg))
    setMessages(updatedMessages)
    if (selectedRoom) {
      localStorage.setItem(`trust_messages_${selectedRoom.id}`, JSON.stringify(updatedMessages))
    }
  }

  const handleDeleteMessage = (messageId: string) => {
    if (confirm(language === "ar" ? "هل تريد حذف هذه الرسالة؟" : "Delete this message?")) {
      const updatedMessages = messages.filter((msg) => msg.id !== messageId)
      setMessages(updatedMessages)
      if (selectedRoom) {
        localStorage.setItem(`trust_messages_${selectedRoom.id}`, JSON.stringify(updatedMessages))
      }
    }
  }

  const handleSelectRoom = (room: ChatRoom) => {
    setSelectedRoom(room)
    // Mark as read
    setChatRooms((prev) => prev.map((r) => (r.id === room.id ? { ...r, unreadCount: 0 } : r)))

    // Load messages for selected room
    const savedMessages = localStorage.getItem(`trust_messages_${room.id}`)
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages))
    }
  }

  const exportChat = () => {
    if (!selectedRoom) return

    const chatData = {
      room: selectedRoom.name,
      exportDate: new Date().toISOString(),
      messages: messages.map((msg) => ({
        sender: msg.senderName,
        content: msg.content,
        timestamp: new Date(msg.timestamp).toLocaleString(language === "ar" ? "ar-SA" : "en-US"),
      })),
    }

    const dataStr = JSON.stringify(chatData, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `chat-${selectedRoom.name}-${new Date().toISOString().split("T")[0]}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const filteredRooms = chatRooms.filter((room) => room.name.toLowerCase().includes(searchTerm.toLowerCase()))

  if (!user) return null

  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 ${language === "ar" ? "rtl" : "ltr"}`}
    >
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-800 mb-2 flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl">
                <MessageSquare className="h-6 w-6 text-white" />
              </div>
              {language === "ar" ? "الدردشة الجماعية" : "Group Chat"}
            </h1>
            <p className="text-slate-600">
              {language === "ar" ? "تواصل مع فريقك في الوقت الفعلي" : "Communicate with your team in real-time"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6 h-[calc(100vh-250px)]">
          {/* Sidebar - Chat Rooms */}
          <Card className="col-span-12 md:col-span-4 lg:col-span-3">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center justify-between">
                <span>{language === "ar" ? "القنوات" : "Channels"}</span>
                <Badge variant="secondary">{chatRooms.length}</Badge>
              </CardTitle>
              <div className="relative mt-2">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                <Input
                  placeholder={language === "ar" ? "بحث..." : "Search..."}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[calc(100vh-400px)]">
                <div className="space-y-1 p-2">
                  {filteredRooms.map((room) => (
                    <button
                      key={room.id}
                      onClick={() => handleSelectRoom(room)}
                      className={`w-full text-left p-3 rounded-lg transition-colors ${
                        selectedRoom?.id === room.id
                          ? "bg-gradient-to-r from-purple-100 to-pink-100 border-2 border-purple-300"
                          : "hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-sm">{room.name}</span>
                        {room.unreadCount > 0 && (
                          <Badge variant="destructive" className="h-5 w-5 p-0 flex items-center justify-center text-xs">
                            {room.unreadCount}
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Users className="h-3 w-3" />
                        <span>{room.members.length}</span>
                        {room.lastMessage && (
                          <span className="truncate flex-1">
                            {room.lastMessage.content.substring(0, 20)}
                            {room.lastMessage.content.length > 20 ? "..." : ""}
                          </span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Main Chat Area */}
          <Card className="col-span-12 md:col-span-8 lg:col-span-9 flex flex-col">
            {selectedRoom ? (
              <>
                {/* Chat Header */}
                <CardHeader className="pb-3 border-b">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{selectedRoom.name}</CardTitle>
                      <p className="text-sm text-slate-500 flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        {selectedRoom.members.length}{" "}
                        {language === "ar" ? "أعضاء" : selectedRoom.members.length === 1 ? "member" : "members"}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon">
                        <Phone className="h-5 w-5" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Video className="h-5 w-5" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={exportChat}>
                        <Download className="h-5 w-5" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>

                {/* Messages Area */}
                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-4">
                    {messages.map((message) => {
                      const isOwnMessage = message.senderId === user.id
                      const sender = users.find((u) => u.id === message.senderId)

                      return (
                        <div key={message.id} className={`flex gap-3 ${isOwnMessage ? "flex-row-reverse" : ""}`}>
                          <Avatar className="h-8 w-8 flex-shrink-0">
                            <AvatarFallback className="bg-gradient-to-br from-purple-600 to-pink-600 text-white text-xs">
                              {message.senderName.charAt(0)}
                            </AvatarFallback>
                          </Avatar>

                          <div className={`flex-1 ${isOwnMessage ? "items-end" : "items-start"} flex flex-col`}>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-semibold">{message.senderName}</span>
                              <span className="text-xs text-slate-400">
                                {format(new Date(message.timestamp), "HH:mm", {
                                  locale: language === "ar" ? ar : enUS,
                                })}
                              </span>
                              {message.isPinned && <Pin className="h-3 w-3 text-blue-600" />}
                            </div>

                            <div
                              className={`relative group max-w-[70%] p-3 rounded-lg ${
                                isOwnMessage
                                  ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                                  : "bg-slate-100 text-slate-800"
                              }`}
                            >
                              <p className="text-sm whitespace-pre-wrap break-words">{message.content}</p>

                              {/* Message Actions */}
                              <div
                                className={`absolute ${isOwnMessage ? "left-0" : "right-0"} top-0 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1`}
                              >
                                <Button
                                  variant="secondary"
                                  size="icon"
                                  className="h-6 w-6"
                                  onClick={() => handlePinMessage(message.id)}
                                >
                                  <Pin className="h-3 w-3" />
                                </Button>
                                {isOwnMessage && (
                                  <Button
                                    variant="destructive"
                                    size="icon"
                                    className="h-6 w-6"
                                    onClick={() => handleDeleteMessage(message.id)}
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </Button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    })}

                    {/* Typing Indicator */}
                    {typingUsers.length > 0 && (
                      <div className="flex gap-3 text-sm text-slate-500 italic">
                        <div className="flex gap-1 items-center">
                          <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
                          <span
                            className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.2s" }}
                          ></span>
                          <span
                            className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.4s" }}
                          ></span>
                        </div>
                        <span>
                          {typingUsers.join(", ")} {language === "ar" ? "يكتب..." : "is typing..."}
                        </span>
                      </div>
                    )}

                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                {/* Message Input */}
                <div className="p-4 border-t">
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon">
                      <Paperclip className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Smile className="h-5 w-5" />
                    </Button>
                    <Input
                      placeholder={language === "ar" ? "اكتب رسالة..." : "Type a message..."}
                      value={newMessage}
                      onChange={(e) => {
                        setNewMessage(e.target.value)
                        setIsTyping(e.target.value.length > 0)
                      }}
                      onKeyPress={handleKeyPress}
                      className="flex-1"
                    />
                    <Button
                      onClick={handleSendMessage}
                      disabled={!newMessage.trim()}
                      className="bg-gradient-to-r from-purple-600 to-pink-600"
                    >
                      <Send className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-slate-400">
                <div className="text-center">
                  <MessageSquare className="h-16 w-16 mx-auto mb-4 opacity-20" />
                  <p>{language === "ar" ? "اختر قناة للبدء" : "Select a channel to start"}</p>
                </div>
              </div>
            )}
          </Card>
        </div>
      </main>
    </div>
  )
}
