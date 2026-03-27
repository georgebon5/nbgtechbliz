import { NextRequest, NextResponse } from "next/server"
import { MOCK_CARDS, getUserById } from "@/lib/mockData"

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ childId: string }> }
) {
  const { childId } = await params

  const user = getUserById(childId)
  if (!user || user.role === "parent") {
    return NextResponse.json({ error: "Child not found" }, { status: 404 })
  }

  const card = MOCK_CARDS[childId]
  if (!card) {
    return NextResponse.json({ error: "Card not found" }, { status: 404 })
  }

  return NextResponse.json(card, { status: 200 })
}
