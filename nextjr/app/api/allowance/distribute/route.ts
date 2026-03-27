import { NextRequest, NextResponse } from "next/server"
import { MOCK_BALANCES, MOCK_TRANSACTIONS, getUserById } from "@/lib/mockData"
import { extractBearerToken, parseToken } from "@/lib/auth"

// Default allocation percentages (parent can customize — stored in-memory for hackathon)
const DEFAULT_ALLOCATION = {
  spend: 0.4,  // 40%
  save: 0.35,  // 35%
  give: 0.1,   // 10%
  invest: 0.15, // 15%
}

// In-memory custom allocations per child
const customAllocations: Record<string, typeof DEFAULT_ALLOCATION> = {}

export async function POST(req: NextRequest) {
  const token = extractBearerToken(req.headers.get("authorization"))
  if (!token || !parseToken(token)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await req.json().catch(() => null)
  if (!body || !body.childId || typeof body.amount !== "number") {
    return NextResponse.json(
      { error: "Required: childId (string), amount (number)" },
      { status: 400 }
    )
  }

  const { childId, amount, allocation } = body

  const child = getUserById(childId)
  if (!child || child.role === "parent") {
    return NextResponse.json({ error: "Child not found" }, { status: 404 })
  }

  if (amount <= 0) {
    return NextResponse.json({ error: "Amount must be positive" }, { status: 400 })
  }

  // Use custom allocation if provided, otherwise default
  const alloc = allocation ?? customAllocations[childId] ?? DEFAULT_ALLOCATION

  const distribution = {
    spend: parseFloat((amount * alloc.spend).toFixed(2)),
    save: parseFloat((amount * alloc.save).toFixed(2)),
    give: parseFloat((amount * alloc.give).toFixed(2)),
    invest: parseFloat((amount * alloc.invest).toFixed(2)),
  }

  // Apply to mock balances
  if (MOCK_BALANCES[childId]) {
    MOCK_BALANCES[childId].spend += distribution.spend
    MOCK_BALANCES[childId].save += distribution.save
    MOCK_BALANCES[childId].give += distribution.give
    MOCK_BALANCES[childId].invest += distribution.invest
    MOCK_BALANCES[childId].total += amount
  }

  // Record as a transaction
  const newTx = {
    id: `tx-${Date.now()}`,
    amount,
    description: "Χαρτζιλίκι",
    category: "allowance",
    bucket: "spend" as const,
    date: new Date().toISOString(),
    type: "credit" as const,
  }
  MOCK_TRANSACTIONS[childId]?.unshift(newTx)

  return NextResponse.json(
    {
      success: true,
      childId,
      amount,
      distribution,
      newBalances: MOCK_BALANCES[childId],
    },
    { status: 200 }
  )
}
