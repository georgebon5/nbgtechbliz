import type { Badge } from "@/types/api"

// ─── Level Thresholds (from 05_gamification.md) ───────────────────────────────

export const LEVELS = [
  { level: 1, name: "Αρχάριος",         minXP: 0 },
  { level: 2, name: "Coin Collector",   minXP: 201 },
  { level: 3, name: "Smart Spender",    minXP: 501 },
  { level: 4, name: "Goal Setter",      minXP: 1001 },
  { level: 5, name: "Budget Pro",       minXP: 2001 },
  { level: 6, name: "Savings Master",   minXP: 4001 },
  { level: 7, name: "Financial Wizard", minXP: 7001 },
  { level: 8, name: "NBG Ambassador",   minXP: 11001 },
]

export function getLevelForXP(xp: number): { level: number; name: string; nextLevelXP: number | null } {
  let current = LEVELS[0]
  for (const lvl of LEVELS) {
    if (xp >= lvl.minXP) current = lvl
    else break
  }
  const nextIndex = LEVELS.findIndex((l) => l.level === current.level) + 1
  const nextLevelXP = nextIndex < LEVELS.length ? LEVELS[nextIndex].minXP : null
  return { level: current.level, name: current.name, nextLevelXP }
}

// ─── XP Awards (from 05_gamification.md) ─────────────────────────────────────

export const XP_AWARDS: Record<string, number> = {
  mission_completed:   100,
  quiz_perfect:         50,
  daily_login:          10,
  savings_milestone:    75,
  friend_challenge:     40,
}

export const COIN_AWARDS: Record<string, number> = {
  mission_completed:    20,
  quiz_correct:          5,
  daily_login:           2,
  savings_milestone:    25,
  savings_goal_done:   100,
  streak_7_days:        50,
  friend_challenge_win: 30,
  first_in_category:    10,
  chore_completed:      15,
}

// ─── Badge Checks ─────────────────────────────────────────────────────────────

export function checkNewBadges(
  xp: number,
  level: number,
  streak: number,
  existingBadges: Badge[]
): Badge[] {
  const earned = existingBadges.map((b) => b.id)
  const newBadges: Badge[] = []

  const now = new Date().toISOString()

  const candidates: Omit<Badge, "earnedAt">[] = [
    { id: "first_steps",   name: "First Steps",    icon: "👣", tier: "bronze" },
    { id: "coin_starter",  name: "Coin Starter",   icon: "🪙", tier: "bronze" },
    { id: "mission_start", name: "Mission Start",  icon: "🚀", tier: "bronze" },
    { id: "streak_master", name: "Streak Master",  icon: "🔥", tier: "silver" },
    { id: "fin_wizard",    name: "Financial Wizard",icon: "🧙", tier: "gold"   },
    { id: "nbg_ambassador",name: "NBG Ambassador", icon: "🏆", tier: "nbg_special" },
  ]

  for (const c of candidates) {
    if (earned.includes(c.id)) continue

    let shouldAward = false
    if (c.id === "first_steps")    shouldAward = xp > 0
    if (c.id === "coin_starter")   shouldAward = xp >= 10
    if (c.id === "mission_start")  shouldAward = xp >= 100
    if (c.id === "streak_master")  shouldAward = streak >= 7
    if (c.id === "fin_wizard")     shouldAward = level >= 7
    if (c.id === "nbg_ambassador") shouldAward = level >= 8

    if (shouldAward) newBadges.push({ ...c, earnedAt: now })
  }

  return newBadges
}

// ─── Health Score ─────────────────────────────────────────────────────────────

export function calcHealthScore({
  savingsRate,       // 0–1: save bucket / total income this month
  missionsThisMonth, // number completed
  budgetAdherence,   // 0–1: days within limit / total days
  streak,            // current streak days
}: {
  savingsRate: number
  missionsThisMonth: number
  budgetAdherence: number
  streak: number
}): { score: number; label: string } {
  const savingsPart    = Math.min(savingsRate, 1) * 35
  const missionsPart   = Math.min(missionsThisMonth / 5, 1) * 25
  const budgetPart     = Math.min(budgetAdherence, 1) * 25
  const streakPart     = Math.min(streak / 30, 1) * 15

  const score = Math.round(savingsPart + missionsPart + budgetPart + streakPart)

  let label = "Ας δουλέψουμε μαζί 🤝"
  if (score >= 80) label = "Εξαιρετικός! 🌟"
  else if (score >= 60) label = "Καλός αποταμιευτής 👍"
  else if (score >= 40) label = "Μπορείς καλύτερα 💪"

  return { score, label }
}
