import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { title, target, saved, deadline } = await req.json();

    const remaining = (target - saved).toFixed(2);

    const prompt = `Είσαι η Σόφια, φιλικός βοηθός της εφαρμογής Next Jr. by NBG για παιδιά.

Ένα παιδί έχει αυτόν τον στόχο αποταμίευσης:
- Τίτλος: ${title}
- Συνολικό ποσό: €${target}
- Ήδη αποταμιευμένα: €${saved}
- Απομένουν: €${remaining}
- Προθεσμία: ${deadline}

Δώσε ένα σύντομο, πρακτικό και εμψυχωτικό πλάνο αποταμίευσης για το παιδί.
Συμπερίλαβε:
1. Πόσα χρήματα να αποταμιεύει κάθε εβδομάδα ή μήνα
2. 1-2 πρακτικές συμβουλές για να φτάσει τον στόχο πιο γρήγορα
3. Μια ενθαρρυντική φράση στο τέλος

Γράψε σε απλή γλώσσα για παιδί, με emoji, χωρίς markdown headers. Μέγιστο 4-5 προτάσεις.`;

    const response = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 350,
      messages: [{ role: "user", content: prompt }],
    });

    const plan =
      response.content[0]?.type === "text" ? response.content[0].text : "";

    return NextResponse.json({ plan });
  } catch (error) {
    console.error("Goal plan error:", error);
    return NextResponse.json(
      { plan: "Αποταμίευσε λίγο κάθε εβδομάδα και θα φτάσεις τον στόχο σου! 💪" },
      { status: 200 }
    );
  }
}
