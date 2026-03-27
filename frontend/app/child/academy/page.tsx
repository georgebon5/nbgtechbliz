"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronRight, Zap, Play, Lock } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface FlipCard { id: string; statement: string; answer: "truth"|"myth"; explanation: string; }
interface QuizQuestion { id: string; question: string; options: string[]; correctIndex: number; }
interface IslandData {
  id: string; label: string; level: number;
  cx: number; cy: number;   // cx: 0-100 (%), cy: px from map top
  size: number;             // diameter in px
  blobIdx: number;
  landmark: string;         // emoji landmark shown on island
  video: string;
  flipCards: FlipCard[];
  quiz: QuizQuestion;
  xpReward: number;
}

// ─── Island blobs (viewBox 0 0 100 100) ───────────────────────────────────────

const BLOBS = [
  // 1 village - round
  { outer:"M 46 14 C 64 8 84 22 84 44 C 84 66 68 80 48 80 C 28 80 12 64 14 42 C 16 20 30 20 46 14 Z",
    inner:"M 48 22 C 63 18 76 28 76 46 C 76 64 63 72 48 72 C 33 72 22 62 22 46 C 22 30 35 26 48 22 Z" },
  // 2 palm paradise - wider left
  { outer:"M 18 38 C 32 14 72 10 86 34 C 100 58 84 82 58 84 C 32 86 6 70 8 52 C 10 34 6 60 18 38 Z",
    inner:"M 22 44 C 34 22 68 18 80 40 C 92 62 78 76 56 78 C 34 80 12 66 14 52 C 16 38 12 64 22 44 Z" },
  // 3 volcano - irregular tall
  { outer:"M 30 22 C 50 8 82 20 88 46 C 94 72 76 88 50 88 C 24 88 4 74 6 48 C 8 22 12 34 30 22 Z",
    inner:"M 34 30 C 52 18 78 28 82 50 C 86 72 70 82 50 82 C 30 82 12 70 14 52 C 16 34 18 40 34 30 Z" },
  // 4 palm grove - kidney shape
  { outer:"M 24 30 C 42 10 76 10 86 34 C 96 58 82 82 56 84 C 30 86 6 68 10 46 C 14 24 8 48 24 30 Z",
    inner:"M 28 38 C 44 20 72 18 80 40 C 88 62 76 76 54 78 C 32 80 14 66 16 50 C 18 34 14 54 28 38 Z" },
  // 5 rocky mountains - bumpy top
  { outer:"M 36 16 C 58 6 88 22 90 50 C 92 78 70 92 46 88 C 22 84 2 68 4 44 C 6 20 16 24 36 16 Z",
    inner:"M 38 24 C 58 14 84 28 84 52 C 84 76 66 86 46 82 C 26 78 8 64 10 46 C 12 28 20 32 38 24 Z" },
  // 6 treasure - compact wide
  { outer:"M 50 10 C 74 4 94 22 94 50 C 94 78 74 92 50 92 C 26 92 6 76 6 50 C 6 24 28 16 50 10 Z",
    inner:"M 50 18 C 72 12 86 28 86 50 C 86 72 70 84 50 84 C 30 84 14 70 14 50 C 14 30 30 24 50 18 Z" },
];

// ─── Island data ──────────────────────────────────────────────────────────────

const MAP_HEIGHT = 1820;

const ISLANDS: IslandData[] = [
  {
    id:"apotamieusi", label:"Αποταμίευση", level:1, cx:54, cy:195, size:155, blobIdx:0, landmark:"🏘️",
    video:"https://www.example.com/v1.mp4",
    flipCards:[
      { id:"fc1", statement:"Αποταμιεύω σημαίνει να κρατάω λίγα χρήματα κάθε φορά που παίρνω.", answer:"truth", explanation:"Ακριβώς! Μικρά ποσά τακτικά γίνονται μεγάλο σύνολο με τον καιρό." },
      { id:"fc2", statement:"Δεν έχει νόημα να αποταμιεύω αν έχω μόνο 2€.", answer:"myth", explanation:"Μύθος! Ακόμα και 2€ την εβδομάδα κάνουν 100€ τον χρόνο!" },
    ],
    quiz:{ id:"q1", question:"Αν παίρνεις 10€ και αποταμιεύεις 20%, πόσα αποταμιεύεις;", options:["1€","2€","8€","10€"], correctIndex:1 },
    xpReward:50,
  },
  {
    id:"katanalosi", label:"Κατανάλωση", level:2, cx:70, cy:500, size:170, blobIdx:1, landmark:"🌴",
    video:"https://www.example.com/v2.mp4",
    flipCards:[
      { id:"fc3", statement:"Κάθε αγορά που κάνω είναι ανάγκη.", answer:"myth", explanation:"Μύθος! Υπάρχουν ανάγκες (φαγητό) και επιθυμίες (παιχνίδια)." },
    ],
    quiz:{ id:"q2", question:"Ποιο είναι ανάγκη;", options:["Νέο Xbox","Φαγητό","Ακουστικά gaming","Αυτοκόλλητα"], correctIndex:1 },
    xpReward:60,
  },
  {
    id:"ependusi", label:"Επένδυση", level:3, cx:27, cy:755, size:188, blobIdx:2, landmark:"🌋",
    video:"https://www.example.com/v3.mp4",
    flipCards:[
      { id:"fc4", statement:"Επένδυση σημαίνει να ρισκάρω να χάσω όλα τα χρήματά μου.", answer:"myth", explanation:"Μύθος! Οι σωστές επενδύσεις διαχειρίζονται τον κίνδυνο." },
      { id:"fc5", statement:"Ο χρόνος βοηθάει τις επενδύσεις να αυξηθούν.", answer:"truth", explanation:"Ακριβώς! Ο ανατοκισμός κάνει θαύματα με τον χρόνο." },
    ],
    quiz:{ id:"q3", question:"Τι κάνει τα χρήματά σου να 'δουλεύουν';", options:["Κάτω απ' το μαξιλάρι","Επένδυση","Να τα ξοδεύεις","Να τα δανείζεις"], correctIndex:1 },
    xpReward:80,
  },
  {
    id:"proypologismos", label:"Προϋπολογισμός", level:4, cx:60, cy:1040, size:185, blobIdx:3, landmark:"🌴🌴",
    video:"https://www.example.com/v4.mp4",
    flipCards:[
      { id:"fc6", statement:"Προϋπολογισμός σημαίνει να ξέρω πόσα έχω και πόσα ξοδεύω.", answer:"truth", explanation:"Ακριβώς! Ο προϋπολογισμός είναι ο χάρτης των χρημάτων σου." },
    ],
    quiz:{ id:"q4", question:"Γιατί φτιάχνω προϋπολογισμό;", options:["Για να ξοδεύω περισσότερα","Για να ξέρω πού πάνε τα χρήματά μου","Για να δείξω στους φίλους μου","Δεν χρειάζεται"], correctIndex:1 },
    xpReward:90,
  },
  {
    id:"chreos", label:"Χρέος & Δάνεια", level:5, cx:22, cy:1320, size:198, blobIdx:4, landmark:"⛰️",
    video:"https://www.example.com/v5.mp4",
    flipCards:[
      { id:"fc7", statement:"Είναι εντάξει να δανείζομαι για να αγοράσω ό,τι θέλω.", answer:"myth", explanation:"Μύθος! Τα δάνεια πρέπει να γίνονται με σκέψη, γιατί επιστρέφεις περισσότερα." },
      { id:"fc8", statement:"Το χρέος έχει τόκο που αυξάνει το ποσό που χρωστάω.", answer:"truth", explanation:"Ακριβώς! Ο τόκος κάνει το χρέος να μεγαλώνει αν δεν το πληρώσεις γρήγορα." },
    ],
    quiz:{ id:"q5", question:"Τι πρέπει να σκεφτείς πριν δανειστείς χρήματα;", options:["Τίποτα, απλά πάρε τα","Αν μπορώ να τα επιστρέψω","Πόσα θέλει ο φίλος μου","Αν έχω νέα παπούτσια"], correctIndex:1 },
    xpReward:100,
  },
  {
    id:"thesavros", label:"Θησαυρός", level:6, cx:68, cy:1600, size:210, blobIdx:5, landmark:"🎁",
    video:"https://www.example.com/v6.mp4",
    flipCards:[
      { id:"fc9", statement:"Μικροί στόχοι αποταμίευσης είναι πιο εύκολο να επιτευχθούν.", answer:"truth", explanation:"Ακριβώς! Μικρά βήματα φέρνουν μεγάλους θησαυρούς!" },
    ],
    quiz:{ id:"q6", question:"Ποιο είναι το πιο σημαντικό στη διαχείριση χρημάτων;", options:["Να ξοδεύεις όλα αμέσως","Να αποταμιεύεις, επενδύεις και έχεις πλάνο","Να δανείζεσαι συνεχώς","Να κρύβεις τα χρήματα"], correctIndex:1 },
    xpReward:120,
  },
];

// Path control points (viewBox "0 0 100 1820", preserveAspectRatio=none → x=%, y=px)
const PATH_D =
  "M 54 195 C 72 300, 80 400, 70 500 " +
  "C 60 600, 36 680, 27 755 " +
  "C 18 830, 46 940, 60 1040 " +
  "C 74 1140, 32 1220, 22 1320 " +
  "C 12 1420, 52 1510, 68 1600";

// ─── localStorage ─────────────────────────────────────────────────────────────

function useProgress() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [unlockedIds, setUnlockedIds] = useState<Set<string>>(new Set([ISLANDS[0].id]));
  const [totalXP, setTotalXP] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const s = localStorage.getItem("academy_v3");
      if (s) {
        const p = JSON.parse(s);
        setCurrentIdx(p.currentIdx ?? 0);
        setUnlockedIds(new Set(p.unlockedIds ?? [ISLANDS[0].id]));
        setTotalXP(p.totalXP ?? 0);
      }
    } catch (_) {}
    setReady(true);
  }, []);

  const save = useCallback((idx: number, ids: Set<string>, xp: number) => {
    try {
      localStorage.setItem("academy_v3", JSON.stringify({ currentIdx: idx, unlockedIds: Array.from(ids), totalXP: xp }));
    } catch (_) {}
  }, []);

  const completeIsland = useCallback((islandId: string, xp: number) => {
    const idx = ISLANDS.findIndex(i => i.id === islandId);
    if (idx === -1) return;
    const nextIdx = Math.min(idx + 1, ISLANDS.length - 1);
    const newIds = new Set(Array.from(unlockedIds).concat(ISLANDS[nextIdx].id));
    const newXP = totalXP + xp;
    setCurrentIdx(nextIdx);
    setUnlockedIds(newIds);
    setTotalXP(newXP);
    save(nextIdx, newIds, newXP);
  }, [unlockedIds, totalXP, save]);

  return { currentIdx, unlockedIds, totalXP, ready, completeIsland };
}

// ─── Animated sea creature ────────────────────────────────────────────────────

function SeaCreature({
  emoji, x, y, duration = 6, delay = 0, scale = 1,
  floatX = 14, floatY = 12,
}: { emoji: string; x: number; y: number; duration?: number; delay?: number; scale?: number; floatX?: number; floatY?: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none select-none"
      style={{ left: `${x}%`, top: y, fontSize: 28 * scale, zIndex: 2 }}
      animate={{ y: [0, -floatY, 0], x: [0, floatX, 0] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {emoji}
    </motion.div>
  );
}

// ─── Drifting cloud ───────────────────────────────────────────────────────────

function Cloud({ y, delay = 0, size = 1 }: { y: number; delay?: number; size?: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none select-none z-10"
      style={{ top: y, fontSize: 36 * size }}
      initial={{ left: "-15%" }}
      animate={{ left: "110%" }}
      transition={{ duration: 28 + delay * 4, repeat: Infinity, ease: "linear", delay }}
    >
      ☁️
    </motion.div>
  );
}

// ─── Shark fin ────────────────────────────────────────────────────────────────

function SharkFin({ x, y, delay = 0 }: { x: number; y: number; delay?: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none select-none z-2"
      style={{ left: `${x}%`, top: y, fontSize: 22 }}
      animate={{ x: [0, 40, 0], opacity: [0.7, 1, 0.7] }}
      transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay }}
    >
      🦈
    </motion.div>
  );
}

// ─── Sailboat drifting ────────────────────────────────────────────────────────

function DriftingBoat({ y, delay = 0 }: { y: number; delay?: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none select-none z-5 text-3xl"
      style={{ top: y }}
      initial={{ left: "105%" }}
      animate={{ left: "-10%" }}
      transition={{ duration: 35 + delay * 5, repeat: Infinity, ease: "linear", delay }}
    >
      ⛵
    </motion.div>
  );
}

// ─── Island node ──────────────────────────────────────────────────────────────

function IslandNode({
  island, unlocked, isCurrent, onClick,
}: {
  island: IslandData; unlocked: boolean; isCurrent: boolean; onClick: () => void;
}) {
  const blob = BLOBS[island.blobIdx];
  const s = island.size;

  return (
    <div
      className="absolute"
      style={{ left: `${island.cx}%`, top: island.cy, transform: "translate(-50%, -50%)", width: s + 40, zIndex: 5 }}
    >
      {/* Pirate ship above current island */}
      <AnimatePresence>
        {isCurrent && (
          <motion.div
            key="ship"
            className="absolute select-none"
            style={{ left: "50%", top: -58, transform: "translateX(-50%)", fontSize: 36, zIndex: 20 }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
            exit={{ opacity: 0 }}
            transition={{ y: { duration: 2.5, repeat: Infinity, ease: "easeInOut" }, opacity: { duration: 0.4 }, scale: { duration: 0.4 } }}
          >
            🏴‍☠️
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        disabled={!unlocked}
        onClick={onClick}
        className="relative mx-auto block"
        style={{ width: s, height: s }}
        animate={isCurrent ? { y: [0, -6, 0] } : {}}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        whileTap={unlocked ? { scale: 0.93 } : {}}
      >
        {/* Drop shadow layer */}
        <svg viewBox="0 0 100 100" width={s} height={s} className="absolute inset-0"
          style={{ filter: "drop-shadow(0 12px 28px rgba(0,0,0,0.38))" }}>
          {/* Outer wet sand */}
          <path d={blob.outer} fill="#C8922A" />
          {/* Inner dry sand */}
          <path d={blob.inner} fill="#F5D87B" />
          {/* Sand highlight */}
          <defs>
            <radialGradient id={`sh${island.level}`} cx="38%" cy="32%" r="52%">
              <stop offset="0%" stopColor="white" stopOpacity={0.55} />
              <stop offset="100%" stopColor="white" stopOpacity={0} />
            </radialGradient>
          </defs>
          <path d={blob.inner} fill={`url(#sh${island.level})`} />
          {/* Vegetation dots */}
          {island.level <= 2 && <>
            <circle cx={42} cy={38} r={8} fill="#3AAD70" opacity={0.9} />
            <circle cx={56} cy={48} r={6} fill="#2D8C5A" opacity={0.85} />
            <circle cx={40} cy={55} r={5} fill="#3AAD70" opacity={0.8} />
          </>}
          {island.level === 3 && <>
            <ellipse cx={50} cy={30} rx={8} ry={12} fill="#888" opacity={0.7} />
            <ellipse cx={50} cy={28} rx={5} ry={7} fill="#666" opacity={0.8} />
            <circle cx={38} cy={58} r={7} fill="#3AAD70" opacity={0.9} />
            <circle cx={62} cy={60} r={6} fill="#2D8C5A" opacity={0.8} />
          </>}
          {island.level >= 4 && <>
            <circle cx={38} cy={36} r={8} fill="#3AAD70" opacity={0.9} />
            <circle cx={54} cy={32} r={7} fill="#2D8C5A" opacity={0.85} />
            <circle cx={62} cy={52} r={8} fill="#3AAD70" opacity={0.9} />
            <circle cx={36} cy={56} r={6} fill="#2D8C5A" opacity={0.8} />
            <circle cx={52} cy={60} r={5} fill="#3AAD70" opacity={0.75} />
          </>}
        </svg>

        {/* Landmark emoji */}
        <div className="absolute inset-0 flex items-center justify-center"
          style={{ fontSize: s * 0.22, marginTop: -s * 0.05, zIndex: 3 }}>
          {island.landmark}
        </div>

        {/* Level badge */}
        <div
          className="absolute top-0.5 right-0.5 flex items-center justify-center font-black rounded-full shadow-lg"
          style={{
            width: s * 0.2, height: s * 0.2, fontSize: s * 0.1,
            background: "#002E39", color: "white",
            border: "2px solid rgba(255,255,255,0.35)", zIndex: 10,
          }}
        >
          {island.level}
        </div>

        {/* Lock overlay */}
        {!unlocked && (
          <div className="absolute inset-0 flex items-center justify-center" style={{ zIndex: 15 }}>
            <div className="absolute inset-0 rounded-full" style={{ background: "rgba(0,0,0,0.5)" }} />
            <Lock style={{ width: s * 0.25, height: s * 0.25, color: "white", position: "relative", zIndex: 16 }} />
          </div>
        )}
      </motion.button>

      {/* Label */}
      <div className="text-center mt-1.5 mx-auto"
        style={{
          maxWidth: s + 24,
          background: unlocked ? "rgba(0,20,35,0.82)" : "rgba(0,0,0,0.45)",
          color: "white", backdropFilter: "blur(6px)",
          borderRadius: 99, padding: "3px 10px",
          fontSize: Math.max(10, s * 0.073), fontWeight: 800,
        }}>
        {island.label}
      </div>
    </div>
  );
}

// ─── Full ocean map ───────────────────────────────────────────────────────────

function OceanMap({
  currentIdx, unlockedIds, onIslandPress,
}: {
  currentIdx: number;
  unlockedIds: Set<string>;
  onIslandPress: (island: IslandData) => void;
}) {
  return (
    <div
      className="relative overflow-hidden"
      style={{
        height: MAP_HEIGHT,
        // Cartoon ocean blue - same as reference image
        background: "#5BB8D4",
        // Repeating wave pattern
        backgroundImage: `
          url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='30'%3E%3Cpath d='M0 15 Q20 8 40 15 Q60 22 80 15' fill='none' stroke='rgba(255,255,255,0.28)' stroke-width='1.8' stroke-linecap='round'/%3E%3C/svg%3E"),
          linear-gradient(to bottom, %235BB8D4 0%25, %234AAEC8 40%25, %23399BB8 70%25, %23287FA0 100%25)
        `,
        backgroundSize: "80px 30px, 100% 100%",
        backgroundRepeat: "repeat, no-repeat",
      }}
    >
      {/* Horizon glow at top */}
      <div className="absolute inset-x-0 top-0 h-24 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0.18), transparent)" }} />

      {/* Clouds */}
      <Cloud y={60}  delay={0}   size={1.1} />
      <Cloud y={110} delay={7}   size={0.8} />
      <Cloud y={40}  delay={14}  size={1.3} />
      <Cloud y={250} delay={3}   size={0.9} />
      <Cloud y={600} delay={10}  size={1.0} />
      <Cloud y={950} delay={5}   size={1.2} />
      <Cloud y={1300} delay={18} size={0.85} />

      {/* SVG dashed connecting path */}
      <svg
        className="absolute inset-0 pointer-events-none"
        width="100%" height={MAP_HEIGHT}
        viewBox={`0 0 100 ${MAP_HEIGHT}`}
        preserveAspectRatio="none"
        style={{ zIndex: 3 }}
      >
        {/* Path shadow */}
        <path d={PATH_D} fill="none" stroke="rgba(0,60,90,0.25)" strokeWidth="2.5"
          strokeDasharray="5 6" strokeLinecap="round" />
        {/* Path white dashes */}
        <path d={PATH_D} fill="none" stroke="white" strokeWidth="2"
          strokeDasharray="5 6" strokeLinecap="round" opacity={0.85} />
      </svg>

      {/* Sea creatures */}
      <SeaCreature emoji="🐋" x={72}  y={155}  duration={8}  delay={0}   scale={1.4} floatX={8}  floatY={10} />
      <SeaCreature emoji="🐙" x={14}  y={620}  duration={7}  delay={1.5} scale={1.5} floatX={16} floatY={14} />
      <SeaCreature emoji="🐟" x={80}  y={400}  duration={4}  delay={0.5} scale={0.9} />
      <SeaCreature emoji="🐠" x={8}   y={450}  duration={5}  delay={2}   scale={0.85} />
      <SeaCreature emoji="🐟" x={85}  y={880}  duration={4.5} delay={1}  scale={0.9} />
      <SeaCreature emoji="🐡" x={6}   y={1100} duration={6}  delay={0.8} scale={1.0} />
      <SeaCreature emoji="🐟" x={78}  y={1200} duration={3.8} delay={3}  scale={0.85} />
      <SeaCreature emoji="🐠" x={12}  y={1500} duration={5.5} delay={1.2} scale={0.9} />
      <SeaCreature emoji="🦑" x={82}  y={1650} duration={7}  delay={2}   scale={1.2} floatX={12} floatY={16} />
      <SeaCreature emoji="🐚" x={42}  y={680}  duration={5}  delay={3.5} scale={0.8} floatX={6} floatY={8} />

      {/* Shark fins */}
      <SharkFin x={6}  y={290}  delay={0} />
      <SharkFin x={78} y={700}  delay={3} />
      <SharkFin x={15} y={1080} delay={1.5} />
      <SharkFin x={72} y={1420} delay={4} />

      {/* Drifting sailboats */}
      <DriftingBoat y={380}  delay={0} />
      <DriftingBoat y={1000} delay={12} />
      <DriftingBoat y={1550} delay={6} />

      {/* Deep water label */}
      <div className="absolute inset-x-0 bottom-3 flex flex-col items-center gap-1 pointer-events-none"
        style={{ color: "rgba(255,255,255,0.45)", zIndex: 4 }}>
        <span className="text-2xl">🌊</span>
        <span className="text-[10px] font-extrabold tracking-widest uppercase">Βαθιά Θάλασσα</span>
      </div>

      {/* Islands */}
      {ISLANDS.map((island, idx) => (
        <IslandNode
          key={island.id}
          island={island}
          unlocked={unlockedIds.has(island.id)}
          isCurrent={idx === currentIdx}
          onClick={() => unlockedIds.has(island.id) && onIslandPress(island)}
        />
      ))}
    </div>
  );
}

// ─── Flip Card ────────────────────────────────────────────────────────────────

function FlipCardView({ card, onResult }: { card: FlipCard; onResult: (correct: boolean) => void }) {
  const [flipped, setFlipped] = useState(false);
  const [chosen, setChosen] = useState<"truth"|"myth"|null>(null);

  function pick(choice: "truth"|"myth") {
    if (flipped) return;
    setChosen(choice);
    setFlipped(true);
    setTimeout(() => onResult(choice === card.answer), 1400);
  }

  const correct = chosen === card.answer;

  return (
    <div className="flex flex-col items-center gap-5">
      <p className="text-xs font-bold uppercase tracking-widest text-[#5A7A7A]">Αλήθεια ή Μύθος;</p>
      <div className="w-full" style={{ perspective: 1100 }}>
        <motion.div className="relative w-full rounded-2xl shadow-lg"
          style={{ transformStyle:"preserve-3d", WebkitTransformStyle:"preserve-3d", minHeight:155 }}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration:0.65, ease:"easeInOut" }}>
          <div className="absolute inset-0 rounded-2xl flex items-center justify-center p-6"
            style={{ backfaceVisibility:"hidden", WebkitBackfaceVisibility:"hidden", background:"linear-gradient(135deg,#003841,#006D77)" }}>
            <p className="text-white font-bold text-center text-base leading-snug">{card.statement}</p>
          </div>
          <div className="absolute inset-0 rounded-2xl flex flex-col items-center justify-center p-6 gap-3"
            style={{ backfaceVisibility:"hidden", WebkitBackfaceVisibility:"hidden", transform:"rotateY(180deg)",
              background: correct ? "linear-gradient(135deg,#065f46,#06D6A0)" : "linear-gradient(135deg,#7f1d1d,#FF6B6B)" }}>
            <span className="text-4xl">{correct ? "✅" : "❌"}</span>
            <p className="text-white font-bold text-sm text-center leading-snug">{card.explanation}</p>
          </div>
        </motion.div>
      </div>
      {!flipped && (
        <div className="flex gap-3 w-full">
          <button type="button" onClick={() => pick("truth")}
            className="flex-1 py-3.5 rounded-2xl font-extrabold text-sm active:scale-95 transition-transform"
            style={{ background:"#06D6A0", color:"#002E39" }}>✅ Αλήθεια</button>
          <button type="button" onClick={() => pick("myth")}
            className="flex-1 py-3.5 rounded-2xl font-extrabold text-sm active:scale-95 transition-transform"
            style={{ background:"#FF6B6B", color:"white" }}>❌ Μύθος</button>
        </div>
      )}
    </div>
  );
}

// ─── Quiz ─────────────────────────────────────────────────────────────────────

function QuizView({ question, onResult }: { question: QuizQuestion; onResult: (correct: boolean) => void }) {
  const [selected, setSelected] = useState<number|null>(null);
  const answered = selected !== null;

  function handleSelect(idx: number) {
    if (answered) return;
    setSelected(idx);
    setTimeout(() => onResult(idx === question.correctIndex), 900);
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-xs font-bold uppercase tracking-widest text-[#5A7A7A]">Κουίζ</p>
      <p className="font-extrabold text-[#002E39] text-base leading-snug">{question.question}</p>
      <div className="flex flex-col gap-2.5">
        {question.options.map((opt, idx) => {
          const isCorrect = idx === question.correctIndex;
          const isSelected = idx === selected;
          let bg = "white", border = "rgba(0,46,57,0.15)", color = "#002E39";
          if (answered) {
            if (isCorrect) { bg = "rgba(6,214,160,0.15)"; border = "#06D6A0"; color = "#065f46"; }
            else if (isSelected) { bg = "rgba(255,107,107,0.15)"; border = "#FF6B6B"; color = "#7f1d1d"; }
          }
          return (
            <button key={idx} type="button" onClick={() => handleSelect(idx)}
              className="w-full text-left px-4 py-3.5 rounded-2xl border-2 font-bold text-sm transition-all active:scale-[0.98]"
              style={{ background:bg, borderColor:border, color }}>
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Learning modal ───────────────────────────────────────────────────────────

type Step = "video"|"flip-cards"|"quiz"|"result";

function LearningModal({ island, onClose, onComplete }: {
  island: IslandData; onClose: () => void; onComplete: () => void;
}) {
  const [step, setStep] = useState<Step>("video");
  const [flipQueue, setFlipQueue] = useState<FlipCard[]>([...island.flipCards]);
  const [flipIdx, setFlipIdx] = useState(0);
  const [flipKey, setFlipKey] = useState(0);
  const correctRef = useRef(0);

  const currentFlip = flipQueue[flipIdx];
  const stepOrder: Step[] = ["video","flip-cards","quiz"];
  const stepIdx = stepOrder.indexOf(step);

  function advanceFlip(correct: boolean) {
    if (!correct) setFlipQueue(q => [...q, currentFlip]);
    else correctRef.current += 1;
    const next = flipIdx + 1;
    setTimeout(() => {
      if (correct && next >= flipQueue.length) setStep("quiz");
      else { setFlipIdx(next); setFlipKey(k => k + 1); }
    }, 700);
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end" onClick={onClose}>
      <motion.div
        className="rounded-t-3xl border-t p-5 max-h-[92vh] overflow-y-auto"
        style={{ background:"#F0FAFA", borderColor:"rgba(0,46,57,0.12)" }}
        initial={{ y:"100%" }} animate={{ y:0 }} exit={{ y:"100%" }}
        transition={{ type:"spring", damping:28, stiffness:300 }}
        onClick={e => e.stopPropagation()}>
        <div className="w-10 h-1 rounded-full mx-auto mb-4" style={{ background:"rgba(0,46,57,0.15)" }} />
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#5A7A7A]">
              Νησί {island.level} · {island.landmark}
            </p>
            <p className="text-lg font-extrabold text-[#002E39]">
              {step==="video" && "Δες το βίντεο"}
              {step==="flip-cards" && "Αλήθεια ή Μύθος"}
              {step==="quiz" && "Κουίζ"}
              {step==="result" && "Ολοκληρώθηκε! 🎉"}
            </p>
          </div>
          <button type="button" onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background:"rgba(0,46,57,0.08)" }}>
            <X className="w-4 h-4 text-[#5A7A7A]" />
          </button>
        </div>

        {step !== "result" && (
          <div className="flex gap-1.5 mb-5">
            {stepOrder.map((s, i) => (
              <div key={s} className="flex-1 h-1 rounded-full transition-all duration-300"
                style={{ background: s===step ? "#002E39" : i<stepIdx ? "#06D6A0" : "rgba(0,46,57,0.12)" }} />
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          {step==="video" && (
            <motion.div key="video" initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-16 }}
              className="flex flex-col gap-4">
              <div className="video-slot">
                <div className="video-play"><Play className="w-6 h-6 text-white ml-1" /></div>
                <p className="text-[#5A7A7A] text-xs font-semibold z-10">Βίντεο: {island.label}</p>
              </div>
              <button type="button" onClick={() => setStep("flip-cards")}
                className="w-full py-3.5 rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 active:scale-95 transition-transform"
                style={{ background:"#002E39", color:"white" }}>
                Συνέχεια <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}

          {step==="flip-cards" && currentFlip && (
            <motion.div key={`flip-${flipKey}`} initial={{ opacity:0, x:24 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-24 }}>
              <div className="flex justify-between text-xs text-[#5A7A7A] mb-3">
                <span>Κάρτα {flipIdx+1} / {flipQueue.length}</span>
                <span>{correctRef.current} σωστά</span>
              </div>
              <FlipCardView key={flipKey} card={currentFlip} onResult={advanceFlip} />
            </motion.div>
          )}

          {step==="quiz" && (
            <motion.div key="quiz" initial={{ opacity:0, x:24 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-24 }}>
              <QuizView question={island.quiz} onResult={ok => { if (ok) setTimeout(() => setStep("result"), 700); }} />
            </motion.div>
          )}

          {step==="result" && (
            <motion.div key="result" initial={{ opacity:0, scale:0.88 }} animate={{ opacity:1, scale:1 }}
              className="flex flex-col items-center gap-5 py-6">
              <motion.div animate={{ rotate:[0,-12,12,-12,12,0], scale:[1,1.2,1] }} transition={{ duration:0.9 }}
                className="text-6xl">🏆</motion.div>
              <div className="text-center">
                <p className="text-2xl font-extrabold text-[#002E39] mb-1">Μπράβο!</p>
                <p className="text-sm text-[#5A7A7A]">Ολοκλήρωσες το <span className="font-bold text-[#002E39]">{island.label}</span></p>
              </div>
              <div className="flex items-center gap-2 px-5 py-3 rounded-2xl shadow"
                style={{ background:"linear-gradient(135deg,#002E39,#006D77)" }}>
                <Zap className="w-5 h-5" style={{ color:"#F59E0B" }} />
                <span className="text-white font-extrabold text-lg">+{island.xpReward} XP</span>
              </div>
              <button type="button" onClick={onComplete}
                className="w-full py-3.5 rounded-2xl font-extrabold text-sm active:scale-95 transition-transform"
                style={{ background:"#002E39", color:"white" }}>
                Πλεύσε στο επόμενο νησί 🏴‍☠️
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AcademyPage() {
  const { currentIdx, unlockedIds, totalXP, ready, completeIsland } = useProgress();
  const [activeIsland, setActiveIsland] = useState<IslandData|null>(null);

  if (!ready) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin"
          style={{ borderColor:"#5BB8D4", borderTopColor:"transparent" }} />
      </div>
    );
  }

  const current = ISLANDS[currentIdx];

  return (
    <div className="-mx-4">
      {/* Sticky top HUD */}
      <div
        className="sticky top-0 z-40 flex items-center justify-between px-4 py-2.5"
        style={{
          background:"rgba(91,184,212,0.95)",
          backdropFilter:"blur(12px)",
          borderBottom:"1px solid rgba(255,255,255,0.3)",
        }}
      >
        <div>
          <p className="text-white font-extrabold text-base leading-tight">🗺️ Χάρτης Θησαυρού</p>
          <p className="text-white/75 text-xs">Νησί {current.level}: {current.label}</p>
        </div>
        <div className="flex items-center gap-3">
          {/* Island progress dots */}
          <div className="flex items-center gap-1">
            {ISLANDS.map((island, idx) => (
              <div key={island.id} className="rounded-full transition-all duration-300"
                style={{
                  width: idx === currentIdx ? 20 : 7, height: 7,
                  background: unlockedIds.has(island.id)
                    ? idx === currentIdx ? "white" : "rgba(255,255,255,0.65)"
                    : "rgba(255,255,255,0.22)",
                }} />
            ))}
          </div>
          {/* XP chip */}
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full"
            style={{ background:"rgba(0,0,0,0.22)" }}>
            <Zap className="w-3.5 h-3.5" style={{ color:"#F59E0B" }} />
            <span className="text-white font-extrabold text-sm">{totalXP}</span>
          </div>
        </div>
      </div>

      <OceanMap currentIdx={currentIdx} unlockedIds={unlockedIds} onIslandPress={setActiveIsland} />

      <AnimatePresence>
        {activeIsland && (
          <LearningModal
            island={activeIsland}
            onClose={() => setActiveIsland(null)}
            onComplete={() => {
              completeIsland(activeIsland.id, activeIsland.xpReward);
              setActiveIsland(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
