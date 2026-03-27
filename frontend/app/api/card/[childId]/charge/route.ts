import { NextRequest, NextResponse } from "next/server"
import { MOCK_CARDS, MOCK_BALANCES, MOCK_TRANSACTIONS, getUserById } from "@/lib/mockData"
import { extractBearerToken, parseToken } from "@/lib/auth"

// Simulates a card purchase — enforces freeze + daily/weekly limits
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ childId: string }> }
) {
  const token = extractBearerToken(req.headers.get("authorization"))
  if (!token || !parseToken(token)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { childId } = await params

  const user = getUserById(childId)
  if (!user || user.role === "parent") {
    return NextResponse.json({ error: "Child not found" }, { status: 404 })
  }

  const body = await req.json().catch(() => null)
  if (!body || typeof body.amount !== "number" || !body.description) {
    return NextResponse.json(
      { error: "Required: amount (number), description (string)" },
      { status: 400 }
    )
  }

  const { amount, description, category = "shopping" } = body

  if (amount <= 0) {
    return NextResponse.json({ error: "Amount must be positive" }, { status: 400 })
  }

  const card = MOCK_CARDS[childId]
  const balances = MOCK_BALANCES[childId]

  if (!card || !balances) {
    return NextResponse.json({ error: "Card or account not found" }, { status: 404 })
  }

  // Check: card frozen
  if (card.frozen) {
    return NextResponse.json(
      { error: "CARD_FROZEN", message: "Η κάρτα είναι παγωμένη." },
      { status: 403 }
    )
  }

  // Check: sufficient spend balance
  if (balances.spend < amount) {
    return NextResponse.json(
      { error: "INSUFFICIENT_FUNDS", message: "Ανεπαρκές υπόλοιπο." },
      { status: 402 }
    )
  }

  // Check: daily limit
  if (card.dailyLimit > 0 && card.spentToday + amount > card.dailyLimit) {
    return NextResponse.json(
      {
        error: "LIMIT_EXCEEDED",
        limitType: "daily",
        limit: card.dailyLimit,
        spentToday: card.spentToday,
        requested: amount,
        message: `Υπέρβαση ημερήσιου ορίου (${card.dailyLimit}€).`,
      },
      { status: 402 }
    )
  }

  // Check: weekly limit
  if (card.weeklyLimit > 0 && card.spentThisWeek + amount > card.weeklyLimit) {
    return NextResponse.json(
      {
        error: "LIMIT_EXCEEDED",
        limitType: "weekly",
        limit: card.weeklyLimit,
        spentThisWeek: card.spentThisWeek,
        requested: amount,
        message: `Υπέρβαση εβδομαδιαίου ορίου (${card.weeklyLimit}€).`,
      },
      { status: 402 }
    )
  }

  // All checks passed — apply the charge
  balances.spend -= amount
  balances.total -= amount
  card.spentToday += amount
  card.spentThisWeek += amount

  const newTx = {
    id: `tx-${Date.now()}`,
    amount,
    description,
    category,
    bucket: "spend" as const,
    date: new Date().toISOString(),
    type: "debit" as const,
  }
  MOCK_TRANSACTIONS[childId]?.unshift(newTx)

  return NextResponse.json(
    {
      success: true,
      transaction: newTx,
      newSpendBalance: balances.spend,
      spentToday: card.spentToday,
      spentThisWeek: card.spentThisWeek,
    },
    { status: 200 }
  )
}
