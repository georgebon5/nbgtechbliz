import { NextRequest, NextResponse } from "next/server"
import {
  MOCK_REQUESTS,
  MOCK_BALANCES,
  MOCK_TRANSACTIONS,
  MOCK_NOTIFICATIONS,
  getUserById,
} from "@/lib/mockData"
import type { Notification } from "@/types/api"

// POST /api/requests/:id/approve
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  const request = MOCK_REQUESTS.find((r) => r.id === id)
  if (!request) {
    return NextResponse.json({ error: "Request not found" }, { status: 404 })
  }

  if (request.status !== "pending") {
    return NextResponse.json(
      { error: `Request already ${request.status}` },
      { status: 409 }
    )
  }

  // Mark approved
  request.status = "approved"

  // Add amount to child's spend bucket
  const balances = MOCK_BALANCES[request.childId]
  if (balances) {
    balances.spend += request.amount
    balances.total += request.amount
  }

  // Log transaction
  MOCK_TRANSACTIONS[request.childId]?.unshift({
    id: `tx-${Date.now()}`,
    amount: request.amount,
    description: `Έγκριση: "${request.reason}"`,
    category: "allowance",
    bucket: "spend",
    date: new Date().toISOString(),
    type: "credit",
  })

  // Notify child
  const child = getUserById(request.childId)
  const notification: Notification = {
    id: `n-${Date.now()}`,
    userId: request.childId,
    title: "Αίτημα εγκρίθηκε! 🎉",
    body: `Έλαβες ${request.amount}€ για "${request.reason}"`,
    type: "approval",
    read: false,
    createdAt: new Date().toISOString(),
  }
  if (!MOCK_NOTIFICATIONS[request.childId]) MOCK_NOTIFICATIONS[request.childId] = []
  MOCK_NOTIFICATIONS[request.childId].unshift(notification)

  return NextResponse.json(
    {
      success: true,
      request,
      newSpendBalance: balances?.spend ?? null,
    },
    { status: 200 }
  )
}
