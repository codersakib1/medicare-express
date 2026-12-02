import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  Search, ShoppingCart, Upload, Phone, Pill, X, Plus, Minus, Trash2, ShieldCheck,
  Truck, Clock, Headphones, FileText, Stethoscope, Baby, HeartPulse, Activity,
  Thermometer, Droplet, AlertTriangle, CheckCircle2, Info, ChevronRight, MapPin,
  Banknote, Smartphone, Package, Leaf, Cross, BadgeCheck, Sparkles, Mail, ClipboardList,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Sample catalog (demo data — prices are illustrative, in BDT)       */
/* ------------------------------------------------------------------ */
const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "fever", label: "Fever & Pain" },
  { id: "gastric", label: "Gastric & Digestive" },
  { id: "diabetes", label: "Diabetes Care" },
  { id: "vitamins", label: "Vitamins" },
  { id: "devices", label: "First Aid & Devices" },
];

const PRODUCTS = [
  {
    id: "napa-500", brand: "Napa", generic: "Paracetamol", strength: "500mg Tablet",
    manufacturer: "Beximco Pharmaceuticals Ltd.", category: "fever", rx: false, discount: 5,
    kind: "tablet", tint: "from-sky-100 to-sky-50 text-sky-600",
    units: [{ label: "Strip", note: "10 tablets", price: 12 }, { label: "Box", note: "20 strips · 200 tablets", price: 240 }],
    dosage: "Adults & children over 12: 1–2 tablets every 4–6 hours as needed. Do not exceed 8 tablets (4g) in 24 hours.",
    ingredients: "Paracetamol BP 500mg per tablet.",
    sideEffects: "Rare at normal doses: skin rash, nausea. Overdose can cause serious liver damage — seek urgent care if more than the maximum dose is taken.",
    storage: "Store below 30°C in a dry place, away from light. Keep out of reach of children.",
  },
  {
    id: "seclo-20", brand: "Seclo", generic: "Omeprazole", strength: "20mg Capsule",
    manufacturer: "Square Pharmaceuticals PLC", category: "gastric", rx: true, discount: 10,
    kind: "capsule", tint: "from-violet-100 to-violet-50 text-violet-600",
    units: [{ label: "Strip", note: "10 capsules", price: 60 }, { label: "Box", note: "5 strips · 50 capsules", price: 300 }],
    dosage: "Usually 1 capsule daily before breakfast, or as directed by your physician. Swallow whole — do not crush or chew.",
    ingredients: "Omeprazole BP 20mg (as enteric-coated pellets).",
    sideEffects: "Headache, abdominal pain, diarrhoea, flatulence. Long-term use may lower magnesium and vitamin B12 levels.",
    storage: "Store below 25°C in the original package to protect from moisture.",
  },
  {
    id: "entacyd-plus", brand: "Entacyd Plus", generic: "Aluminium Hydroxide + Magnesium Hydroxide + Simethicone",
    strength: "200ml Oral Suspension", manufacturer: "Square Pharmaceuticals PLC", category: "gastric",
    rx: false, discount: 0, kind: "liquid", tint: "from-pink-100 to-pink-50 text-pink-600",
    units: [{ label: "Bottle", note: "200ml", price: 95 }, { label: "Pack of 3", note: "3 × 200ml", price: 285 }],
    dosage: "Adults: 2–4 teaspoonfuls (10–20ml) after meals and at bedtime. Shake well before use.",
    ingredients: "Per 5ml: Aluminium Hydroxide 250mg, Magnesium Hydroxide 400mg, Simethicone 50mg.",
    sideEffects: "Constipation or diarrhoea. May reduce absorption of other medicines — take 2 hours apart.",
    storage: "Store below 30°C. Do not freeze. Use within 1 month of opening.",
  },
  {
    id: "comet-500", brand: "Comet", generic: "Metformin Hydrochloride", strength: "500mg Tablet",
    manufacturer: "Square Pharmaceuticals PLC", category: "diabetes", rx: true, discount: 8,
    kind: "tablet", tint: "from-amber-100 to-amber-50 text-amber-600",
    units: [{ label: "Strip", note: "10 tablets", price: 40 }, { label: "Box", note: "10 strips · 100 tablets", price: 400 }],
    dosage: "Taken with or after meals. Typical starting dose: 1 tablet once or twice daily — dose must be set by your doctor.",
    ingredients: "Metformin Hydrochloride BP 500mg.",
    sideEffects: "Nausea, stomach upset, metallic taste. Rarely lactic acidosis — seek care for unusual muscle pain or breathing difficulty.",
    storage: "Store below 30°C in a dry place.",
  },
  {
    id: "accuchek-strips", brand: "Accu-Chek Instant", generic: "Blood Glucose Test Strips", strength: "50 Strips",
    manufacturer: "Roche Diabetes Care", category: "diabetes", tags: ["devices"], rx: false, discount: 12,
    kind: "device", tint: "from-emerald-100 to-emerald-50 text-emerald-600",
    units: [{ label: "Pack", note: "50 strips", price: 1450 }, { label: "Twin Pack", note: "2 × 50 strips", price: 2800 }],
    dosage: "For use with Accu-Chek Instant meters only. Insert strip, apply a drop of blood to the yellow edge, read result in ~4 seconds.",
    ingredients: "In-vitro diagnostic test strip (FAD-GDH enzyme).",
    sideEffects: "For external diagnostic use only. Not a substitute for laboratory testing.",
    storage: "Store at 4–30°C. Close vial immediately after removing a strip. Do not use after expiry.",
  },
  {
    id: "ceevit-250", brand: "Ceevit", generic: "Vitamin C (Ascorbic Acid)", strength: "250mg Chewable Tablet",
    manufacturer: "Square Pharmaceuticals PLC", category: "vitamins", rx: false, discount: 0,
    kind: "tablet", tint: "from-orange-100 to-orange-50 text-orange-600",
    units: [{ label: "Strip", note: "15 tablets", price: 30 }, { label: "Box", note: "10 strips · 150 tablets", price: 300 }],
    dosage: "Adults: 1–2 tablets daily, chewed. Children: as advised by a physician.",
    ingredients: "Ascorbic Acid BP 250mg, orange flavour.",
    sideEffects: "High doses may cause stomach upset or diarrhoea. Use caution with history of kidney stones.",
    storage: "Store below 25°C, protected from light and moisture.",
  },
  {
    id: "calbo-d", brand: "Calbo-D", generic: "Calcium Carbonate + Vitamin D3", strength: "500mg + 200 IU Tablet",
    manufacturer: "Square Pharmaceuticals PLC", category: "vitamins", tags: ["babymom"], rx: false, discount: 10,
    kind: "tablet", tint: "from-teal-100 to-teal-50 text-teal-600",
    units: [{ label: "Strip", note: "15 tablets", price: 150 }, { label: "Bottle", note: "30 tablets", price: 290 }],
    dosage: "1 tablet twice daily after meals, or as directed. Often recommended during pregnancy and lactation — confirm with your doctor.",
    ingredients: "Elemental Calcium 500mg (as Calcium Carbonate), Cholecalciferol (Vitamin D3) 200 IU.",
    sideEffects: "Constipation, bloating. Avoid with high blood calcium. Separate from iron and thyroid tablets by 2–4 hours.",
    storage: "Store below 30°C in a dry place.",
  },
  {
    id: "omron-m2", brand: "Omron M2 Basic", generic: "Automatic Blood Pressure Monitor", strength: "Upper-arm, 1 piece",
    manufacturer: "Omron Healthcare", category: "devices", tags: ["devices"], rx: false, discount: 15,
    kind: "device", tint: "from-cyan-100 to-cyan-50 text-cyan-700",
    units: [{ label: "Monitor", note: "with standard cuff", price: 4200 }, { label: "With Adapter", note: "monitor + AC adapter", price: 4850 }],
    dosage: "Sit quietly for 5 minutes, arm at heart level. Wrap cuff 1–2cm above the elbow and press START. Measure at the same time daily.",
    ingredients: "Device · 4 × AA batteries included · 30-reading memory.",
    sideEffects: "Readings are for monitoring only. Consult a doctor for diagnosis and before changing any medication.",
    storage: "Store at -20 to 60°C. Keep away from water and direct sunlight.",
  },
  {
    id: "flex-thermo", brand: "Digital Thermometer", generic: "Flexible-Tip Clinical Thermometer", strength: "1 piece",
    manufacturer: "Microlife AG", category: "devices", tags: ["devices", "babymom"], rx: false, discount: 0,
    kind: "thermo", tint: "from-rose-100 to-rose-50 text-rose-600",
    units: [{ label: "Single", note: "1 thermometer", price: 350 }, { label: "Family Pack", note: "2 thermometers", price: 650 }],
    dosage: "Oral, underarm or rectal use. Soft flexible tip suitable for babies. Beeps when reading is complete (~60 seconds).",
    ingredients: "Device · mercury-free · fever alarm above 37.8°C.",
    sideEffects: "Clean the tip with alcohol before and after each use. Use separate thermometers for oral and rectal use.",
    storage: "Store in the protective case at room temperature.",
  },
  {
    id: "savlon-liquid", brand: "Savlon Antiseptic", generic: "Chloroxylenol", strength: "4.8% w/v Liquid",
    manufacturer: "ACI Limited", category: "devices", tags: ["babymom"], rx: false, discount: 5,
    kind: "liquid", tint: "from-lime-100 to-lime-50 text-lime-700",
    units: [{ label: "100ml", note: "bottle", price: 70 }, { label: "500ml", note: "bottle", price: 250 }],
    dosage: "First aid: dilute 1 part in 20 parts water for cleaning cuts and grazes. Household: dilute as directed on label.",
    ingredients: "Chloroxylenol BP 4.8% w/v, pine oil, isopropyl alcohol.",
    sideEffects: "For external use only. Do not swallow. Avoid contact with eyes. May irritate sensitive skin if used undiluted.",
    storage: "Store below 30°C. Keep tightly closed and out of reach of children.",
  },
];

const HELPLINE = "16XXX";
const DELIVERY_FEE = 60;
const FREE_DELIVERY_OVER = 1000;

const tk = (n) => "৳" + Math.round(n).toLocaleString("en-IN");
const finalPrice = (p, i) => Math.round(p.units[i].price * (1 - p.discount / 100));

/* ------------------------------------------------------------------ */
/*  Small building blocks                                              */
/* ------------------------------------------------------------------ */
function RxBadge({ rx, size = "sm" }) {
  const cls = size === "sm" ? "text-[11px] px-2 py-0.5" : "text-xs px-2.5 py-1";
  return rx ? (
    <span className={`inline-flex items-center gap-1 rounded-full bg-red-50 text-red-700 ring-1 ring-red-200 font-semibold ${cls}`}>
      <FileText className="w-3 h-3" /> Prescription Required
    </span>
  ) : (
    <span className={`inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 font-semibold ${cls}`}>
      <ShieldCheck className="w-3 h-3" /> OTC (No Rx Needed)
    </span>
  );
}

/* Packaging illustrations (representative). Set `image: "https://…"` on a product to use a real photo instead. */
const ART = {
  "napa-500": { type: "blister", pill: "#ffffff", pack: "#0284c7" },
  "seclo-20": { type: "blister", capsule: ["#7c3aed", "#ede9fe"], pack: "#6d28d9" },
  "entacyd-plus": { type: "syrup", pack: "#db2777" },
  "comet-500": { type: "blister", pill: "#ffffff", oval: true, pack: "#d97706" },
  "accuchek-strips": { type: "strips", pack: "#059669" },
  "ceevit-250": { type: "blister", pill: "#fb923c", pack: "#ea580c" },
  "calbo-d": { type: "jar", pack: "#0d9488" },
  "omron-m2": { type: "bp", pack: "#0e7490" },
  "flex-thermo": { type: "thermo", pack: "#e11d48" },
  "savlon-liquid": { type: "antiseptic", pack: "#65a30d" },
};

function MedicineImage({ p, className = "" }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  if (p.image) return <img src={p.image} alt={`${p.brand} ${p.strength}`} className={`${className} object-contain`} loading="lazy" />;
  const a = ART[p.id] || { type: "blister", pill: "#fff", pack: "#0d9488" };
  const foil = `foil${uid}`, glass = `glass${uid}`, shine = `shine${uid}`;
  const pack = a.pack;

  const packBox = (x, y, w, h, rot) => (
    <g transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`}>
      <rect x={x + 3} y={y + 4} width={w} height={h} rx="6" fill="#0f172a" opacity=".12" />
      <rect x={x} y={y} width={w} height={h} rx="6" fill={pack} />
      <rect x={x} y={y + h * 0.58} width={w} height={h * 0.2} fill="#fff" opacity=".88" />
      <rect x={x + 8} y={y + 10} width={w * 0.45} height="7" rx="3.5" fill="#fff" opacity=".95" />
      <rect x={x + 8} y={y + 21} width={w * 0.3} height="4" rx="2" fill="#fff" opacity=".6" />
      <rect x={x + 8} y={y + h * 0.63} width={w * 0.5} height="4" rx="2" fill={pack} opacity=".7" />
      <path d={`M${x + w - 22} ${y + 12}h8v-5h6v5h8v6h-8v5h-6v-5h-8z`} fill="#fff" opacity=".9" />
    </g>
  );

  let body;
  if (a.type === "blister") {
    const cells = [];
    for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) {
      const cx = 86 + c * 20, cy = 64 + r * 30, used = r === 1 && c === 4;
      cells.push(
        <g key={`${r}${c}`}>
          <circle cx={cx} cy={cy} r="9.5" fill="#fff" opacity={used ? 0.2 : 0.55} stroke="#94a3b8" strokeWidth=".8" />
          {used ? <path d={`M${cx - 6} ${cy - 3}l4 4 3-5 4 6`} stroke="#94a3b8" fill="none" strokeWidth="1" />
            : a.capsule ? (
              <g transform={`rotate(-35 ${cx} ${cy})`}>
                <rect x={cx - 9} y={cy - 4} width="18" height="8" rx="4" fill={a.capsule[1]} stroke="#0f172a" strokeOpacity=".15" strokeWidth=".6" />
                <path d={`M${cx} ${cy - 4}h-5a4 4 0 0 0 0 8h5z`} fill={a.capsule[0]} />
                <rect x={cx - 6} y={cy - 2.6} width="9" height="1.6" rx=".8" fill="#fff" opacity=".5" />
              </g>
            ) : a.oval ? (
              <g transform={`rotate(-20 ${cx} ${cy})`}>
                <ellipse cx={cx} cy={cy} rx="8" ry="5.2" fill={a.pill} stroke="#0f172a" strokeOpacity=".18" strokeWidth=".7" />
                <line x1={cx} y1={cy - 4.5} x2={cx} y2={cy + 4.5} stroke="#0f172a" strokeOpacity=".15" strokeWidth=".8" />
              </g>
            ) : (
              <g>
                <circle cx={cx} cy={cy} r="7" fill={a.pill} stroke="#0f172a" strokeOpacity=".18" strokeWidth=".7" />
                <line x1={cx - 5} y1={cy} x2={cx + 5} y2={cy} stroke="#0f172a" strokeOpacity=".15" strokeWidth=".8" />
              </g>
            )}
          {!used && <circle cx={cx - 3} cy={cy - 3.5} r="3" fill={`url(#${shine})`} />}
        </g>
      );
    }
    body = (
      <>
        {packBox(14, 22, 98, 74, -8)}
        <g transform="rotate(5 128 79)">
          <rect x="74" y="47" width="110" height="66" rx="8" fill="#0f172a" opacity=".12" transform="translate(3 4)" />
          <rect x="72" y="46" width="110" height="66" rx="8" fill={`url(#${foil})`} stroke="#94a3b8" strokeWidth=".8" />
          <line x1="72" y1="79" x2="182" y2="79" stroke="#94a3b8" strokeWidth=".6" strokeDasharray="2 2" />
          {cells}
        </g>
      </>
    );
  } else if (a.type === "syrup") {
    body = (
      <>
        <rect x="84" y="18" width="32" height="18" rx="3" fill="#f8fafc" stroke="#cbd5e1" />
        {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={88 + i * 5} y1="20" x2={88 + i * 5} y2="34" stroke="#cbd5e1" strokeWidth=".8" />)}
        <rect x="88" y="36" width="24" height="10" fill="#92400e" />
        <rect x="62" y="44" width="76" height="84" rx="16" fill={`url(#${glass})`} />
        <rect x="66" y="66" width="68" height="46" rx="4" fill="#fff" />
        <rect x="66" y="66" width="68" height="13" rx="4" fill={pack} />
        <rect x="72" y="85" width="40" height="5" rx="2.5" fill="#334155" opacity=".7" />
        <rect x="72" y="94" width="52" height="3" rx="1.5" fill="#94a3b8" />
        <rect x="72" y="100" width="30" height="3" rx="1.5" fill="#94a3b8" />
        <rect x="69" y="50" width="6" height="68" rx="3" fill="#fff" opacity=".22" />
        <path d="M148 98h30l-4 28h-22z" fill="#fff" opacity=".9" stroke="#cbd5e1" />
        <path d="M150.5 110h25l-2 14h-21z" fill={pack} opacity=".35" />
        <line x1="152" y1="104" x2="158" y2="104" stroke="#94a3b8" /><line x1="152" y1="116" x2="158" y2="116" stroke="#94a3b8" />
      </>
    );
  } else if (a.type === "antiseptic") {
    body = (
      <>
        <rect x="84" y="16" width="32" height="20" rx="4" fill="#f8fafc" stroke="#cbd5e1" />
        <path d="M88 36h24v8l10 8v68a8 8 0 0 1-8 8H86a8 8 0 0 1-8-8V52l10-8z" fill="#fff" stroke="#cbd5e1" />
        <path d="M80 70h40v50a6 6 0 0 1-6 6H86a6 6 0 0 1-6-6z" fill={pack} opacity=".85" />
        <rect x="80" y="74" width="40" height="34" fill="#fff" />
        <path d="M95 80h10v7h7v10h-7v7H95v-7h-7V87h7z" fill={pack} />
        <rect x="83" y="54" width="5" height="64" rx="2.5" fill="#fff" opacity=".5" />
        <ellipse cx="150" cy="122" rx="16" ry="4" fill={pack} opacity=".25" />
      </>
    );
  } else if (a.type === "jar") {
    body = (
      <>
        <rect x="70" y="20" width="60" height="20" rx="5" fill={pack} />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <line key={i} x1={75 + i * 6} y1="23" x2={75 + i * 6} y2="37" stroke="#fff" strokeOpacity=".35" />)}
        <rect x="64" y="40" width="72" height="88" rx="14" fill="#fff" stroke="#cbd5e1" />
        <rect x="64" y="60" width="72" height="46" fill={pack} />
        <rect x="72" y="68" width="38" height="7" rx="3.5" fill="#fff" />
        <rect x="72" y="80" width="26" height="4" rx="2" fill="#fff" opacity=".7" />
        <circle cx="118" cy="92" r="8" fill="#fff" opacity=".9" />
        <rect x="70" y="44" width="5" height="78" rx="2.5" fill="#f1f5f9" />
        <ellipse cx="154" cy="121" rx="10" ry="5" fill="#f8fafc" stroke="#cbd5e1" />
        <ellipse cx="170" cy="117" rx="10" ry="5" fill="#f8fafc" stroke="#cbd5e1" transform="rotate(-20 170 117)" />
      </>
    );
  } else if (a.type === "strips") {
    body = (
      <>
        {packBox(22, 34, 84, 90, -4)}
        <rect x="116" y="34" width="48" height="16" rx="5" fill={pack} />
        <rect x="120" y="48" width="40" height="78" rx="8" fill="#e2e8f0" stroke="#cbd5e1" />
        <rect x="120" y="66" width="40" height="34" fill="#fff" />
        <rect x="126" y="73" width="22" height="5" rx="2.5" fill={pack} />
        <rect x="126" y="83" width="28" height="3" rx="1.5" fill="#94a3b8" />
        <g transform="rotate(-12 150 122)">
          <rect x="118" y="118" width="64" height="9" rx="2" fill="#fff" stroke="#94a3b8" strokeWidth=".8" />
          <rect x="118" y="118" width="10" height="9" rx="2" fill="#facc15" />
          <rect x="160" y="120" width="18" height="5" fill="#cbd5e1" />
        </g>
      </>
    );
  } else if (a.type === "bp") {
    body = (
      <>
        <path d="M70 92c10 0 14 18 30 18" stroke="#475569" strokeWidth="3" fill="none" />
        <rect x="12" y="60" width="64" height="58" rx="12" fill="#334155" />
        <rect x="18" y="66" width="52" height="20" rx="5" fill="#64748b" />
        <rect x="18" y="92" width="52" height="5" rx="2.5" fill="#475569" />
        <rect x="96" y="30" width="92" height="92" rx="18" fill="#0f172a" opacity=".1" transform="translate(3 4)" />
        <rect x="96" y="30" width="92" height="92" rx="18" fill="#fff" stroke="#cbd5e1" />
        <rect x="106" y="40" width="72" height="48" rx="7" fill="#ccfbf1" stroke="#99f6e4" />
        <text x="172" y="62" textAnchor="end" fontFamily="ui-monospace,monospace" fontWeight="700" fontSize="19" fill="#0f172a">120</text>
        <text x="172" y="82" textAnchor="end" fontFamily="ui-monospace,monospace" fontWeight="700" fontSize="15" fill="#0f172a">80</text>
        <path d="M114 74c-4-4-4-8 0-8 2 0 3 2 3 2s1-2 3-2c4 0 4 4 0 8l-3 3z" fill="#e11d48" />
        <circle cx="142" cy="104" r="10" fill={pack} />
        <circle cx="142" cy="104" r="4" fill="none" stroke="#fff" strokeWidth="1.6" />
        <rect x="160" y="100" width="16" height="7" rx="3.5" fill="#cbd5e1" />
        <rect x="110" y="100" width="16" height="7" rx="3.5" fill="#cbd5e1" />
      </>
    );
  } else if (a.type === "thermo") {
    body = (
      <g transform="rotate(-22 100 74)">
        <rect x="14" y="70" width="34" height="9" rx="4.5" fill="#cbd5e1" />
        <circle cx="14" cy="74.5" r="5.5" fill="#94a3b8" />
        <rect x="40" y="61" width="146" height="28" rx="14" fill="#0f172a" opacity=".1" transform="translate(2 4)" />
        <rect x="40" y="61" width="146" height="28" rx="14" fill="#fff" stroke="#cbd5e1" />
        <rect x="140" y="61" width="46" height="28" rx="14" fill={pack} />
        <rect x="66" y="66" width="56" height="18" rx="4" fill="#ecfeff" stroke="#a5f3fc" />
        <text x="94" y="80" textAnchor="middle" fontFamily="ui-monospace,monospace" fontWeight="700" fontSize="13" fill="#0f172a">36.8°</text>
        <circle cx="156" cy="75" r="5" fill="#fff" opacity=".9" />
      </g>
    );
  }

  return (
    <svg viewBox="0 0 200 140" className={className} role="img" aria-label={`${p.brand} ${p.strength}`}>
      <defs>
        <linearGradient id={foil} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8fafc" /><stop offset=".45" stopColor="#cbd5e1" /><stop offset=".55" stopColor="#e2e8f0" /><stop offset="1" stopColor="#94a3b8" />
        </linearGradient>
        <linearGradient id={glass} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#b45309" /><stop offset=".5" stopColor="#92400e" /><stop offset="1" stopColor="#78350f" />
        </linearGradient>
        <radialGradient id={shine}><stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="100" cy="130" rx="80" ry="6" fill="#0f172a" opacity=".07" />
      {body}
    </svg>
  );
}

function ProductArt({ p, big }) {
  return (
    <div className={`relative bg-gradient-to-br ${p.tint} rounded-xl overflow-hidden ${big ? "h-44" : "h-36"}`}>
      <MedicineImage p={p} className="absolute inset-0 w-full h-full p-2" />
    </div>
  );
}

function Modal({ open, onClose, title, children, wide }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-[2px]" onClick={onClose} />
      <div className={`relative bg-white w-full ${wide ? "sm:max-w-2xl" : "sm:max-w-lg"} max-h-[92vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl shadow-2xl`}>
        <div className="sticky top-0 bg-white/95 backdrop-blur flex items-center justify-between px-5 py-4 border-b border-slate-100 z-10">
          <h2 className="text-lg font-bold text-slate-900">{title}</h2>
          <button onClick={onClose} className="p-2 -mr-2 rounded-full hover:bg-slate-100 text-slate-500" aria-label="Close">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

function Field({ label, children, hint, error }) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold text-slate-700 mb-1.5">{label}</span>
      {children}
      {error ? <span className="block text-xs text-red-600 mt-1">{error}</span> : hint ? <span className="block text-xs text-slate-500 mt-1">{hint}</span> : null}
    </label>
  );
}
const inputCls = "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500";
const validPhone = (v) => /^(?:\+?88)?01[3-9]\d{8}$/.test(v.replace(/[\s-]/g, ""));

function FileDrop({ file, onFile, compact }) {
  const [drag, setDrag] = useState(false);
  const [err, setErr] = useState("");
  const ref = useRef(null);
  const take = (f) => {
    if (!f) return;
    const ok = /^image\//.test(f.type) || f.type === "application/pdf";
    if (!ok) return setErr("Please upload an image (JPG, PNG) or a PDF.");
    if (f.size > 10 * 1024 * 1024) return setErr("File is larger than 10 MB.");
    setErr("");
    onFile(f);
  };
  if (file) {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
        <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-emerald-600 shrink-0"><FileText className="w-5 h-5" /></div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-slate-800 truncate">{file.name}</p>
          <p className="text-xs text-emerald-700 flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Attached · {(file.size / 1024).toFixed(0)} KB</p>
        </div>
        <button onClick={() => onFile(null)} className="text-xs font-semibold text-slate-500 hover:text-red-600 px-2 py-1">Remove</button>
      </div>
    );
  }
  return (
    <div>
      <div
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); take(e.dataTransfer.files?.[0]); }}
        onClick={() => ref.current?.click()}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && ref.current?.click()}
        role="button" tabIndex={0}
        className={`cursor-pointer rounded-xl border-2 border-dashed text-center transition ${compact ? "p-3" : "p-6"} ${drag ? "border-teal-500 bg-teal-50" : "border-slate-300 bg-slate-50 hover:border-teal-400 hover:bg-teal-50/50"}`}
      >
        <Upload className={`mx-auto text-teal-600 ${compact ? "w-5 h-5 mb-1" : "w-8 h-8 mb-2"}`} />
        <p className="text-sm font-semibold text-slate-800">{compact ? "Tap to attach prescription" : "Drag & drop your prescription here"}</p>
        {!compact && <p className="text-xs text-slate-500 mt-1">or <span className="text-teal-700 font-semibold underline">browse files</span> · JPG, PNG or PDF up to 10 MB</p>}
        <input ref={ref} type="file" accept="image/*,application/pdf" className="hidden" onChange={(e) => { take(e.target.files?.[0]); e.target.value = ""; }} />
      </div>
      {err && <p className="text-xs text-red-600 mt-1.5">{err}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Product card                                                       */
/* ------------------------------------------------------------------ */
function ProductCard({ p, unitIdx, setUnit, onAdd, onView, inCart }) {
  const price = finalPrice(p, unitIdx);
  const mrp = p.units[unitIdx].price;
  return (
    <article className="group flex flex-col bg-white rounded-2xl border border-slate-200 p-3 sm:p-4 shadow-sm hover:shadow-md hover:border-teal-200 transition">
      <div className="relative">
        <ProductArt p={p} />
        {p.discount > 0 && (
          <span className="absolute top-2 left-2 bg-red-600 text-white text-[11px] font-bold rounded-md px-2 py-0.5 shadow">{p.discount}% OFF</span>
        )}
      </div>
      <div className="mt-3 flex-1 flex flex-col">
        <div className="mb-1.5"><RxBadge rx={p.rx} /></div>
        <h3 className="text-base font-bold text-slate-900 leading-snug">
          {p.brand} <span className="font-semibold text-slate-500 text-sm">{p.strength}</span>
        </h3>
        <p className="text-sm text-teal-700 font-medium leading-snug line-clamp-2">{p.generic}</p>
        <p className="text-xs text-slate-500 mt-0.5">{p.manufacturer}</p>

        <div className="mt-3 grid grid-cols-2 gap-1 bg-slate-100 rounded-xl p-1" role="radiogroup" aria-label={`Pack size for ${p.brand}`}>
          {p.units.map((u, i) => (
            <button
              key={u.label} role="radio" aria-checked={unitIdx === i}
              onClick={() => setUnit(p.id, i)}
              className={`rounded-lg px-2 py-1.5 text-xs font-semibold leading-tight transition ${unitIdx === i ? "bg-white text-teal-800 shadow ring-1 ring-teal-200" : "text-slate-600 hover:text-slate-900"}`}
            >
              {u.label}
              <span className="block text-[10px] font-normal text-slate-500 truncate">{u.note}</span>
            </button>
          ))}
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-xl font-extrabold text-slate-900">{tk(price)}</span>
          {p.discount > 0 && <span className="text-sm text-slate-400 line-through">{tk(mrp)}</span>}
          <span className="text-xs text-slate-500">/ {p.units[unitIdx].label.toLowerCase()}</span>
        </div>

        <div className="mt-3 grid grid-cols-[1fr_auto] gap-2 mt-auto pt-3">
          <button
            onClick={() => onAdd(p, unitIdx)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white text-sm font-semibold px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
          >
            <ShoppingCart className="w-4 h-4" /> {inCart ? `Add more (${inCart})` : "Add to Cart"}
          </button>
          <button
            onClick={() => onView(p)}
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-sm font-semibold px-3 py-2.5"
            aria-label={`View details for ${p.brand}`}
          >
            <Info className="w-4 h-4 sm:mr-1" /><span className="hidden sm:inline">Details</span>
          </button>
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/*  Main app                                                           */
/* ------------------------------------------------------------------ */
export default function App() {
  const [query, setQuery] = useState("");
  const [searchFocus, setSearchFocus] = useState(false);
  const [category, setCategory] = useState("all");
  const [tag, setTag] = useState(null); // quick-action collections: devices | babymom
  const [units, setUnits] = useState({}); // productId -> unit index
  const [cart, setCart] = useState([]); // {key, id, unitIdx, qty}
  const [cartOpen, setCartOpen] = useState(false);
  const [detail, setDetail] = useState(null);
  const [rxOpen, setRxOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [cartRxFile, setCartRxFile] = useState(null);
  const [toast, setToast] = useState(null);
  const productsRef = useRef(null);

  const byId = useMemo(() => Object.fromEntries(PRODUCTS.map((p) => [p.id, p])), []);
  const setUnit = (id, i) => setUnits((u) => ({ ...u, [id]: i }));
  const unitOf = (id) => units[id] ?? 0;

  // Lock background scroll while any overlay is open
  const overlay = cartOpen || !!detail || rxOpen || checkoutOpen;
  useEffect(() => {
    document.body.style.overflow = overlay ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [overlay]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  const q = query.trim().toLowerCase();
  const matches = (p) =>
    !q || [p.brand, p.generic, p.manufacturer, p.strength].some((s) => s.toLowerCase().includes(q));

  const visible = PRODUCTS.filter((p) =>
    matches(p) &&
    (category === "all" || p.category === category || (category === "devices" && p.tags?.includes("devices"))) &&
    (!tag || p.tags?.includes(tag) || (tag === "devices" && p.category === "devices"))
  );
  const suggestions = q ? PRODUCTS.filter(matches).slice(0, 6) : [];

  /* ---- cart ---- */
  const addToCart = (p, unitIdx, qty = 1) => {
    const key = `${p.id}:${unitIdx}`;
    setCart((c) => {
      const hit = c.find((x) => x.key === key);
      return hit ? c.map((x) => (x.key === key ? { ...x, qty: Math.min(99, x.qty + qty) } : x)) : [...c, { key, id: p.id, unitIdx, qty }];
    });
    setToast({ text: `${p.brand} (${p.units[unitIdx].label}) added to cart`, rx: p.rx });
  };
  const changeQty = (key, d) =>
    setCart((c) => c.map((x) => (x.key === key ? { ...x, qty: Math.max(1, Math.min(99, x.qty + d)) } : x)));
  const removeItem = (key) => setCart((c) => c.filter((x) => x.key !== key));

  const lines = cart.map((x) => {
    const p = byId[x.id];
    const unit = finalPrice(p, x.unitIdx);
    return { ...x, p, unit, mrp: p.units[x.unitIdx].price, total: unit * x.qty };
  });
  const count = cart.reduce((s, x) => s + x.qty, 0);
  const subtotal = lines.reduce((s, l) => s + l.total, 0);
  const savings = lines.reduce((s, l) => s + (l.mrp - l.unit) * l.qty, 0);
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_OVER ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;
  const rxItems = lines.filter((l) => l.p.rx);
  const needsRx = rxItems.length > 0 && !cartRxFile;
  const qtyInCart = (id) => cart.filter((x) => x.id === id).reduce((s, x) => s + x.qty, 0);

  const goProducts = () => productsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  const pickCategory = (id) => { setCategory(id); setTag(null); };
  const quick = (action) => {
    if (action === "rx") return setRxOpen(true);
    setQuery("");
    if (action === "vitamins") { setCategory("vitamins"); setTag(null); }
    else { setCategory("all"); setTag(action); }
    goProducts();
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 antialiased" style={{ fontFamily: "'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" }}>
      {/* ---------- Top strip ---------- */}
      <div className="bg-teal-800 text-teal-50 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between gap-3">
          <span className="flex items-center gap-1.5 min-w-0"><Truck className="w-4 h-4 shrink-0" /> <span className="truncate">Same-day delivery inside Dhaka · Free over {tk(FREE_DELIVERY_OVER)}</span></span>
          <a href={`tel:${HELPLINE}`} className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-full px-3 py-1 shrink-0">
            <Phone className="w-3.5 h-3.5" /> Emergency: {HELPLINE}
          </a>
        </div>
      </div>

      {/* ---------- Sticky navbar ---------- */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center gap-3">
          <a href="#top" className="flex items-center gap-2 shrink-0" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white flex items-center justify-center shadow">
              <Cross className="w-5 h-5" strokeWidth={3} />
            </span>
            <span className="leading-tight">
              <span className="block text-lg font-extrabold text-slate-900 tracking-tight">MediCare<span className="text-teal-600"> Express</span></span>
              <span className="block text-[11px] text-slate-500 font-medium">Licensed Online Pharmacy</span>
            </span>
          </a>

          <div className="ml-auto flex items-center gap-2 sm:order-3">
            <button onClick={() => setRxOpen(true)} className="inline-flex items-center gap-2 rounded-xl bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200 hover:bg-emerald-100 font-semibold text-sm px-3 py-2.5">
              <Upload className="w-4 h-4" /><span className="hidden sm:inline">Upload Prescription</span><span className="sm:hidden">Rx</span>
            </button>
            <button onClick={() => setCartOpen(true)} className="relative inline-flex items-center justify-center w-11 h-11 rounded-xl bg-teal-600 hover:bg-teal-700 text-white" aria-label={`Open cart, ${count} items`}>
              <ShoppingCart className="w-5 h-5" />
              {count > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[22px] h-[22px] px-1 rounded-full bg-red-600 text-white text-xs font-bold flex items-center justify-center ring-2 ring-white">{count}</span>
              )}
            </button>
          </div>

          {/* Live search */}
          <div className="relative w-full sm:w-auto sm:flex-1 sm:order-2 sm:max-w-xl sm:mx-4">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
            <input
              type="search" value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setSearchFocus(true)}
              onBlur={() => setTimeout(() => setSearchFocus(false), 150)}
              onKeyDown={(e) => { if (e.key === "Enter") { setSearchFocus(false); e.currentTarget.blur(); goProducts(); } }}
              placeholder="Search Napa, Seclo, Paracetamol, Omeprazole…"
              className="w-full rounded-xl border border-slate-300 bg-slate-50 pl-11 pr-10 py-3 text-base focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              aria-label="Search medicines by brand or generic name"
            />
            {query && (
              <button onClick={() => setQuery("")} className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-slate-400 hover:bg-slate-200" aria-label="Clear search"><X className="w-4 h-4" /></button>
            )}
            {searchFocus && q && (
              <div className="absolute left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden z-50">
                {suggestions.length === 0 ? (
                  <div className="p-4 text-sm text-slate-600">No medicine found for “{query}”. <button onMouseDown={() => setRxOpen(true)} className="text-teal-700 font-semibold underline">Upload a prescription</button> and our pharmacist will source it.</div>
                ) : suggestions.map((p) => (
                  <button key={p.id} onMouseDown={() => setDetail(p)} className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-teal-50">
                    <Pill className="w-4 h-4 text-teal-600 shrink-0" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-slate-900 truncate">{p.brand} <span className="font-normal text-slate-500">{p.strength}</span></span>
                      <span className="block text-xs text-slate-500 truncate">{p.generic} · {p.manufacturer}</span>
                    </span>
                    <span className="text-sm font-bold text-slate-800 shrink-0">{tk(finalPrice(p, 0))}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section className="bg-gradient-to-br from-teal-50 via-white to-emerald-50 border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 py-10 sm:py-14 grid lg:grid-cols-[1.2fr_1fr] gap-8 items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 bg-teal-100 rounded-full px-3 py-1"><BadgeCheck className="w-4 h-4" /> DGDA-licensed · Pharmacist verified</span>
              <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold text-slate-900 leading-[1.08] tracking-tight">
                Genuine medicines,<br className="hidden sm:block" /> delivered to your door.
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-xl">
                Order everyday medicines, healthcare devices and supplements — or just upload your prescription and our registered pharmacists will prepare your order.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={goProducts} className="inline-flex items-center gap-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold px-5 py-3.5">Shop medicines <ChevronRight className="w-4 h-4" /></button>
                <button onClick={() => setRxOpen(true)} className="inline-flex items-center gap-2 rounded-xl bg-white ring-1 ring-slate-300 hover:ring-teal-400 text-slate-800 font-semibold px-5 py-3.5"><Upload className="w-4 h-4 text-teal-600" /> Upload prescription</button>
              </div>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
              {[
                { icon: Clock, t: "Delivery in 2–24 hours", d: "Same-day in Dhaka, 24–48h nationwide" },
                { icon: ShieldCheck, t: "100% genuine products", d: "Sourced directly from manufacturers" },
                { icon: Headphones, t: "24/7 pharmacist support", d: `Call ${HELPLINE} any time` },
              ].map(({ icon: I, t, d }) => (
                <li key={t} className="flex items-center gap-3 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
                  <span className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0"><I className="w-5 h-5" /></span>
                  <span><span className="block font-bold text-slate-900">{t}</span><span className="block text-sm text-slate-500">{d}</span></span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Quick actions ---------- */}
        <section className="max-w-7xl mx-auto px-4 -mt-0 pt-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              { id: "rx", icon: ClipboardList, t: "Order via Prescription", d: "Upload & we'll do the rest", c: "bg-teal-600 text-white", ic: "bg-white/20" },
              { id: "devices", icon: Stethoscope, t: "Healthcare Devices", d: "BP monitors, thermometers", c: "bg-white text-slate-900 border border-slate-200", ic: "bg-cyan-100 text-cyan-700" },
              { id: "babymom", icon: Baby, t: "Baby & Mom Care", d: "Gentle care essentials", c: "bg-white text-slate-900 border border-slate-200", ic: "bg-rose-100 text-rose-600" },
              { id: "vitamins", icon: Leaf, t: "Vitamins & Supplements", d: "Daily immunity & bone health", c: "bg-white text-slate-900 border border-slate-200", ic: "bg-amber-100 text-amber-700" },
            ].map(({ id, icon: I, t, d, c, ic }) => (
              <button key={id} onClick={() => quick(id)} className={`text-left rounded-2xl p-4 shadow-sm hover:shadow-md transition ${c}`}>
                <span className={`w-11 h-11 rounded-xl flex items-center justify-center ${ic}`}><I className="w-5 h-5" /></span>
                <span className="block mt-3 font-bold leading-tight">{t}</span>
                <span className={`block text-xs mt-1 ${id === "rx" ? "text-teal-50" : "text-slate-500"}`}>{d}</span>
              </button>
            ))}
          </div>
        </section>

        {/* ---------- Products ---------- */}
        <section ref={productsRef} className="max-w-7xl mx-auto px-4 py-10 scroll-mt-36">
          <div className="flex flex-wrap items-end justify-between gap-2 mb-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Shop medicines & essentials</h2>
              <p className="text-sm text-slate-500 mt-1">Prices in BDT, inclusive of VAT. Sample catalog for demonstration.</p>
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 snap-x" role="tablist" aria-label="Medicine categories">
            {CATEGORIES.map((c) => (
              <button
                key={c.id} role="tab" aria-selected={category === c.id && !tag}
                onClick={() => pickCategory(c.id)}
                className={`snap-start shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition ${category === c.id && !tag ? "bg-teal-600 text-white shadow" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
              >{c.label}</button>
            ))}
          </div>

          {(q || tag) && (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-slate-600">{visible.length} result{visible.length !== 1 && "s"}</span>
              {q && <span className="inline-flex items-center gap-1 bg-teal-50 text-teal-800 rounded-full pl-3 pr-1 py-1 font-medium">“{query}” <button onClick={() => setQuery("")} className="p-0.5 rounded-full hover:bg-teal-100" aria-label="Clear search"><X className="w-3.5 h-3.5" /></button></span>}
              {tag && <span className="inline-flex items-center gap-1 bg-teal-50 text-teal-800 rounded-full pl-3 pr-1 py-1 font-medium">{tag === "babymom" ? "Baby & Mom Care" : "Healthcare Devices"} <button onClick={() => setTag(null)} className="p-0.5 rounded-full hover:bg-teal-100" aria-label="Clear collection"><X className="w-3.5 h-3.5" /></button></span>}
            </div>
          )}

          {visible.length === 0 ? (
            <div className="mt-8 text-center rounded-2xl border border-dashed border-slate-300 p-10">
              <Search className="w-10 h-10 mx-auto text-slate-300" />
              <p className="mt-3 font-semibold text-slate-800">No matching medicines</p>
              <p className="text-sm text-slate-500 mt-1">Try a brand (Napa) or generic name (Paracetamol), or let our pharmacist find it for you.</p>
              <div className="mt-4 flex justify-center gap-2 flex-wrap">
                <button onClick={() => { setQuery(""); setCategory("all"); setTag(null); }} className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold">Clear filters</button>
                <button onClick={() => setRxOpen(true)} className="rounded-xl bg-teal-600 text-white px-4 py-2.5 text-sm font-semibold">Upload prescription</button>
              </div>
            </div>
          ) : (
            <div className="mt-5 grid grid-cols-1 min-[440px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
              {visible.map((p) => (
                <ProductCard key={p.id} p={p} unitIdx={unitOf(p.id)} setUnit={setUnit} onAdd={addToCart} onView={setDetail} inCart={qtyInCart(p.id)} />
              ))}
            </div>
          )}
        </section>

        {/* ---------- How Rx works ---------- */}
        <section className="bg-slate-50 border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-[1fr_2fr] gap-6 items-center">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">Have a prescription?</h2>
              <p className="text-slate-600 mt-2">Prescription medicines are dispensed only after a registered pharmacist reviews a valid prescription.</p>
            </div>
            <ol className="grid sm:grid-cols-3 gap-3">
              {[
                { i: Upload, t: "Upload", d: "Photo or PDF of your prescription" },
                { i: HeartPulse, t: "Pharmacist review", d: "We call to confirm items & price" },
                { i: Package, t: "Delivered", d: "Pay cash or mobile on delivery" },
              ].map(({ i: I, t, d }, n) => (
                <li key={t} className="bg-white rounded-2xl border border-slate-200 p-4">
                  <span className="flex items-center gap-2 text-teal-700 font-bold"><span className="w-7 h-7 rounded-full bg-teal-600 text-white text-sm flex items-center justify-center">{n + 1}</span><I className="w-5 h-5" /></span>
                  <p className="mt-2 font-bold text-slate-900">{t}</p>
                  <p className="text-sm text-slate-500">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      {/* ---------- Trust footer ---------- */}
      <footer className="bg-slate-900 text-slate-300">
        <div className="max-w-7xl mx-auto px-4 pt-10 pb-6">
          <div className="rounded-2xl bg-amber-50 text-amber-900 border border-amber-200 p-4 flex gap-3">
            <AlertTriangle className="w-6 h-6 shrink-0 text-amber-600" />
            <div>
              <p className="font-bold">Medical disclaimer</p>
              <p className="text-sm mt-0.5">Consult a registered physician before taking any medication. Information on this website is for general reference and is not a substitute for professional medical advice, diagnosis or treatment. In an emergency, call 999 or visit the nearest hospital.</p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
            <div>
              <p className="flex items-center gap-2 text-white font-extrabold text-lg"><Cross className="w-5 h-5 text-teal-400" strokeWidth={3} /> MediCare Express</p>
              <p className="text-sm mt-2 text-slate-400">Your trusted online pharmacy for genuine medicines and healthcare essentials.</p>
            </div>
            <div>
              <p className="text-white font-bold mb-3">Licensing</p>
              <ul className="space-y-1.5 text-sm">
                <li className="flex gap-2"><BadgeCheck className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" /> Drug License No: DL-XXXX-XXXX</li>
                <li className="flex gap-2"><BadgeCheck className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" /> Trade License No: TRAD/DNCC/XXXXXX</li>
                <li className="flex gap-2"><Stethoscope className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" /> Pharmacist in charge: Reg. No. A-XXXX</li>
              </ul>
            </div>
            <div>
              <p className="text-white font-bold mb-3">Customer support</p>
              <ul className="space-y-1.5 text-sm">
                {["Track my order", "Returns & refund policy", "Prescription policy", "Privacy policy", "FAQs"].map((l) => (
                  <li key={l}><a href="#top" className="hover:text-teal-300">{l}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-white font-bold mb-3">Contact</p>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2"><Phone className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" /> Helpline {HELPLINE} (24/7)</li>
                <li className="flex gap-2"><Mail className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" /> support@medicare-express.example</li>
                <li className="flex gap-2"><MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" /> House XX, Road XX, Dhanmondi, Dhaka</li>
              </ul>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-slate-800 text-center sm:text-left sm:flex sm:items-center sm:justify-between gap-4">
            <p className="text-sm text-slate-300 font-semibold">Copyright © {new Date().getFullYear()} Sheybul Alif Sakib. All rights reserved.</p>
            <p className="text-xs text-slate-500 mt-1 sm:mt-0">MediCare Express · Prototype with sample data. Brand names belong to their respective manufacturers.</p>
          </div>
        </div>
      </footer>

      {/* ---------- Toast ---------- */}
      {toast && !cartOpen && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[70] w-[calc(100%-2rem)] max-w-md bg-slate-900 text-white rounded-xl shadow-2xl px-4 py-3 flex items-center gap-3" role="status">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm flex-1">{toast.text}{toast.rx && <span className="block text-amber-300 text-xs">Prescription needed at checkout</span>}</span>
          <button onClick={() => { setToast(null); setCartOpen(true); }} className="text-sm font-semibold text-teal-300 shrink-0">View cart</button>
        </div>
      )}

      {/* ---------- Detail modal ---------- */}
      <Modal open={!!detail} onClose={() => setDetail(null)} title="Medicine details" wide>
        {detail && (() => {
          const p = detail;
          const ui = unitOf(p.id);
          return (
            <div>
              <div className="grid sm:grid-cols-[200px_1fr] gap-5">
                <div className="relative">
                  <ProductArt p={p} big />
                  {p.discount > 0 && <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold rounded-md px-2 py-0.5">{p.discount}% OFF</span>}
                </div>
                <div>
                  <RxBadge rx={p.rx} size="md" />
                  <h3 className="mt-2 text-2xl font-extrabold text-slate-900">{p.brand}</h3>
                  <p className="text-teal-700 font-semibold">{p.generic}</p>
                  <p className="text-sm text-slate-600">{p.strength} · {p.manufacturer}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Image is representative; actual packaging may vary.</p>
                  <div className="mt-3 grid grid-cols-2 gap-1 bg-slate-100 rounded-xl p-1">
                    {p.units.map((u, i) => (
                      <button key={u.label} onClick={() => setUnit(p.id, i)} className={`rounded-lg px-2 py-2 text-sm font-semibold ${ui === i ? "bg-white text-teal-800 shadow ring-1 ring-teal-200" : "text-slate-600"}`}>
                        {u.label} <span className="block text-[11px] font-normal text-slate-500">{u.note}</span>
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-2xl font-extrabold">{tk(finalPrice(p, ui))}</span>
                    {p.discount > 0 && <span className="text-slate-400 line-through">{tk(p.units[ui].price)}</span>}
                  </div>
                </div>
              </div>

              {p.rx && (
                <div className="mt-4 flex gap-2 rounded-xl bg-red-50 border border-red-200 p-3 text-sm text-red-800">
                  <FileText className="w-5 h-5 shrink-0" /> This is a prescription-only medicine. A valid prescription from a registered physician is required before dispatch.
                </div>
              )}

              <dl className="mt-5 divide-y divide-slate-100 border border-slate-200 rounded-xl">
                {[
                  { i: Pill, t: "Dosage & administration", v: p.dosage },
                  { i: Sparkles, t: "Active ingredients", v: p.ingredients },
                  { i: AlertTriangle, t: "Side effects & warnings", v: p.sideEffects, warn: true },
                  { i: Package, t: "Storage", v: p.storage },
                ].map(({ i: I, t, v, warn }) => (
                  <div key={t} className="p-4 flex gap-3">
                    <I className={`w-5 h-5 shrink-0 mt-0.5 ${warn ? "text-amber-600" : "text-teal-600"}`} />
                    <div><dt className="font-bold text-slate-900 text-sm">{t}</dt><dd className="text-sm text-slate-600 mt-0.5 leading-relaxed">{v}</dd></div>
                  </div>
                ))}
              </dl>

              <p className="mt-4 text-xs text-slate-500 flex gap-2"><Info className="w-4 h-4 shrink-0" /> Information is for reference only. Always read the package insert and consult a registered physician or pharmacist before use.</p>

              <button onClick={() => { addToCart(p, ui); setDetail(null); }} className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3.5">
                <ShoppingCart className="w-5 h-5" /> Add to cart · {tk(finalPrice(p, ui))}
              </button>
            </div>
          );
        })()}
      </Modal>

      {/* ---------- Prescription modal ---------- */}
      <RxUploadModal open={rxOpen} onClose={() => setRxOpen(false)} />

      {/* ---------- Cart drawer ---------- */}
      <div className={`fixed inset-0 z-50 ${cartOpen ? "" : "pointer-events-none"}`} aria-hidden={!cartOpen}>
        <div className={`absolute inset-0 bg-slate-900/50 transition-opacity ${cartOpen ? "opacity-100" : "opacity-0"}`} onClick={() => setCartOpen(false)} />
        <aside className={`absolute right-0 top-0 h-full w-full sm:max-w-md bg-white shadow-2xl flex flex-col transition-transform duration-300 ${cartOpen ? "translate-x-0" : "translate-x-full"}`} aria-label="Shopping cart">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
            <h2 className="text-lg font-bold flex items-center gap-2"><ShoppingCart className="w-5 h-5 text-teal-600" /> Your cart <span className="text-slate-400 font-medium">({count})</span></h2>
            <button onClick={() => setCartOpen(false)} className="p-2 -mr-2 rounded-full hover:bg-slate-100" aria-label="Close cart"><X className="w-5 h-5" /></button>
          </div>

          {lines.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
              <div className="w-16 h-16 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center"><ShoppingCart className="w-8 h-8" /></div>
              <p className="mt-4 font-bold text-slate-900">Your cart is empty</p>
              <p className="text-sm text-slate-500 mt-1">Search a medicine or upload a prescription to get started.</p>
              <button onClick={() => { setCartOpen(false); goProducts(); }} className="mt-5 rounded-xl bg-teal-600 text-white font-semibold px-5 py-3">Browse medicines</button>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {rxItems.length > 0 && (
                  <div className={`rounded-xl border p-3 ${cartRxFile ? "border-emerald-200 bg-emerald-50/50" : "border-red-200 bg-red-50"}`}>
                    <p className={`text-sm font-semibold flex gap-2 ${cartRxFile ? "text-emerald-800" : "text-red-800"}`}>
                      {cartRxFile ? <CheckCircle2 className="w-5 h-5 shrink-0" /> : <AlertTriangle className="w-5 h-5 shrink-0" />}
                      {cartRxFile ? "Prescription attached — a pharmacist will verify it." : `${rxItems.map((l) => l.p.brand).filter((v, i, a) => a.indexOf(v) === i).join(", ")} require${rxItems.length === 1 ? "s" : ""} a valid prescription.`}
                    </p>
                    <div className="mt-2"><FileDrop file={cartRxFile} onFile={setCartRxFile} compact /></div>
                  </div>
                )}
                {lines.map((l) => (
                  <div key={l.key} className="flex gap-3 rounded-xl border border-slate-200 p-3">
                    <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${l.p.tint} p-1 shrink-0`}>
                      <MedicineImage p={l.p} className="w-full h-full" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex justify-between gap-2">
                        <p className="font-bold text-slate-900 text-sm leading-tight">{l.p.brand} <span className="font-normal text-slate-500">{l.p.strength}</span></p>
                        <button onClick={() => removeItem(l.key)} className="text-slate-400 hover:text-red-600 p-1 -m-1 shrink-0" aria-label={`Remove ${l.p.brand}`}><Trash2 className="w-4 h-4" /></button>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        <span className="font-semibold text-teal-700">{l.p.units[l.unitIdx].label}</span> · {l.p.units[l.unitIdx].note}
                        {l.p.rx && <span className="ml-1 text-red-600 font-semibold">· Rx</span>}
                      </p>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-lg border border-slate-300">
                          <button onClick={() => changeQty(l.key, -1)} disabled={l.qty <= 1} className="w-9 h-9 flex items-center justify-center disabled:text-slate-300" aria-label="Decrease quantity"><Minus className="w-4 h-4" /></button>
                          <span className="w-8 text-center text-sm font-bold" aria-live="polite">{l.qty}</span>
                          <button onClick={() => changeQty(l.key, 1)} className="w-9 h-9 flex items-center justify-center" aria-label="Increase quantity"><Plus className="w-4 h-4" /></button>
                        </div>
                        <div className="text-right">
                          <p className="font-extrabold text-slate-900">{tk(l.total)}</p>
                          <p className="text-[11px] text-slate-500">{tk(l.unit)} each</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-200 p-4 space-y-1.5 text-sm bg-slate-50">
                <div className="flex justify-between"><span className="text-slate-600">Subtotal</span><span className="font-semibold">{tk(subtotal)}</span></div>
                {savings > 0 && <div className="flex justify-between text-emerald-700"><span>You save</span><span className="font-semibold">−{tk(savings)}</span></div>}
                <div className="flex justify-between"><span className="text-slate-600">Delivery fee</span><span className="font-semibold">{delivery === 0 ? <span className="text-emerald-700">FREE</span> : tk(delivery)}</span></div>
                {delivery > 0 && <p className="text-xs text-slate-500">Add {tk(FREE_DELIVERY_OVER - subtotal)} more for free delivery.</p>}
                <div className="flex justify-between text-base pt-2 border-t border-slate-200"><span className="font-bold">Total</span><span className="font-extrabold text-slate-900">{tk(total)}</span></div>
                <button
                  disabled={needsRx}
                  onClick={() => setCheckoutOpen(true)}
                  className="mt-2 w-full rounded-xl bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 disabled:text-slate-600 text-white font-semibold py-3.5"
                >{needsRx ? "Attach prescription to continue" : "Proceed to checkout"}</button>
              </div>
            </>
          )}
        </aside>
      </div>

      {/* ---------- Checkout ---------- */}
      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        lines={lines} subtotal={subtotal} delivery={delivery} total={total}
        hasRx={rxItems.length > 0}
        onPlaced={() => { setCart([]); setCartRxFile(null); setCartOpen(false); }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Prescription upload modal                                          */
/* ------------------------------------------------------------------ */
function RxUploadModal({ open, onClose }) {
  const [file, setFile] = useState(null);
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [tried, setTried] = useState(false);
  const [ref, setRef] = useState(null);

  const close = () => {
    onClose();
    if (ref) { setFile(null); setPhone(""); setAddress(""); setNote(""); setTried(false); setRef(null); }
  };
  const errors = {
    file: !file && "Please attach your prescription.",
    phone: !validPhone(phone) && "Enter a valid Bangladeshi mobile number (e.g. 01712345678).",
    address: address.trim().length < 10 && "Please enter your full delivery address.",
  };
  const submit = (e) => {
    e.preventDefault();
    setTried(true);
    if (Object.values(errors).some(Boolean)) return;
    setRef("RX-" + Math.random().toString(36).slice(2, 8).toUpperCase());
  };

  return (
    <Modal open={open} onClose={close} title={ref ? "Request received" : "Upload prescription"}>
      {ref ? (
        <div className="text-center py-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center"><CheckCircle2 className="w-9 h-9" /></div>
          <p className="mt-4 text-xl font-extrabold text-slate-900">Thank you!</p>
          <p className="text-slate-600 mt-1">Your reference is <span className="font-bold text-slate-900">{ref}</span>.</p>
          <p className="text-sm text-slate-500 mt-3">A registered pharmacist will call <span className="font-semibold">{phone}</span> within 30 minutes to confirm your medicines and the total price.</p>
          <button onClick={close} className="mt-6 w-full rounded-xl bg-teal-600 text-white font-semibold py-3.5">Done</button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="space-y-4">
          <div className="rounded-xl bg-teal-50 text-teal-900 text-sm p-3 flex gap-2"><Info className="w-5 h-5 shrink-0 text-teal-600" /> Make sure the doctor's name, BMDC registration, date and medicines are clearly visible.</div>
          <div>
            <FileDrop file={file} onFile={setFile} />
            {tried && errors.file && <p className="text-xs text-red-600 mt-1">{errors.file}</p>}
          </div>
          <Field label="Mobile number" error={tried && errors.phone}>
            <input type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01XXXXXXXXX" className={inputCls} />
          </Field>
          <Field label="Delivery address" error={tried && errors.address}>
            <textarea rows={3} autoComplete="street-address" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="House, road, area, city" className={inputCls} />
          </Field>
          <Field label="Note for pharmacist (optional)" hint="e.g. 'Only 1 month of medicines' or 'Need generic alternative'">
            <input value={note} onChange={(e) => setNote(e.target.value)} className={inputCls} />
          </Field>
          <button type="submit" className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3.5"><Upload className="w-5 h-5" /> Submit order request</button>
          <p className="text-xs text-slate-500 text-center">Your prescription is shared only with our licensed pharmacists.</p>
        </form>
      )}
    </Modal>
  );
}

/* ------------------------------------------------------------------ */
/*  Checkout modal                                                     */
/* ------------------------------------------------------------------ */
function CheckoutModal({ open, onClose, lines, subtotal, delivery, total, hasRx, onPlaced }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [pay, setPay] = useState("cod");
  const [wallet, setWallet] = useState("bKash");
  const [tried, setTried] = useState(false);
  const [order, setOrder] = useState(null);

  const close = () => {
    onClose();
    if (order) { setOrder(null); setTried(false); }
  };
  const errors = {
    name: name.trim().length < 2 && "Please enter your name.",
    phone: !validPhone(phone) && "Enter a valid Bangladeshi mobile number.",
    address: address.trim().length < 10 && "Please enter your full delivery address.",
  };
  const place = (e) => {
    e.preventDefault();
    setTried(true);
    if (Object.values(errors).some(Boolean)) return;
    setOrder({ id: "MCX-" + Date.now().toString().slice(-6), total, pay: pay === "cod" ? "Cash on Delivery" : wallet, hasRx });
    onPlaced();
  };

  return (
    <Modal open={open} onClose={close} title={order ? "Order confirmed" : "Checkout"}>
      {order ? (
        <div className="text-center py-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center"><CheckCircle2 className="w-9 h-9" /></div>
          <p className="mt-4 text-xl font-extrabold text-slate-900">Order placed!</p>
          <p className="text-slate-600 mt-1">Order <span className="font-bold text-slate-900">{order.id}</span> · {tk(order.total)}</p>
          <p className="text-sm text-slate-500 mt-3">
            Payment: {order.pay}.{order.pay !== "Cash on Delivery" && ` You'll receive a ${order.pay} payment request on your phone.`}
            {order.hasRx && " Our pharmacist will verify your prescription before dispatch."}
          </p>
          <button onClick={close} className="mt-6 w-full rounded-xl bg-teal-600 text-white font-semibold py-3.5">Continue shopping</button>
        </div>
      ) : (
        <form onSubmit={place} noValidate className="space-y-4">
          <div className="rounded-xl border border-slate-200 divide-y divide-slate-100 text-sm">
            {lines.map((l) => (
              <div key={l.key} className="flex justify-between gap-3 px-3 py-2">
                <span className="text-slate-700 min-w-0 truncate">{l.qty} × {l.p.brand} ({l.p.units[l.unitIdx].label})</span>
                <span className="font-semibold shrink-0">{tk(l.total)}</span>
              </div>
            ))}
            <div className="flex justify-between px-3 py-2 text-slate-600"><span>Delivery</span><span>{delivery ? tk(delivery) : "FREE"}</span></div>
            <div className="flex justify-between px-3 py-2.5 font-extrabold text-base"><span>Total</span><span>{tk(total)}</span></div>
          </div>

          <Field label="Full name" error={tried && errors.name}><input autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={inputCls} /></Field>
          <Field label="Mobile number" error={tried && errors.phone}><input type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01XXXXXXXXX" className={inputCls} /></Field>
          <Field label="Delivery address" error={tried && errors.address}><textarea rows={2} autoComplete="street-address" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="House, road, area, city" className={inputCls} /></Field>

          <fieldset>
            <legend className="text-sm font-semibold text-slate-700 mb-2">Payment method</legend>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: "cod", icon: Banknote, t: "Cash on Delivery", d: "Pay when you receive" },
                { id: "mobile", icon: Smartphone, t: "Mobile Payment", d: "bKash · Nagad · Rocket" },
              ].map(({ id, icon: I, t, d }) => (
                <label key={id} className={`cursor-pointer rounded-xl border-2 p-3 ${pay === id ? "border-teal-600 bg-teal-50" : "border-slate-200"}`}>
                  <input type="radio" name="pay" value={id} checked={pay === id} onChange={() => setPay(id)} className="sr-only" />
                  <I className={`w-5 h-5 ${pay === id ? "text-teal-700" : "text-slate-500"}`} />
                  <span className="block font-bold text-sm mt-1">{t}</span>
                  <span className="block text-xs text-slate-500">{d}</span>
                </label>
              ))}
            </div>
            {pay === "mobile" && (
              <div className="mt-3 flex gap-2">
                {["bKash", "Nagad", "Rocket"].map((w) => (
                  <button type="button" key={w} onClick={() => setWallet(w)} className={`flex-1 rounded-lg py-2.5 text-sm font-semibold border ${wallet === w ? "bg-slate-900 text-white border-slate-900" : "border-slate-300 text-slate-700"}`}>{w}</button>
                ))}
              </div>
            )}
          </fieldset>

          {hasRx && <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-2.5 flex gap-2"><AlertTriangle className="w-4 h-4 shrink-0" /> Prescription items are dispatched only after pharmacist verification.</p>}

          <button type="submit" className="w-full rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3.5">Place order · {tk(total)}</button>
        </form>
      )}
    </Modal>
  );
}
