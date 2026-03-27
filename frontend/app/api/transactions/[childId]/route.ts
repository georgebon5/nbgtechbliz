import { NextRequest, NextResponse } from "next/server"
import { MOCK_TRANSACTIONS, getUserById } from "@/lib/mockData"

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ childId: string }> }
) {
  const { childId } = await params

  const user = getUserById(childId)
  if (!user || user.role === "parent") {
    return NextResponse.json({ error: "Child not found" }, { status: 404 })
  }

  const transactions = MOCK_TRANSACTIONS[childId] ?? []

  // Optional: filter by bucket via ?bucket=spend
  const bucket = new URL(req.url).searchParams.get("bucket")
  const filtered = bucket
    ? transactions.filter((t) => t.bucket === bucket)
    : transactions

  // Return last 10
  return NextResponse.json(filtered.slice(0, 10), { status: 200 })
}
