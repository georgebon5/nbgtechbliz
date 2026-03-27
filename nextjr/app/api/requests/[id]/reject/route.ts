import { NextRequest, NextResponse } from "next/server"
import { MOCK_REQUESTS, MOCK_NOTIFICATIONS, getUserById } from "@/lib/mockData"
import type { Notification } from "@/types/api"

// POST /api/requests/:id/reject
// Body (optional): { reason: string }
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

  const body = await req.json().catch(() => ({}))
  request.status = "rejected"

  // Notify child
  const notification: Notification = {
    id: `n-${Date.now()}`,
    userId: request.childId,
    title: "Αίτημα απορρίφθηκε",
    body: body?.reason
      ? `Το αίτημά σου για ${request.amount}€ απορρίφθηκε: "${body.reason}"`
      : `Το αίτημά σου για ${request.amount}€ δεν εγκρίθηκε.`,
    type: "alert",
    read: false,
    createdAt: new Date().toISOString(),
  }
  if (!MOCK_NOTIFICATIONS[request.childId]) MOCK_NOTIFICATIONS[request.childId] = []
  MOCK_NOTIFICATIONS[request.childId].unshift(notification)

  return NextResponse.json({ success: true, request }, { status: 200 })
}
