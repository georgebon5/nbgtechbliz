import { NextRequest, NextResponse } from "next/server"
import { MOCK_BALANCES, getUserById } from "@/lib/mockData"
import { extractBearerToken, parseToken } from "@/lib/auth"

export async function GET(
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

  const balances = MOCK_BALANCES[childId]
  if (!balances) {
    return NextResponse.json({ error: "No account data" }, { status: 404 })
  }

  return NextResponse.json(balances, { status: 200 })
}
