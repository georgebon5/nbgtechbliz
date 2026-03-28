"use client";

import { useState, useRef, useEffect } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const WELCOME = "Γεια σου! 👋 Είμαι η Μικρή Σοφία, η βοηθός σου στο Next Jr.! Μπορώ να σε βοηθήσω με ερωτήσεις για την εφαρμογή, την αποταμίευση ή οτιδήποτε άλλο θέλεις να μάθεις για τα χρήματα. Ρώτα με ό,τι θέλεις! 🌟";

const SUGGESTIONS = [
  "Πώς λειτουργούν οι στόχοι;",
  "Τι είναι τα buckets;",
  "Πώς κερδίζω XP;",
  "Γιατί να αποταμιεύω;",
];

const BTN_SIZE = 62;
const MARGIN = 16;
const NAV_HEIGHT = 80;

function snapToCorner(x: number, y: number) {
  const W = window.innerWidth;
  const H = window.innerHeight;
  const corners = [
    { x: MARGIN,               y: MARGIN },
    { x: W - BTN_SIZE - MARGIN, y: MARGIN },
    { x: MARGIN,               y: H - BTN_SIZE - NAV_HEIGHT },
    { x: W - BTN_SIZE - MARGIN, y: H - BTN_SIZE - NAV_HEIGHT },
  ];
  const cx = x + BTN_SIZE / 2;
  const cy = y + BTN_SIZE / 2;
  return corners.reduce((best, c) =>
    Math.hypot(cx - (c.x + BTN_SIZE / 2), cy - (c.y + BTN_SIZE / 2)) <
    Math.hypot(cx - (best.x + BTN_SIZE / 2), cy - (best.y + BTN_SIZE / 2))
      ? c : best
  );
}

export default function SofiaChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Draggable button position
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const [snapping, setSnapping] = useState(false);
  const dragStart = useRef({ px: 0, py: 0, bx: 0, by: 0 });
  const hasDragged = useRef(false);

  useEffect(() => {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const defaultPos = { x: W - BTN_SIZE - MARGIN, y: H - BTN_SIZE - NAV_HEIGHT };
    try {
      const saved = localStorage.getItem("sofia_pos_v3");
      if (saved) { setPos(JSON.parse(saved)); return; }
    } catch {}
    setPos(defaultPos);
  }, []);

  function onPointerDown(e: React.PointerEvent<HTMLButtonElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    hasDragged.current = false;
    dragStart.current = { px: e.clientX, py: e.clientY, bx: pos!.x, by: pos!.y };
    setDragging(true);
    setSnapping(false);
  }

  function onPointerMove(e: React.PointerEvent<HTMLButtonElement>) {
    if (!dragging || !pos) return;
    const dx = e.clientX - dragStart.current.px;
    const dy = e.clientY - dragStart.current.py;
    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) hasDragged.current = true;
    const W = window.innerWidth;
    const H = window.innerHeight;
    setPos({
      x: Math.max(MARGIN, Math.min(W - BTN_SIZE - MARGIN, dragStart.current.bx + dx)),
      y: Math.max(MARGIN, Math.min(H - BTN_SIZE - NAV_HEIGHT, dragStart.current.by + dy)),
    });
  }

  function onPointerUp() {
    setDragging(false);
    if (!hasDragged.current) { setOpen(o => !o); return; }
    const corner = snapToCorner(pos!.x, pos!.y);
    setSnapping(true);
    setPos(corner);
    try { localStorage.setItem("sofia_pos_v3", JSON.stringify(corner)); } catch {}
  }

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ role: "assistant", content: WELCOME }]);
    }
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const send = async (text?: string) => {
    const userText = (text ?? input).trim();
    if (!userText || loading) return;

    const newMessages: Message[] = [
      ...messages,
      { role: "user", content: userText },
    ];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.message ?? data.error },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Ουπς! Κάτι πήγε στραβά. Δοκίμασε ξανά! 😅" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!pos) return null;

  // Position chat panel above/beside the button, keeping it on screen
  const W = typeof window !== "undefined" ? window.innerWidth : 390;
  const panelW = 340;
  const panelLeft = Math.max(8, Math.min(pos.x + BTN_SIZE / 2 - panelW / 2, W - panelW - 8));
  const panelBottom = typeof window !== "undefined" ? window.innerHeight - pos.y + 12 : 100;

  return (
    <>
      {/* Chat panel */}
      {open && pos && (
        <div
          style={{
            position: "fixed",
            bottom: panelBottom,
            left: panelLeft,
            width: panelW,
            maxHeight: "70vh",
            transition: snapping && !dragging ? "bottom 0.35s cubic-bezier(0.34,1.56,0.64,1), left 0.35s cubic-bezier(0.34,1.56,0.64,1)" : "none",
            display: "flex",
            flexDirection: "column",
            borderRadius: 24,
            overflow: "hidden",
            zIndex: 9999,
            boxShadow: "0 8px 40px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.08)",
            background: "#0F1629",
            border: "1px solid rgba(0,180,216,0.25)",
          }}
        >
          {/* Header */}
          <div
            style={{
              background: "linear-gradient(135deg, #003087 0%, #0050c8 60%, #00B4D8 100%)",
              padding: "14px 16px",
              display: "flex",
              alignItems: "center",
              gap: 10,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: "50%",
                overflow: "hidden",
                border: "2px solid rgba(255,255,255,0.4)",
                flexShrink: 0,
                background: "#1E4FC2",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src="/sofia.png"
                alt="Μικρή Σοφία"
                style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "center" }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ color: "#fff", fontWeight: 900, fontSize: 15 }}>Μικρή Σοφία</div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 11, fontWeight: 600 }}>
                Βοηθός Next Jr. · NBG
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              style={{
                background: "rgba(255,255,255,0.15)",
                border: "none",
                borderRadius: "50%",
                width: 28,
                height: 28,
                cursor: "pointer",
                color: "#fff",
                fontSize: 14,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "14px 14px 8px",
              display: "flex",
              flexDirection: "column",
              gap: 10,
              scrollbarWidth: "none",
            }}
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                  gap: 8,
                  alignItems: "flex-end",
                }}
              >
                {msg.role === "assistant" && (
                  <div
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: "50%",
                      overflow: "hidden",
                      flexShrink: 0,
                      background: "#1E4FC2",
                      border: "1px solid rgba(0,180,216,0.4)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/sofia.png"
                      alt="Μικρή Σοφία"
                      style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "center" }}
                    />
                  </div>
                )}
                <div
                  style={{
                    maxWidth: "78%",
                    padding: "10px 13px",
                    borderRadius:
                      msg.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                    background:
                      msg.role === "user"
                        ? "linear-gradient(135deg, #003087, #0050c8)"
                        : "rgba(255,255,255,0.06)",
                    border:
                      msg.role === "user"
                        ? "none"
                        : "1px solid rgba(255,255,255,0.08)",
                    color: "#F0F4FF",
                    fontSize: 13,
                    fontWeight: 600,
                    lineHeight: 1.5,
                    fontFamily: "Nunito, sans-serif",
                  }}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <div style={{ display: "flex", alignItems: "flex-end", gap: 8 }}>
                <div
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: "50%",
                    background: "#1E4FC2",
                    border: "1px solid rgba(0,180,216,0.4)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <img src="/sofia.png" alt="Μικρή Σοφία" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                </div>
                <div
                  style={{
                    padding: "10px 14px",
                    borderRadius: "18px 18px 18px 4px",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    display: "flex",
                    gap: 4,
                    alignItems: "center",
                  }}
                >
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: "#00B4D8",
                        animation: "pulseDot 1.2s ease infinite",
                        animationDelay: `${i * 0.2}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Suggestions (only on first message) */}
          {messages.length === 1 && (
            <div
              style={{
                padding: "0 14px 10px",
                display: "flex",
                flexWrap: "wrap",
                gap: 6,
              }}
            >
              {SUGGESTIONS.map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => send(s)}
                  style={{
                    background: "rgba(0,180,216,0.12)",
                    border: "1px solid rgba(0,180,216,0.3)",
                    borderRadius: 99,
                    padding: "5px 11px",
                    color: "#00B4D8",
                    fontSize: 11,
                    fontWeight: 700,
                    cursor: "pointer",
                    fontFamily: "Nunito, sans-serif",
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div
            style={{
              padding: "10px 12px",
              borderTop: "1px solid rgba(255,255,255,0.07)",
              display: "flex",
              gap: 8,
              flexShrink: 0,
              background: "#08091A",
            }}
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ρώτα τη Μικρή Σοφία..."
              style={{
                flex: 1,
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 12,
                padding: "9px 13px",
                color: "#F0F4FF",
                fontSize: 13,
                fontWeight: 600,
                outline: "none",
                fontFamily: "Nunito, sans-serif",
              }}
            />
            <button
              type="button"
              onClick={() => send()}
              disabled={!input.trim() || loading}
              style={{
                width: 38,
                height: 38,
                borderRadius: 12,
                border: "none",
                cursor: input.trim() && !loading ? "pointer" : "not-allowed",
                background:
                  input.trim() && !loading
                    ? "linear-gradient(135deg, #00B4D8, #003087)"
                    : "rgba(255,255,255,0.08)",
                color: "#fff",
                fontSize: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                transition: "all 0.2s",
              }}
            >
              ➤
            </button>
          </div>
        </div>
      )}

      {/* Draggable floating button */}
      <button
        type="button"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        style={{
          position: "fixed",
          left: pos?.x,
          top: pos?.y,
          width: BTN_SIZE,
          height: BTN_SIZE,
          borderRadius: "50%",
          border: "none",
          cursor: dragging ? "grabbing" : "grab",
          zIndex: 9999,
          padding: 0,
          overflow: "hidden",
          touchAction: "none",
          userSelect: "none",
          boxShadow: open
            ? "0 0 0 3px #00B4D8, 0 8px 32px rgba(0,180,216,0.5)"
            : "0 4px 24px rgba(0,0,0,0.5), 0 0 0 2px rgba(0,180,216,0.3)",
          transition: snapping && !dragging ? "left 0.35s cubic-bezier(0.34,1.56,0.64,1), top 0.35s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.2s" : "box-shadow 0.2s",
          transform: open ? "scale(0.95)" : "scale(1)",
          background: "linear-gradient(135deg, #003087, #0050c8)",
        }}
        title="Μίλα με τη Μικρή Σοφία"
      >
        <img
          src="/sofia.png"
          alt="Μικρή Σοφία"
          style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "center" }}
        />
      </button>
    </>
  );
}
