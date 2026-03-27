import { NextRequest, NextResponse } from "next/server"
import { getUserById } from "@/lib/mockData"
import { extractBearerToken, parseToken } from "@/lib/auth"

export async function GET(req: NextRequest) {
  const rawToken = extractBearerToken(req.headers.get("authorization"))

  if (!rawToken) {
    return NextResponse.json({ error: "No token provided" }, { status: 401 })
  }

  const userId = parseToken(rawToken)
  if (!userId) {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 })
  }

  const user = getUserById(userId)
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 })
  }

  return NextResponse.json(user, { status: 200 })
}
