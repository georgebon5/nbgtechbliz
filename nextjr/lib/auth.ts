import type { User } from "@/types/api"

// Simple base64 token for hackathon — not production JWT
// Format: base64(userId:timestamp)

export function createToken(userId: string): string {
  const payload = `${userId}:${Date.now()}`
  return Buffer.from(payload).toString("base64")
}

export function parseToken(token: string): string | null {
  try {
    const decoded = Buffer.from(token, "base64").toString("utf-8")
    const [userId] = decoded.split(":")
    return userId || null
  } catch {
    return null
  }
}

export function extractBearerToken(authHeader: string | null): string | null {
  if (!authHeader || !authHeader.startsWith("Bearer ")) return null
  return authHeader.replace("Bearer ", "").trim()
}
