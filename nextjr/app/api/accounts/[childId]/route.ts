import { NextRequest, NextResponse } from "next/server"
import { MOCK_BALANCES, getUserById } from "@/lib/mockData"

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ childId: string }> }
) {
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
