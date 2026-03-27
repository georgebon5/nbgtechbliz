import { NextRequest, NextResponse } from "next/server"
import { MOCK_NOTIFICATIONS, getUserById } from "@/lib/mockData"

// GET /api/notifications/:userId
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  const { userId } = await params

  const user = getUserById(userId)
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 })
  }

  const notifications = MOCK_NOTIFICATIONS[userId] ?? []
  const unreadCount = notifications.filter((n) => !n.read).length

  return NextResponse.json({ notifications, unreadCount }, { status: 200 })
}

// POST /api/notifications/:userId/read-all — mark all as read
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  const { userId } = await params

  const notifications = MOCK_NOTIFICATIONS[userId] ?? []
  notifications.forEach((n) => (n.read = true))

  return NextResponse.json({ success: true, markedRead: notifications.length }, { status: 200 })
}
