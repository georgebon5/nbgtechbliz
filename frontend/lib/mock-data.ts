// ─── Types ───────────────────────────────────────────────────────────────────

export type MoodStatus = "green" | "yellow" | "red";
export type CardStatus = "active" | "frozen" | "blocked";
export type RequestStatus = "pending" | "approved" | "rejected";
export type ChoreStatus = "pending" | "completed" | "approved";

export interface Bucket {
  id: "spend" | "save" | "give" | "invest";
  emoji: string;
  label: string;
  amount: number;
  pct: number;
  color: string;
}

export interface Child {
  id: string;
  name: string;
  age: number;
  role: "explorer" | "navigator";
  avatar: string;
  balance: number;
  spendingToday: number;
  spendingLimit: number;
  cardStatus: CardStatus;
  mood: MoodStatus;
  lastActivity: string;
  missionsCompleted: number;
  streakDays: number;
  buckets: Bucket[];
  recentTransactions: Transaction[];
}

export interface Transaction {
  id: number;
  emoji: string;
  merchant: string;
  amount: number;
  time: string;
  category: string;
}

export interface MoneyRequest {
  id: string;
  childId: string;
  childName: string;
  childAvatar: string;
  amount: number;
  reason: string;
  requestedAt: string;
  lastRequestAmount: number;
  lastRequestDaysAgo: number;
  status: RequestStatus;
}

export interface Chore {
  id: string;
  childId: string;
  childName: string;
  title: string;
  rewardEur: number;
  rewardCoins: number;
  status: ChoreStatus;
  dueDate: string;
}

export interface SmartAlert {
  id: string;
  type: "limit_exceeded" | "unusual" | "milestone" | "mission";
  childName: string;
  message: string;
  time: string;
  emoji: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

export const MOCK_CHILDREN: Child[] = [
  {
    id: "child_1",
    name: "Νίκος",
    age: 11,
    role: "explorer",
    avatar: "Ν",
    balance: 45.2,
    spendingToday: 8.5,
    spendingLimit: 10,
    cardStatus: "active",
    mood: "yellow",
    lastActivity: "2ω πριν",
    missionsCompleted: 3,
    streakDays: 5,
    buckets: [
      { id: "spend", emoji: "💸", label: "Ξοδεύω",     amount: 28.0, pct: 62, color: "#F59E0B" },
      { id: "save",  emoji: "🏦", label: "Αποταμιεύω", amount: 14.0, pct: 31, color: "#06D6A0" },
      { id: "give",  emoji: "🌱", label: "Προσφέρω",   amount:  3.2, pct:  7, color: "#818CF8" },
      { id: "invest",emoji: "📈", label: "Επενδύω",    amount:  0.0, pct:  0, color: "#00B4D8" },
    ],
    recentTransactions: [
      { id: 1, emoji: "🎮", merchant: "PlayStation Store", amount: -9.99, time: "Σήμερα 10:15", category: "Gaming" },
      { id: 2, emoji: "🍕", merchant: "Domino's Pizza",    amount: -4.50, time: "Χθες 14:32",   category: "Φαγητό" },
      { id: 3, emoji: "🚌", merchant: "ΟΑΣΑ",              amount: -1.50, time: "Χθες 08:20",   category: "Μεταφορές" },
    ],
  },
  {
    id: "child_2",
    name: "Μαρία",
    age: 15,
    role: "navigator",
    avatar: "Μ",
    balance: 98.3,
    spendingToday: 3.2,
    spendingLimit: 20,
    cardStatus: "active",
    mood: "green",
    lastActivity: "5ω πριν",
    missionsCompleted: 5,
    streakDays: 12,
    buckets: [
      { id: "spend", emoji: "💸", label: "Ξοδεύω",     amount: 55.0, pct: 56, color: "#F59E0B" },
      { id: "save",  emoji: "🏦", label: "Αποταμιεύω", amount: 30.0, pct: 31, color: "#06D6A0" },
      { id: "give",  emoji: "🌱", label: "Προσφέρω",   amount:  5.5, pct:  6, color: "#818CF8" },
      { id: "invest",emoji: "📈", label: "Επενδύω",    amount:  7.8, pct:  8, color: "#00B4D8" },
    ],
    recentTransactions: [
      { id: 1, emoji: "📚", merchant: "Public",           amount: -12.0, time: "Σήμερα 11:00", category: "Εκπαίδευση" },
      { id: 2, emoji: "🛍️", merchant: "Zara",             amount: -18.0, time: "Χθες 16:30",   category: "Shopping" },
      { id: 3, emoji: "🍕", merchant: "Everest",          amount:  -4.5, time: "Χθες 13:10",   category: "Φαγητό" },
    ],
  },
];

export const MOCK_REQUESTS: MoneyRequest[] = [
  {
    id: "req_1",
    childId: "child_1",
    childName: "Νίκος",
    childAvatar: "Ν",
    amount: 12,
    reason: "Για σινεμά με φίλους",
    requestedAt: "Πριν 10 λεπτά",
    lastRequestAmount: 10,
    lastRequestDaysAgo: 14,
    status: "pending",
  },
  {
    id: "req_2",
    childId: "child_2",
    childName: "Μαρία",
    childAvatar: "Μ",
    amount: 25,
    reason: "Βιβλία για σχολείο",
    requestedAt: "Πριν 2 ώρες",
    lastRequestAmount: 20,
    lastRequestDaysAgo: 7,
    status: "pending",
  },
];

export const MOCK_CHORES: Chore[] = [
  {
    id: "chore_1",
    childId: "child_1",
    childName: "Νίκος",
    title: "Καθάρισε το δωμάτιό σου",
    rewardEur: 2,
    rewardCoins: 50,
    status: "completed",
    dueDate: "Σήμερα",
  },
  {
    id: "chore_2",
    childId: "child_2",
    childName: "Μαρία",
    title: "Τρέξε πλυντήριο",
    rewardEur: 3,
    rewardCoins: 60,
    status: "pending",
    dueDate: "Αύριο",
  },
  {
    id: "chore_3",
    childId: "child_1",
    childName: "Νίκος",
    title: "Βγάλε σκυλί βόλτα",
    rewardEur: 2,
    rewardCoins: 40,
    status: "approved",
    dueDate: "Χθες",
  },
];

export const MOCK_ALERTS: SmartAlert[] = [
  {
    id: "alert_1",
    type: "limit_exceeded",
    childName: "Νίκος",
    message: "Νίκος ξόδεψε €8 σε gaming — όριο €10/μήνα",
    time: "Πριν 1 ώρα",
    emoji: "⚠️",
  },
  {
    id: "alert_2",
    type: "milestone",
    childName: "Μαρία",
    message: "Μαρία έφτασε 50% στον στόχο «Νέο Laptop» 🎉",
    time: "Πριν 3 ώρες",
    emoji: "🎯",
  },
  {
    id: "alert_3",
    type: "mission",
    childName: "Μαρία",
    message: "Μαρία ολοκλήρωσε 5 missions αυτή την εβδομάδα",
    time: "Χθες",
    emoji: "🏆",
  },
];
