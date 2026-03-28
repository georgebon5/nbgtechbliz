"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";

function ModalPortal({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;
  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      {children}
    </div>,
    document.body
  );
}
import { Gift, Coins, CheckCircle, X, QrCode, Lock } from "lucide-react";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const COIN_BALANCE = 620;

interface Coupon {
  id: string;
  partner: string;
  description: string;
  cost: number;
  color: string;
  bg: string;
  initial: string;
  logo: string;
}

const COUPONS: Coupon[] = [
  { id: "everest",    partner: "Everest",     description: "10% έκπτωση στην επόμενη αγορά σου",    cost: 200, color: "#E63946", bg: "rgba(230,57,70,0.12)",   initial: "E", logo: "/brands/everest.png" },
  { id: "goodys",     partner: "Goody's",     description: "Δωρεάν milkshake με οποιοδήποτε combo", cost: 300, color: "#CC1C1C", bg: "rgba(204,28,28,0.12)",   initial: "G", logo: "/brands/goodys.png" },
  { id: "nbgepay",    partner: "NBG e-Pay",   description: "€2 επιστροφή στην επόμενη πληρωμή",    cost: 250, color: "#2D7D7D", bg: "rgba(0,46,57,0.18)",     initial: "N", logo: "/brands/nbgpay.png" },
  { id: "starbucks",  partner: "Starbucks",   description: "Δωρεάν upgrade σε μεγαλύτερο ποτό",    cost: 450, color: "#00704A", bg: "rgba(0,112,74,0.12)",    initial: "S", logo: "/brands/starbucks.png" },
  { id: "public",     partner: "Public",      description: "15% έκπτωση σε gaming & gadgets",       cost: 500, color: "#D4622A", bg: "rgba(212,98,42,0.12)",   initial: "P", logo: "/brands/public.png" },
  { id: "kotsovolos", partner: "Κωτσόβολος", description: "€10 έκπτωση σε αγορά 50€+",            cost: 800, color: "#C0392B", bg: "rgba(192,57,43,0.12)",   initial: "K", logo: "/brands/kotsovolos.png" },
];

// ─── Deterministic QR pattern (no Math.random → no hydration mismatch) ───────

function qrSeed(id: string): number[] {
  const cells: number[] = [];
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (Math.imul(31, h) + id.charCodeAt(i)) | 0;
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 7; c++) {
      const idx = r * 7 + c;
      cells.push(((h ^ (h >>> (idx % 13 + 1)) ^ (idx * 2654435761)) >>> 0) % 3 !== 0 ? 1 : 0);
    }
  }
  // Force finder pattern corners
  [[0,0],[0,1],[1,0],[0,6],[1,6],[0,5],[6,0],[6,1],[5,0],[6,6],[5,6],[6,5]].forEach(([r,c]) => { cells[r*7+c] = 1; });
  return cells;
}

function QRDisplay({ couponId, color }: { couponId: string; color: string }) {
  const cells = qrSeed(couponId);
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="bg-white p-3 rounded-2xl shadow-lg">
        <div className="grid gap-[2px]" style={{ gridTemplateColumns: "repeat(7, 1fr)", width: 112 }}>
          {cells.map((on, i) => (
            <div key={i} className="w-4 h-4 rounded-[2px]" style={{ background: on ? color : "transparent" }} />
          ))}
        </div>
      </div>
      <p className="text-xs text-muted-foreground">Δείξε αυτό στο ταμείο</p>
    </div>
  );
}

// ─── Redeem Modal ─────────────────────────────────────────────────────────────

function RedeemModal({
  coupon,
  balance,
  onConfirm,
  onClose,
}: {
  coupon: Coupon;
  balance: number;
  onConfirm: () => void;
  onClose: () => void;
}) {
  const [phase, setPhase] = useState<"confirm" | "success">("confirm");
  const remaining = balance - coupon.cost;

  function handleConfirm() {
    onConfirm();
    setPhase("success");
  }

  return (
    <ModalPortal>
      <div className="w-full max-w-[430px] bg-[#0F1B35] rounded-3xl p-6 flex flex-col gap-5 border border-white/10 animate-fade-up">
        {phase === "confirm" ? (
          <>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-white">Εξαργύρωση Κουπονιού</h3>
              <button type="button" onClick={onClose} className="text-muted-foreground hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Partner badge */}
            <div className="flex items-center gap-4 bg-white/5 rounded-2xl p-4">
              <div className="w-14 h-14 rounded-2xl overflow-hidden shrink-0 flex items-center justify-center"
                style={{ background: coupon.color }}>
                <img src={coupon.logo} alt={coupon.partner} className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="font-extrabold text-white">{coupon.partner}</p>
                <p className="text-sm text-muted-foreground">{coupon.description}</p>
              </div>
            </div>

            {/* Cost preview */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between py-2 border-b border-white/10">
                <span className="text-sm text-muted-foreground">Κόστος</span>
                <span className="text-sm font-extrabold" style={{ color: "#002E39" }}>💰 −{coupon.cost}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-muted-foreground">Υπόλοιπο μετά</span>
                <span className="text-sm font-extrabold text-white">{remaining} νομίσματα</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button type="button" onClick={onClose}
                className="flex-1 py-3 rounded-2xl border border-border text-sm font-bold text-muted-foreground hover:text-white transition-colors">
                Ακύρωση
              </button>
              <button type="button" onClick={handleConfirm}
                className="flex-1 py-3 rounded-2xl text-sm font-extrabold text-white transition-all active:scale-95"
                style={{ background: coupon.color }}>
                Εξαργύρωση
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-white">Επιτυχής Εξαργύρωση!</h3>
              <button type="button" onClick={onClose} className="text-muted-foreground hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center justify-center">
              <CheckCircle className="w-14 h-14 text-emerald-400 animate-scale-in" />
            </div>

            <QRDisplay couponId={coupon.id} color={coupon.color} />

            <p className="text-center text-xs text-muted-foreground">
              Το κουπόνι ισχύει για <span className="text-white font-bold">7 ημέρες</span>
            </p>

            <button type="button" onClick={onClose}
              className="w-full py-3 rounded-2xl text-sm font-extrabold text-white transition-all active:scale-95"
              style={{ background: "#002E39" }}>
              Τέλεια!
            </button>
          </>
        )}
      </div>
    </ModalPortal>
  );
}

// ─── Coupon Card ──────────────────────────────────────────────────────────────

function CouponCard({
  coupon,
  balance,
  onRedeem,
}: {
  coupon: Coupon;
  balance: number;
  onRedeem: (c: Coupon) => void;
}) {
  const canAfford = balance >= coupon.cost;

  return (
    <div className={`relative rounded-2xl p-4 border flex flex-col gap-3 transition-all overflow-hidden ${canAfford ? "border-white/10" : "border-white/5 opacity-60"}`}
      style={{ background: coupon.bg }}>

      {/* Faded blurred brand logo background */}
      <img
        src={coupon.logo}
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
        style={{ opacity: 0.07, filter: "blur(8px) saturate(1.4)", transform: "scale(1.1)" }}
      />

      {/* Partner logo */}
      <div className="relative flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 flex items-center justify-center"
          style={{ background: coupon.color }}>
          <img src={coupon.logo} alt={coupon.partner} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-extrabold text-white truncate">{coupon.partner}</p>
        </div>
        {!canAfford && <Lock className="w-4 h-4 text-muted-foreground shrink-0" />}
      </div>

      <p className="relative text-xs text-muted-foreground leading-relaxed">{coupon.description}</p>

      {/* Cost + button */}
      <div className="relative flex items-center justify-between mt-auto">
        <div className="flex items-center gap-1">
          <span className="text-base leading-none">💰</span>
          <span className="text-sm font-extrabold" style={{ color: "#002E39" }}>{coupon.cost}</span>
        </div>
        <button
          type="button"
          disabled={!canAfford}
          onClick={() => canAfford && onRedeem(coupon)}
          className="px-4 py-1.5 rounded-xl text-xs font-extrabold transition-all active:scale-95 disabled:cursor-not-allowed"
          style={canAfford
            ? { background: coupon.color, color: "#fff" }
            : { background: "rgba(255,255,255,0.05)", color: "#5A7A7A" }}>
          {canAfford ? "Εξαργύρωση" : "Ανεπαρκές"}
        </button>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function RewardsPage() {
  const [balance, setBalance] = useState(COIN_BALANCE);
  const [activeCoupon, setActiveCoupon] = useState<Coupon | null>(null);

  function handleRedeem(coupon: Coupon) {
    setActiveCoupon(coupon);
  }

  function handleConfirmRedeem() {
    if (activeCoupon) setBalance((b) => b - activeCoupon.cost);
  }

  return (
    <div className="py-4 flex flex-col gap-5 animate-fade-in">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-white mb-0.5">Rewards</h2>
        <p className="text-muted-foreground text-sm">Εξαργύρωσε νομίσματα σε κουπόνια</p>
      </div>

      {/* Coin balance card */}
      <div className="rounded-2xl p-5 flex items-center gap-4 border border-white/10"
        style={{ background: "linear-gradient(135deg, rgba(0,46,57,0.6) 0%, rgba(0,222,250,0.2) 100%)" }}>
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-4xl shrink-0"
          style={{ background: "#F5C842" }}>💰</div>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-white/50 mb-0.5">Διαθέσιμα Νομίσματα</p>
          <p className="text-4xl font-black text-white">{balance}</p>
        </div>
        <Gift className="w-6 h-6 ml-auto shrink-0" style={{ color: "#00DEFA" }} />
      </div>

      {/* How to earn */}
      <div className="bg-card rounded-2xl p-4 border border-border">
        <p className="text-xs font-extrabold text-white uppercase tracking-wider mb-2">Πώς κερδίζεις νομίσματα</p>
        <div className="flex flex-col gap-1.5">
          {[
            { label: "Ολοκλήρωσε μάθημα χωρίς λάθη", coins: "+50" },
            { label: "Καθημερινή αποταμίευση στόχου", coins: "+10" },
            { label: "Χαρτζιλίκι εβδομάδας", coins: "+20" },
          ].map(({ label, coins }) => (
            <div key={label} className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">{label}</span>
              <span className="text-xs font-extrabold" style={{ color: "#F5C842" }}>{coins}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Coupons grid */}
      <div>
        <h3 className="text-sm font-bold text-muted-foreground mb-3 uppercase tracking-wider">Συνεργάτες NBG</h3>
        <div className="grid grid-cols-2 gap-3">
          {COUPONS.map((c) => (
            <CouponCard key={c.id} coupon={c} balance={balance} onRedeem={handleRedeem} />
          ))}
        </div>
      </div>

      {/* Redeem modal */}
      {activeCoupon && (
        <RedeemModal
          coupon={activeCoupon}
          balance={balance}
          onConfirm={handleConfirmRedeem}
          onClose={() => setActiveCoupon(null)}
        />
      )}
    </div>
  );
}
