import type {
  User,
  AccountBalances,
  Transaction,
  CardInfo,
  GamificationData,
  MoneyRequest,
  Notification,
} from "@/types/api"

// ─── Users ────────────────────────────────────────────────────────────────────

export const MOCK_USERS: User[] = [
  {
    id: "parent-1",
    name: "Γιώργος Παπαδόπουλος",
    email: "parent@demo.com",
    role: "parent",
    avatar: "/avatars/parent.png",
  },
  {
    id: "child-1",
    name: "Νίκος Παπαδόπουλος",
    email: "nikos@demo.com",
    role: "explorer", // age 10
    avatar: "/avatars/solon.png",
    age: 10,
    parentId: "parent-1",
  },
  {
    id: "child-2",
    name: "Μαρία Παπαδοπούλου",
    email: "maria@demo.com",
    role: "navigator", // age 15
    avatar: "/avatars/artemis.png",
    age: 15,
    parentId: "parent-1",
  },
]

// Password is "demo" for all users (mock — no hashing needed)
export const MOCK_CREDENTIALS: Record<string, string> = {
  "parent@demo.com": "demo",
  "nikos@demo.com": "demo",
  "maria@demo.com": "demo",
}

// ─── Accounts ─────────────────────────────────────────────────────────────────

export const MOCK_BALANCES: Record<string, AccountBalances> = {
  "child-1": {
    spend: 12.5,
    save: 45.0,
    give: 5.0,
    invest: 17.5,
    total: 80.0,
  },
  "child-2": {
    spend: 28.0,
    save: 120.0,
    give: 15.0,
    invest: 87.0,
    total: 250.0,
  },
}

// ─── Transactions ─────────────────────────────────────────────────────────────

export const MOCK_TRANSACTIONS: Record<string, Transaction[]> = {
  "child-1": [
    {
      id: "tx-1",
      amount: 3.5,
      description: "Κανταρίνης Snack Bar",
      category: "food",
      bucket: "spend",
      date: "2026-03-27T10:30:00Z",
      type: "debit",
    },
    {
      id: "tx-2",
      amount: 20.0,
      description: "Χαρτζιλίκι από τον μπαμπά",
      category: "allowance",
      bucket: "spend",
      date: "2026-03-26T09:00:00Z",
      type: "credit",
    },
    {
      id: "tx-3",
      amount: 2.0,
      description: "UNICEF Greece",
      category: "donation",
      bucket: "give",
      date: "2026-03-25T14:00:00Z",
      type: "debit",
    },
    {
      id: "tx-4",
      amount: 5.0,
      description: "NBG Junior Savings",
      category: "savings",
      bucket: "save",
      date: "2026-03-24T09:00:00Z",
      type: "credit",
    },
    {
      id: "tx-5",
      amount: 1.8,
      description: "Περίπτερο",
      category: "shopping",
      bucket: "spend",
      date: "2026-03-23T16:45:00Z",
      type: "debit",
    },
  ],
  "child-2": [
    {
      id: "tx-6",
      amount: 15.0,
      description: "Βιβλιοπωλείο Παπασωτηρίου",
      category: "education",
      bucket: "spend",
      date: "2026-03-27T11:00:00Z",
      type: "debit",
    },
    {
      id: "tx-7",
      amount: 50.0,
      description: "Χαρτζιλίκι Μάρτιος",
      category: "allowance",
      bucket: "spend",
      date: "2026-03-25T09:00:00Z",
      type: "credit",
    },
    {
      id: "tx-8",
      amount: 10.0,
      description: "NBG Invest Simulator",
      category: "investment",
      bucket: "invest",
      date: "2026-03-24T10:00:00Z",
      type: "credit",
    },
    {
      id: "tx-9",
      amount: 5.0,
      description: "Δώρο στον Νίκο",
      category: "transfer",
      bucket: "give",
      date: "2026-03-22T12:00:00Z",
      type: "debit",
    },
    {
      id: "tx-10",
      amount: 8.0,
      description: "Σινεμά Village",
      category: "entertainment",
      bucket: "spend",
      date: "2026-03-20T19:00:00Z",
      type: "debit",
    },
  ],
}

// ─── Cards ────────────────────────────────────────────────────────────────────

export const MOCK_CARDS: Record<string, CardInfo> = {
  "child-1": {
    childId: "child-1",
    last4: "4242",
    frozen: false,
    dailyLimit: 10,
    weeklyLimit: 30,
    spentToday: 3.5,
    spentThisWeek: 5.3,
  },
  "child-2": {
    childId: "child-2",
    last4: "8819",
    frozen: false,
    dailyLimit: 30,
    weeklyLimit: 100,
    spentToday: 15.0,
    spentThisWeek: 28.0,
  },
}

// ─── Gamification ─────────────────────────────────────────────────────────────

export const MOCK_GAMIFICATION: Record<string, GamificationData> = {
  "child-1": {
    childId: "child-1",
    xp: 340,
    level: 3,
    coins: 85,
    streak: 5,
    badges: [
      {
        id: "b-1",
        name: "Πρώτη Αποταμίευση",
        icon: "🐷",
        tier: "bronze",
        earnedAt: "2026-03-01T00:00:00Z",
      },
      {
        id: "b-2",
        name: "Streak 5 ημερών",
        icon: "🔥",
        tier: "silver",
        earnedAt: "2026-03-27T00:00:00Z",
      },
    ],
  },
  "child-2": {
    childId: "child-2",
    xp: 1200,
    level: 6,
    coins: 320,
    streak: 14,
    badges: [
      {
        id: "b-3",
        name: "Επενδυτής Jr.",
        icon: "📈",
        tier: "gold",
        earnedAt: "2026-03-10T00:00:00Z",
      },
      {
        id: "b-4",
        name: "NBG Champion",
        icon: "🏆",
        tier: "nbg_special",
        earnedAt: "2026-03-20T00:00:00Z",
      },
    ],
  },
}

// ─── Money Requests ───────────────────────────────────────────────────────────

export const MOCK_REQUESTS: MoneyRequest[] = [
  {
    id: "req-1",
    childId: "child-1",
    childName: "Νίκος",
    amount: 5.0,
    reason: "Για βιβλίο στη βιβλιοθήκη",
    status: "pending",
    createdAt: "2026-03-27T08:00:00Z",
  },
  {
    id: "req-2",
    childId: "child-2",
    childName: "Μαρία",
    amount: 20.0,
    reason: "Εκδρομή σχολείου",
    status: "pending",
    createdAt: "2026-03-26T18:00:00Z",
  },
]

// ─── Notifications ────────────────────────────────────────────────────────────

export const MOCK_NOTIFICATIONS: Record<string, Notification[]> = {
  "parent-1": [
    {
      id: "n-1",
      userId: "parent-1",
      title: "Αίτημα χρημάτων",
      body: "Ο Νίκος ζητά 5€ για βιβλίο.",
      type: "request",
      read: false,
      createdAt: "2026-03-27T08:00:00Z",
    },
    {
      id: "n-2",
      userId: "parent-1",
      title: "Αίτημα χρημάτων",
      body: "Η Μαρία ζητά 20€ για εκδρομή.",
      type: "request",
      read: false,
      createdAt: "2026-03-26T18:00:00Z",
    },
  ],
  "child-1": [
    {
      id: "n-3",
      userId: "child-1",
      title: "Νέο Badge! 🔥",
      body: "Κέρδισες το badge 'Streak 5 ημερών'!",
      type: "achievement",
      read: false,
      createdAt: "2026-03-27T00:00:00Z",
    },
  ],
  "child-2": [
    {
      id: "n-4",
      userId: "child-2",
      title: "Level Up! 🎉",
      body: "Ανέβηκες στο Level 6!",
      type: "achievement",
      read: true,
      createdAt: "2026-03-20T00:00:00Z",
    },
  ],
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function getUserByEmail(email: string): User | undefined {
  return MOCK_USERS.find((u) => u.email === email)
}

export function getUserById(id: string): User | undefined {
  return MOCK_USERS.find((u) => u.id === id)
}

export function getChildrenOfParent(parentId: string): User[] {
  return MOCK_USERS.filter((u) => u.parentId === parentId)
}
