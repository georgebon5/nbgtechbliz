import { NextRequest, NextResponse } from "next/server"
import { getUserByEmail, MOCK_CREDENTIALS } from "@/lib/mockData"
import { createToken } from "@/lib/auth"
import type { AuthResponse } from "@/types/api"

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)

  if (!body || !body.email || !body.password) {
    return NextResponse.json(
      { error: "Missing email or password" },
      { status: 400 }
    )
  }

  const { email, password } = body

  const expectedPassword = MOCK_CREDENTIALS[email]
  if (!expectedPassword || expectedPassword !== password) {
    return NextResponse.json(
      { error: "Invalid credentials" },
      { status: 401 }
    )
  }

  const user = getUserByEmail(email)
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 })
  }

  const token = createToken(user.id)

  const response: AuthResponse = { token, user }
  return NextResponse.json(response, { status: 200 })
}
