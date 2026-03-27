import { NextRequest, NextResponse } from "next/server"
import { MOCK_GAMIFICATION, getUserById } from "@/lib/mockData"
import {
  getLevelForXP,
  XP_AWARDS,
  COIN_AWARDS,
  checkNewBadges,
} from "@/lib/gamification"

// POST /api/gamification/award
// Body: { childId, action, xp?, coins? }
// action = one of XP_AWARDS keys, OR pass xp/coins directly
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)

  if (!body || !body.childId) {
    return NextResponse.json({ error: "Required: childId" }, { status: 400 })
  }

  const { childId, action, xp: rawXP, coins: rawCoins } = body

  const user = getUserById(childId)
  if (!user || user.role === "parent") {
    return NextResponse.json({ error: "Child not found" }, { status: 404 })
  }

  const data = MOCK_GAMIFICATION[childId]
  if (!data) {
    return NextResponse.json({ error: "Gamification data not found" }, { status: 404 })
  }

  // Resolve XP and coins from action or direct values
  const xpGain   = rawXP   ?? (action ? (XP_AWARDS[action]   ?? 0) : 0)
  const coinGain = rawCoins ?? (action ? (COIN_AWARDS[action] ?? 0) : 0)

  if (xpGain === 0 && coinGain === 0) {
    return NextResponse.json(
      { error: `Unknown action '${action}'. Valid: ${Object.keys(XP_AWARDS).join(", ")}` },
      { status: 400 }
    )
  }

  const prevLevel = getLevelForXP(data.xp).level

  // Apply awards
  data.xp    += xpGain
  data.coins += coinGain

  const { level: newLevel, name: levelName, nextLevelXP } = getLevelForXP(data.xp)
  data.level = newLevel

  const leveledUp = newLevel > prevLevel

  // Check for new badges
  const newBadges = checkNewBadges(data.xp, data.level, data.streak, data.badges)
  data.badges.push(...newBadges)

  return NextResponse.json(
    {
      success: true,
      childId,
      action: action ?? "manual",
      awarded: { xp: xpGain, coins: coinGain },
      totals: {
        xp: data.xp,
        coins: data.coins,
        level: data.level,
        levelName,
        nextLevelXP,
        streak: data.streak,
      },
      leveledUp,
      newBadges,
    },
    { status: 200 }
  )
}
