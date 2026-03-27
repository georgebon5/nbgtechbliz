import { NextRequest, NextResponse } from "next/server"
import { MOCK_GAMIFICATION, getUserById } from "@/lib/mockData"
import { getLevelForXP, calcHealthScore } from "@/lib/gamification"

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ childId: string }> }
) {
  const { childId } = await params

  const user = getUserById(childId)
  if (!user || user.role === "parent") {
    return NextResponse.json({ error: "Child not found" }, { status: 404 })
  }

  const data = MOCK_GAMIFICATION[childId]
  if (!data) {
    return NextResponse.json({ error: "Gamification data not found" }, { status: 404 })
  }

  const { level, name: levelName, nextLevelXP } = getLevelForXP(data.xp)

  // Mock health score inputs (in real app would come from financial data)
  const healthScore = calcHealthScore({
    savingsRate: 0.35,
    missionsThisMonth: level,
    budgetAdherence: 0.8,
    streak: data.streak,
  })

  return NextResponse.json(
    {
      ...data,
      level,
      levelName,
      nextLevelXP,
      xpToNextLevel: nextLevelXP ? nextLevelXP - data.xp : null,
      healthScore,
    },
    { status: 200 }
  )
}
