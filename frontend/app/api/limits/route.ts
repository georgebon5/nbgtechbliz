import { NextRequest, NextResponse } from "next/server"
import { MOCK_CARDS, getUserById } from "@/lib/mockData"
import { extractBearerToken, parseToken } from "@/lib/auth"

export async function POST(req: NextRequest) {
  const token = extractBearerToken(req.headers.get("authorization"))
  if (!token || !parseToken(token)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await req.json().catch(() => null)
  if (!body || !body.childId) {
    return NextResponse.json(
      { error: "Required: childId" },
      { status: 400 }
    )
  }

  const { childId, dailyLimit, weeklyLimit } = body

  const child = getUserById(childId)
  if (!child || child.role === "parent") {
    return NextResponse.json({ error: "Child not found" }, { status: 404 })
  }

  const card = MOCK_CARDS[childId]
  if (!card) {
    return NextResponse.json({ error: "Card not found" }, { status: 404 })
  }

  if (typeof dailyLimit === "number" && dailyLimit >= 0) {
    card.dailyLimit = dailyLimit
  }
  if (typeof weeklyLimit === "number" && weeklyLimit >= 0) {
    card.weeklyLimit = weeklyLimit
  }

  return NextResponse.json(
    {
      success: true,
      childId,
      dailyLimit: card.dailyLimit,
      weeklyLimit: card.weeklyLimit,
    },
    { status: 200 }
  )
}
