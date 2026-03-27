// Shared types contract between Dev1 (API) and Dev2 (UI)
// Dev2 imports from here — do not change shapes without coordinating

export type Role = "parent" | "explorer" | "navigator"

export type User = {
  id: string
  name: string
  email: string
  role: Role
  avatar: string
  age?: number
  parentId?: string // set for child accounts
}

export type AccountBalances = {
  spend: number
  save: number
  give: number
  invest: number
  total: number
}

export type Transaction = {
  id: string
  amount: number
  description: string
  category: string
  bucket: "spend" | "save" | "give" | "invest"
  date: string
  type: "debit" | "credit"
}

export type CardInfo = {
  childId: string
  last4: string
  frozen: boolean
  dailyLimit: number
  weeklyLimit: number
  spentToday: number
  spentThisWeek: number
}

export type GamificationData = {
  childId: string
  xp: number
  level: number
  coins: number
  streak: number
  badges: Badge[]
}

export type Badge = {
  id: string
  name: string
  icon: string
  tier: "bronze" | "silver" | "gold" | "nbg_special"
  earnedAt: string
}

export type MoneyRequest = {
  id: string
  childId: string
  childName: string
  amount: number
  reason: string
  status: "pending" | "approved" | "rejected"
  createdAt: string
}

export type Notification = {
  id: string
  userId: string
  title: string
  body: string
  type: "request" | "approval" | "achievement" | "alert"
  read: boolean
  createdAt: string
}

export type AuthResponse = {
  token: string
  user: User
}
