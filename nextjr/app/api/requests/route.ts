import { NextRequest, NextResponse } from "next/server"
import {
  MOCK_REQUESTS,
  MOCK_NOTIFICATIONS,
  getUserById,
  getChildrenOfParent,
} from "@/lib/mockData"
import type { MoneyRequest, Notification } from "@/types/api"

// GET /api/requests?parentId=parent-1  — parent sees all pending requests
// GET /api/requests?childId=child-1    — child sees their own requests
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const parentId = searchParams.get("parentId")
  const childId = searchParams.get("childId")

  if (parentId) {
    const children = getChildrenOfParent(parentId).map((c) => c.id)
    const requests = MOCK_REQUESTS.filter((r) => children.includes(r.childId))
    return NextResponse.json(requests, { status: 200 })
  }

  if (childId) {
    const requests = MOCK_REQUESTS.filter((r) => r.childId === childId)
    return NextResponse.json(requests, { status: 200 })
  }

  return NextResponse.json({ error: "Provide parentId or childId query param" }, { status: 400 })
}

// POST /api/requests — child creates a money request
// Body: { childId, amount, reason }
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)

  if (!body || !body.childId || typeof body.amount !== "number" || !body.reason) {
    return NextResponse.json(
      { error: "Required: childId, amount (number), reason (string)" },
      { status: 400 }
    )
  }

  const { childId, amount, reason } = body

  const child = getUserById(childId)
  if (!child || child.role === "parent") {
    return NextResponse.json({ error: "Child not found" }, { status: 404 })
  }

  if (amount <= 0) {
    return NextResponse.json({ error: "Amount must be positive" }, { status: 400 })
  }

  const newRequest: MoneyRequest = {
    id: `req-${Date.now()}`,
    childId,
    childName: child.name.split(" ")[0], // first name only
    amount,
    reason,
    status: "pending",
    createdAt: new Date().toISOString(),
  }

  MOCK_REQUESTS.unshift(newRequest)

  // Notify the parent
  if (child.parentId) {
    const notification: Notification = {
      id: `n-${Date.now()}`,
      userId: child.parentId,
      title: "Αίτημα χρημάτων",
      body: `Ο/Η ${child.name.split(" ")[0]} ζητά ${amount}€: "${reason}"`,
      type: "request",
      read: false,
      createdAt: new Date().toISOString(),
    }
    if (!MOCK_NOTIFICATIONS[child.parentId]) MOCK_NOTIFICATIONS[child.parentId] = []
    MOCK_NOTIFICATIONS[child.parentId].unshift(notification)
  }

  return NextResponse.json({ success: true, request: newRequest }, { status: 201 })
}
