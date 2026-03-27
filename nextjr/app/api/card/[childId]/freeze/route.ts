import { NextRequest, NextResponse } from "next/server"
import { MOCK_CARDS, getUserById } from "@/lib/mockData"
import { extractBearerToken, parseToken } from "@/lib/auth"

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

  const card = MOCK_CARDS[childId]
  if (!card) {
    return NextResponse.json({ error: "Card not found" }, { status: 404 })
  }

  // Toggle freeze
  card.frozen = !card.frozen

  return NextResponse.json(
    {
      success: true,
      childId,
      frozen: card.frozen,
      message: card.frozen ? "Η κάρτα παγώθηκε." : "Η κάρτα ενεργοποιήθηκε.",
    },
    { status: 200 }
  )
}
