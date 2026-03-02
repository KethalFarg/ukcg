import { useState, useCallback, useRef, useEffect } from "react";

/* ─── UKCG Brand Tokens ─── */
const T = {
  bg: "#1A1A2E",
  bgAlt: "#1E1E2E",
  card: "#2D2D3D",
  cardBorder: "rgba(255,255,255,0.08)",
  divider: "#3D3D4D",
  accent: "#E6A817",
  accentDark: "#C48C0E",
  accentGlow: "rgba(230,168,23,0.3)",
  accentSubtle: "rgba(230,168,23,0.15)",
  accentBorder: "rgba(230,168,23,0.4)",
  text: "#FFFFFF",
  textBody: "#B0B0B0",
  textDim: "rgba(255,255,255,0.35)",
  inputBg: "#363648",
  inputBorder: "rgba(255,255,255,0.12)",
  font: "'Segoe UI', system-ui, sans-serif",
  logoUrl: "https://imagedelivery.net/ye6TBwd9tSy8dGYL2VHjgg/a8432884-bd95-4d01-724b-ef3a295f2e00/public",
};

const PAGE_BG = { background: `linear-gradient(135deg, ${T.bg} 0%, ${T.bgAlt} 50%, ${T.bg} 100%)`, fontFamily: T.font };
const CARD_STYLE = { background: T.card, border: `1px solid ${T.cardBorder}`, boxShadow: "0 24px 48px rgba(0,0,0,0.5)" };

const QUESTIONS = [
  {
    id: "facility",
    text: "What type(s) of furnace does your facility operate?",
    type: "multi",
    options: ["Electric Arc Furnace (EAF)", "Ladle Furnace (LF)", "Submerged Arc Furnace", "Other"],
  },
  {
    id: "diameter",
    text: "What diameter range of graphite electrodes does your facility primarily purchase?",
    type: "multi",
    options: ["425–600mm", "600–700mm", "700–800mm", "Multiple sizes"],
  },
  {
    id: "ranking",
    text: "Please rank these factors by importance when selecting a graphite electrode supplier (drag to reorder, #1 = most important):",
    type: "rank",
    options: [
      "Electrode performance (consumption rate, breakage, arc stability)",
      "Technical support & engineering services",
      "Product quality & consistency",
      "Delivery reliability & lead times",
      "Price",
      "Supplier financial stability",
      "Inventory / JIT availability",
    ],
  },
  {
    id: "switched",
    text: "In the past 3 years, have you switched your primary graphite electrode supplier?",
    type: "single",
    options: ["Yes", "No"],
  },
  {
    id: "switchReason",
    text: "If you switched, what was the primary reason?",
    type: "single",
    options: [
      "Better technical support / engineering",
      "Better electrode performance",
      "Lower price",
      "Better delivery terms",
      "Performance issues with previous supplier",
      "Supply disruption from previous supplier",
      "Other",
    ],
    condition: (answers) => answers.switched === "Yes",
  },
  {
    id: "techImportance",
    text: "How important is on-site technical assistance (furnace tuning, consumption optimization, breakage analysis) in your purchasing decision?",
    type: "single",
    options: ["Critical — won't buy without it", "Very important", "Somewhat important", "Not important"],
  },
  {
    id: "premium",
    text: "Would you pay a premium for electrodes that include comprehensive technical support and performance monitoring?",
    type: "single",
    options: ["Yes, gladly", "Yes, depending on premium amount", "No", "We already do"],
  },
  {
    id: "importSource",
    text: "Do you currently purchase graphite electrodes from any of the following sources?",
    type: "multi",
    options: [
      "U.S. domestic producers",
      "European producers",
      "Japanese producers",
      "Chinese producers",
      "Indian producers",
      "Other international sources",
    ],
  },
  {
    id: "role",
    text: "What best describes your role?",
    type: "single",
    options: [
      "Procurement / Purchasing Manager",
      "Plant Manager / Operations Director",
      "EAF / Melt Shop Manager",
      "VP / Director of Supply Chain",
      "Technical / Engineering Manager",
      "Other",
    ],
  },
  {
    id: "additionalReasons",
    text: "Are there any additional factors, concerns, or comments you'd like to share regarding your graphite electrode purchasing decisions?",
    type: "text",
  },
];

const IDENTITY_FIELDS = [
  { id: "respondentName", label: "Full Name", type: "text", placeholder: "John Smith" },
  { id: "title", label: "Job Title", type: "text", placeholder: "Procurement Manager" },
  { id: "company", label: "Company / Mill Name", type: "text", placeholder: "Acme Steel Corp." },
  { id: "email", label: "Email Address", type: "email", placeholder: "john@acmesteel.com" },
  { id: "phone", label: "Phone Number", type: "tel", placeholder: "(555) 123-4567" },
  { id: "location", label: "Facility Location (City, State)", type: "text", placeholder: "Pittsburgh, PA" },
  { id: "date", label: "Date", type: "date", readOnly: true },
];

/* ─── Header with logo ─── */
function Header() {
  const [logoErr, setLogoErr] = useState(false);
  return (
    <div
      className="flex items-center justify-between px-5 py-3 rounded-xl mb-5"
      style={{ background: "rgba(0,0,0,0.25)", border: `1px solid ${T.cardBorder}` }}
    >
      <div className="flex-shrink-0">
        {logoErr ? (
          <span className="text-xl font-bold" style={{ color: T.text }}>UKCG</span>
        ) : (
          <img
            src={T.logoUrl}
            alt="UKCG"
            style={{ width: 140, height: "auto", objectFit: "contain" }}
            onError={() => setLogoErr(true)}
          />
        )}
      </div>
      <h1 className="text-sm sm:text-base font-semibold text-right ml-4" style={{ color: T.textBody, lineHeight: 1.3 }}>
        UKCG Electrode<br className="sm:hidden" /> Purchasing Assessment
      </h1>
    </div>
  );
}

/* ─── Identity Form ─── */
function IdentityForm({ identity, onChange, errors }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {IDENTITY_FIELDS.map((field) => (
        <div key={field.id}>
          <label className="block text-xs font-medium mb-1.5" style={{ color: T.textBody }}>
            {field.label} {!field.readOnly && <span style={{ color: T.accent }}>*</span>}
          </label>
          <input
            type={field.type}
            value={identity[field.id] || ""}
            readOnly={field.readOnly}
            placeholder={field.placeholder}
            onChange={(e) => onChange(field.id, e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all"
            style={{
              background: field.readOnly ? "rgba(255,255,255,0.03)" : T.inputBg,
              border: errors[field.id] ? "1px solid #e74c3c" : `1px solid ${T.inputBorder}`,
              color: field.readOnly ? T.textDim : T.text,
              cursor: field.readOnly ? "default" : "text",
            }}
          />
          {errors[field.id] && (
            <p className="text-xs mt-1" style={{ color: "#e74c3c" }}>{errors[field.id]}</p>
          )}
        </div>
      ))}
    </div>
  );
}

/* ─── Signature Pad ─── */
function SignaturePad({ signatureDataURL, onSignatureChange, error }) {
  const canvasRef = useRef(null);
  const isDrawing = useRef(false);
  const hasDrawn = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#fff";
  }, []);

  const getPos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    if (e.touches) return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const startDraw = (e) => {
    e.preventDefault();
    isDrawing.current = true;
    hasDrawn.current = true;
    const ctx = canvasRef.current.getContext("2d");
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  };

  const draw = (e) => {
    if (!isDrawing.current) return;
    e.preventDefault();
    const ctx = canvasRef.current.getContext("2d");
    const pos = getPos(e);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };

  const endDraw = (e) => {
    if (!isDrawing.current) return;
    e.preventDefault();
    isDrawing.current = false;
    if (hasDrawn.current) onSignatureChange(canvasRef.current.toDataURL("image/png"));
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const dpr = window.devicePixelRatio || 1;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
    hasDrawn.current = false;
    onSignatureChange(null);
  };

  return (
    <div>
      <div className="rounded-xl overflow-hidden" style={{ border: error ? "1px solid #e74c3c" : `1px solid ${T.inputBorder}`, background: "rgba(0,0,0,0.3)" }}>
        <canvas
          ref={canvasRef}
          style={{ width: "100%", height: 180, display: "block", touchAction: "none", cursor: "crosshair" }}
          onMouseDown={startDraw} onMouseMove={draw} onMouseUp={endDraw} onMouseLeave={endDraw}
          onTouchStart={startDraw} onTouchMove={draw} onTouchEnd={endDraw}
        />
      </div>
      {error && <p className="text-xs mt-1" style={{ color: "#e74c3c" }}>{error}</p>}
      <div className="flex items-center justify-between mt-3">
        <p className="text-xs" style={{ color: T.textDim }}>Draw your signature above</p>
        <button type="button" onClick={clearCanvas} className="text-xs px-3 py-1 rounded-md transition-all"
          style={{ background: "rgba(255,255,255,0.06)", color: T.textBody, border: `1px solid ${T.cardBorder}` }}>
          Clear Signature
        </button>
      </div>
      <p className="text-xs mt-4 leading-relaxed" style={{ color: T.textDim }}>
        By signing above, I attest that the information provided in this survey is accurate and reflects my professional
        knowledge of our facility's graphite electrode purchasing practices. I understand this data may be submitted as
        part of proceedings before the U.S. International Trade Commission.
      </p>
    </div>
  );
}

/* ─── Rank Question (mouse + touch) ─── */
function RankQuestion({ options, value, onChange }) {
  const [dragIdx, setDragIdx] = useState(null);
  const [overIdx, setOverIdx] = useState(null);
  const containerRef = useRef(null);
  const touchIdx = useRef(null);
  const items = value || [...options];

  const handleDragStart = (i) => setDragIdx(i);
  const handleDragOver = (e, i) => { e.preventDefault(); setOverIdx(i); };
  const handleDrop = (i) => {
    if (dragIdx === null || dragIdx === i) return;
    const next = [...items]; const [moved] = next.splice(dragIdx, 1); next.splice(i, 0, moved);
    onChange(next); setDragIdx(null); setOverIdx(null);
  };

  const getItemIndexAtY = (clientY) => {
    if (!containerRef.current) return null;
    const children = containerRef.current.children;
    for (let i = 0; i < children.length; i++) {
      const r = children[i].getBoundingClientRect();
      if (clientY >= r.top && clientY <= r.bottom) return i;
    }
    return null;
  };

  const handleTouchStart = (e, i) => { touchIdx.current = i; setDragIdx(i); };
  const handleTouchMove = (e) => {
    if (touchIdx.current === null) return;
    e.preventDefault();
    const idx = getItemIndexAtY(e.touches[0].clientY);
    if (idx !== null) setOverIdx(idx);
  };
  const handleTouchEnd = () => {
    if (touchIdx.current === null) return;
    if (overIdx !== null && touchIdx.current !== overIdx) {
      const next = [...items]; const [moved] = next.splice(touchIdx.current, 1); next.splice(overIdx, 0, moved);
      onChange(next);
    }
    touchIdx.current = null; setDragIdx(null); setOverIdx(null);
  };

  const medalBg = (i) => i === 0 ? T.accent : i === 1 ? "#8a8a8a" : i === 2 ? "#a0673a" : "rgba(255,255,255,0.1)";
  const medalFg = (i) => i < 3 ? "#fff" : "rgba(255,255,255,0.5)";

  return (
    <div className="space-y-2" ref={containerRef}>
      {items.map((item, i) => (
        <div
          key={item} draggable
          onDragStart={() => handleDragStart(i)} onDragOver={(e) => handleDragOver(e, i)}
          onDrop={() => handleDrop(i)} onDragEnd={() => { setDragIdx(null); setOverIdx(null); }}
          onTouchStart={(e) => handleTouchStart(e, i)} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd}
          className="flex items-center gap-3 p-3 rounded-lg cursor-grab active:cursor-grabbing transition-all duration-150"
          style={{
            background: dragIdx === i ? "rgba(217,70,168,0.2)" : overIdx === i ? "rgba(217,70,168,0.1)" : "rgba(0,0,0,0.25)",
            border: overIdx === i ? `1px solid ${T.accent}` : `1px solid ${T.cardBorder}`,
            opacity: dragIdx === i ? 0.6 : 1,
            transform: overIdx === i ? "scale(1.02)" : "scale(1)",
            touchAction: "none",
          }}
        >
          <span className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
            style={{ background: medalBg(i), color: medalFg(i) }}>{i + 1}</span>
          <span className="text-sm" style={{ color: "rgba(255,255,255,0.85)" }}>{item}</span>
          <span className="ml-auto text-xs" style={{ color: T.textDim }}>⠿</span>
        </div>
      ))}
    </div>
  );
}

/* ─── Progress Bar ─── */
function ProgressBar({ step, total }) {
  const pct = (step / total) * 100;
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="text-xs" style={{ color: T.textDim }}>{step} / {total}</span>
      <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${T.accent}, ${T.accentDark})` }} />
      </div>
    </div>
  );
}

/* ─── Nav Buttons ─── */
function NavButtons({ onPrev, onNext, nextLabel, nextEnabled = true, showBack = true }) {
  return (
    <div className="flex justify-between mt-8 pt-6" style={{ borderTop: `1px solid ${T.divider}` }}>
      {showBack ? (
        <button onClick={onPrev} className="px-5 py-2 rounded-lg text-sm transition-all"
          style={{ background: "rgba(255,255,255,0.06)", color: T.textBody, border: `1px solid ${T.cardBorder}` }}>
          ← Back
        </button>
      ) : <span />}
      <button onClick={onNext} disabled={!nextEnabled}
        className="px-6 py-2 rounded-lg text-sm font-semibold transition-all"
        style={{
          background: nextEnabled ? `linear-gradient(135deg, ${T.accent}, ${T.accentDark})` : "rgba(255,255,255,0.05)",
          color: nextEnabled ? "#fff" : "rgba(255,255,255,0.2)",
          cursor: nextEnabled ? "pointer" : "not-allowed",
          boxShadow: nextEnabled ? `0 4px 16px ${T.accentGlow}` : "none",
        }}>
        {nextLabel}
      </button>
    </div>
  );
}

/* ═══════════════════════════════════════════════ */
/*                 MAIN COMPONENT                 */
/* ═══════════════════════════════════════════════ */
export default function SteelMillSurvey() {
  const [currentQ, setCurrentQ] = useState(-1);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [identity, setIdentity] = useState(() => {
    const today = new Date().toISOString().slice(0, 10);
    return { respondentName: "", title: "", company: "", email: "", phone: "", location: "", date: today };
  });
  const [signatureDataURL, setSignatureDataURL] = useState(null);
  const [errors, setErrors] = useState({});
  const [submittedAt, setSubmittedAt] = useState(null);
  const [copied, setCopied] = useState(false);

  const visibleQuestions = QUESTIONS.filter((q) => !q.condition || q.condition(answers));
  const totalSteps = visibleQuestions.length + 2;

  const setAnswer = useCallback((id, val) => setAnswers((p) => ({ ...p, [id]: val })), []);
  const toggleMulti = useCallback((id, opt) => {
    setAnswers((p) => {
      const cur = p[id] || [];
      return { ...p, [id]: cur.includes(opt) ? cur.filter((o) => o !== opt) : [...cur, opt] };
    });
  }, []);

  const handleIdentityChange = useCallback((field, value) => {
    setIdentity((p) => ({ ...p, [field]: value }));
    setErrors((p) => { const n = { ...p }; delete n[field]; return n; });
  }, []);

  const validateIdentity = () => {
    const errs = {};
    IDENTITY_FIELDS.filter((f) => !f.readOnly).forEach((f) => {
      const v = (identity[f.id] || "").trim();
      if (!v) errs[f.id] = `${f.label} is required`;
      else if (f.id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) errs[f.id] = "Please enter a valid email address";
    });
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const canProceed = () => {
    if (currentQ === -1 || currentQ === -2) return true;
    if (currentQ === -3) return !!signatureDataURL;
    if (currentQ < 0) return true;
    const q = visibleQuestions[currentQ];
    if (!q) return false;
    const a = answers[q.id];
    if (q.type === "multi") return a && a.length > 0;
    if (q.type === "rank" || q.type === "text") return true;
    return !!a;
  };

  const handleNext = () => {
    if (currentQ === -1) { setCurrentQ(-2); }
    else if (currentQ === -2) { if (validateIdentity()) setCurrentQ(0); }
    else if (currentQ >= 0 && currentQ < visibleQuestions.length - 1) { setCurrentQ(currentQ + 1); }
    else if (currentQ === visibleQuestions.length - 1) { setCurrentQ(-3); }
    else if (currentQ === -3) {
      if (!signatureDataURL) { setErrors({ signature: "Please provide your signature before submitting" }); return; }
      setSubmittedAt(new Date().toLocaleString());
      setSubmitted(true);
    }
  };

  const handlePrev = () => {
    if (currentQ === -2) setCurrentQ(-1);
    else if (currentQ === 0) setCurrentQ(-2);
    else if (currentQ > 0) setCurrentQ(currentQ - 1);
    else if (currentQ === -3) setCurrentQ(visibleQuestions.length - 1);
  };

  const getStep = () => {
    if (currentQ === -2) return 1;
    if (currentQ >= 0) return currentQ + 2;
    if (currentQ === -3) return totalSteps;
    return 0;
  };

  const buildPlainText = () => {
    let t = "=== UKCG Electrode Purchasing Assessment ===\n\n--- Respondent Information ---\n";
    IDENTITY_FIELDS.forEach((f) => { t += `${f.label}: ${identity[f.id] || "—"}\n`; });
    t += "\n--- Survey Responses ---\n";
    visibleQuestions.forEach((q) => {
      const a = answers[q.id]; let d = "";
      if (q.type === "multi") d = (a || []).join(", ");
      else if (q.type === "rank") d = (a || q.options).map((x, i) => `${i + 1}. ${x}`).join(" → ");
      else if (q.type === "text") d = a || "(no response)";
      else d = a || "—";
      t += `\nQ: ${q.text}\nA: ${d}\n`;
    });
    t += `\nSigned by: ${identity.respondentName}\nSubmitted: ${submittedAt}\n`;
    return t;
  };

  const handleCopy = async () => {
    try { await navigator.clipboard.writeText(buildPlainText()); }
    catch { const ta = document.createElement("textarea"); ta.value = buildPlainText(); document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta); }
    setCopied(true); setTimeout(() => setCopied(false), 2000);
  };

  const resetAll = () => {
    setAnswers({}); setCurrentQ(-1); setSubmitted(false);
    setIdentity({ respondentName: "", title: "", company: "", email: "", phone: "", location: "", date: new Date().toISOString().slice(0, 10) });
    setSignatureDataURL(null); setErrors({}); setSubmittedAt(null); setCopied(false);
  };

  /* ─── SUBMITTED VIEW ─── */
  if (submitted) {
    const rankAnswer = answers.ranking || QUESTIONS.find((q) => q.id === "ranking").options;
    const priceRank = rankAnswer.indexOf("Price") + 1;
    const topFactor = rankAnswer[0];

    return (
      <div className="min-h-screen flex flex-col items-center p-4 sm:p-6 survey-container" style={PAGE_BG}>
        <style>{`
          @media print {
            body { background: #fff !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
            .survey-container { background: #fff !important; }
            .survey-card { background: #fff !important; border: 1px solid #ccc !important; box-shadow: none !important; }
            .survey-card * { color: #111 !important; }
            .survey-card .section-bg { background: #f5f5f5 !important; border: 1px solid #ddd !important; }
            .no-print { display: none !important; }
          }
        `}</style>
        <div className="w-full max-w-2xl">
          <Header />
          <div className="p-6 sm:p-8 rounded-2xl survey-card" style={CARD_STYLE}>
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ background: "linear-gradient(135deg, #2ecc71, #27ae60)" }}>
                <span className="text-3xl">✓</span>
              </div>
              <h2 className="text-2xl font-bold mb-2" style={{ color: T.text }}>Thank You for Your Response</h2>
              <p className="text-sm" style={{ color: T.textBody }}>Your input helps ensure fair trade policy decisions are informed by real purchasing data.</p>
            </div>

            {/* Identity */}
            <div className="p-5 rounded-xl mb-6 section-bg" style={{ background: "rgba(0,0,0,0.2)", border: `1px solid ${T.divider}` }}>
              <h3 className="text-sm font-semibold mb-3" style={{ color: T.accent, letterSpacing: "0.05em", textTransform: "uppercase" }}>Respondent Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {IDENTITY_FIELDS.map((f) => (
                  <div key={f.id}>
                    <span className="text-xs" style={{ color: T.textDim }}>{f.label}: </span>
                    <span className="text-sm" style={{ color: "rgba(255,255,255,0.85)" }}>{identity[f.id] || "—"}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Answers */}
            <div className="p-5 rounded-xl mb-6 section-bg" style={{ background: "rgba(0,0,0,0.2)", border: `1px solid ${T.divider}` }}>
              <h3 className="text-sm font-semibold mb-4" style={{ color: T.accent, letterSpacing: "0.05em", textTransform: "uppercase" }}>Response Summary</h3>
              {visibleQuestions.map((q) => {
                const a = answers[q.id]; let display = "";
                if (q.type === "multi") display = (a || []).join(", ");
                else if (q.type === "rank") display = (a || q.options).map((x, i) => `${i + 1}. ${x}`).join(" → ");
                else if (q.type === "text") display = a || "(no response)";
                else display = a || "—";
                return (
                  <div key={q.id} className="mb-3 pb-3" style={{ borderBottom: `1px solid ${T.divider}` }}>
                    <p className="text-xs mb-1" style={{ color: T.textDim }}>{q.text}</p>
                    <p className="text-sm" style={{ color: "rgba(255,255,255,0.85)", whiteSpace: "pre-wrap" }}>{display}</p>
                  </div>
                );
              })}
            </div>

            {/* Key finding */}
            <div className="p-4 rounded-xl mb-6 section-bg" style={{ background: priceRank > 2 ? "rgba(46,204,113,0.1)" : "rgba(255,200,50,0.1)", border: `1px solid ${priceRank > 2 ? "rgba(46,204,113,0.2)" : "rgba(255,200,50,0.2)"}` }}>
              <p className="text-sm font-semibold mb-1" style={{ color: priceRank > 2 ? "#2ecc71" : "#f1c40f" }}>Key Finding for ITC Record</p>
              <p className="text-sm" style={{ color: T.textBody }}>
                This respondent ranked <strong style={{ color: T.text }}>"{topFactor}"</strong> as the #1 purchasing factor.
                Price was ranked <strong style={{ color: T.text }}>#{priceRank}</strong> out of {rankAnswer.length} factors.
              </p>
            </div>

            {/* Attestation + Signature */}
            <div className="p-5 rounded-xl mb-6 section-bg" style={{ background: "rgba(0,0,0,0.2)", border: `1px solid ${T.divider}` }}>
              <h3 className="text-sm font-semibold mb-3" style={{ color: T.accent, letterSpacing: "0.05em", textTransform: "uppercase" }}>Attestation & Signature</h3>
              <p className="text-xs mb-4 leading-relaxed" style={{ color: T.textDim }}>
                I attest that the information provided in this survey is accurate and reflects my professional knowledge
                of our facility's graphite electrode purchasing practices.
              </p>
              {signatureDataURL && (
                <div className="mb-2">
                  <img src={signatureDataURL} alt="Signature" style={{ maxHeight: 80, filter: "brightness(1.2)" }} />
                </div>
              )}
              <p className="text-sm" style={{ color: T.textBody }}>{identity.respondentName}, {identity.title}</p>
              <p className="text-xs" style={{ color: T.textDim }}>Submitted: {submittedAt}</p>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3 justify-center no-print">
              <button onClick={() => window.print()} className="px-5 py-2 rounded-lg text-sm font-medium transition-all"
                style={{ background: `linear-gradient(135deg, ${T.accent}, ${T.accentDark})`, color: "#fff" }}>
                Print / Save as PDF
              </button>
              <button onClick={handleCopy} className="px-5 py-2 rounded-lg text-sm font-medium transition-all"
                style={{ background: "rgba(255,255,255,0.08)", color: T.textBody, border: `1px solid ${T.inputBorder}` }}>
                {copied ? "Copied!" : "Copy Results"}
              </button>
              <button onClick={resetAll} className="px-5 py-2 rounded-lg text-sm font-medium transition-all"
                style={{ background: "rgba(255,255,255,0.08)", color: T.textBody, border: `1px solid ${T.cardBorder}` }}>
                Submit Another Response
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ─── INTRO SCREEN ─── */
  if (currentQ === -1) {
    return (
      <div className="min-h-screen flex flex-col items-center p-4 sm:p-6" style={PAGE_BG}>
        <div className="w-full max-w-2xl">
          <Header />
          <div className="text-center">
            <div className="p-8 sm:p-10 rounded-2xl" style={CARD_STYLE}>
              <div className="mb-2" style={{ color: T.accent, fontSize: "12px", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 600 }}>
                Confidential Industry Survey
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold mb-3" style={{ color: T.text, lineHeight: 1.2 }}>
                Graphite Electrode<br />Purchasing Factors Survey
              </h1>
              <div className="w-16 h-px mx-auto my-5" style={{ background: `linear-gradient(90deg, transparent, ${T.accent}, transparent)` }} />
              <p className="text-sm mb-6 max-w-md mx-auto" style={{ color: T.textBody, lineHeight: 1.7 }}>
                Your responses will help inform the U.S. International Trade Commission about the factors that drive electrode purchasing decisions in the American steel industry.
              </p>
              <div className="p-4 rounded-xl mb-8 text-left" style={{ background: "rgba(0,0,0,0.2)", border: `1px solid ${T.divider}` }}>
                <p className="text-xs mb-2" style={{ color: T.textDim }}>INVESTIGATION NOS.</p>
                <p className="text-sm" style={{ color: T.textBody }}>701-TA-787-788 and 731-TA-1775-1776 (Preliminary)</p>
                <p className="text-sm" style={{ color: T.textDim }}>Large Diameter Graphite Electrodes from China and India</p>
              </div>
              <button onClick={() => setCurrentQ(-2)}
                className="px-8 py-3 rounded-xl text-sm font-semibold transition-all"
                style={{ background: `linear-gradient(135deg, ${T.accent}, ${T.accentDark})`, color: "#fff", boxShadow: `0 4px 16px ${T.accentGlow}` }}>
                Begin Survey →
              </button>
              <p className="mt-5 text-xs" style={{ color: T.textDim }}>
                Estimated time: 3 minutes · {visibleQuestions.length} questions · All responses are confidential
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ─── IDENTITY FORM ─── */
  if (currentQ === -2) {
    return (
      <div className="min-h-screen flex flex-col items-center p-4 sm:p-6" style={PAGE_BG}>
        <div className="w-full max-w-2xl">
          <Header />
          <ProgressBar step={getStep()} total={totalSteps} />
          <div className="p-6 sm:p-8 rounded-2xl" style={CARD_STYLE}>
            <h2 className="text-lg font-semibold mb-1" style={{ color: T.text }}>Respondent Information</h2>
            <p className="text-sm mb-6" style={{ color: T.textBody }}>Please provide your details before proceeding.</p>
            <IdentityForm identity={identity} onChange={handleIdentityChange} errors={errors} />
            <NavButtons onPrev={handlePrev} onNext={handleNext} nextLabel="Continue →" />
          </div>
        </div>
      </div>
    );
  }

  /* ─── SIGNATURE PAD ─── */
  if (currentQ === -3) {
    return (
      <div className="min-h-screen flex flex-col items-center p-4 sm:p-6" style={PAGE_BG}>
        <div className="w-full max-w-2xl">
          <Header />
          <ProgressBar step={getStep()} total={totalSteps} />
          <div className="p-6 sm:p-8 rounded-2xl" style={CARD_STYLE}>
            <h2 className="text-lg font-semibold mb-1" style={{ color: T.text }}>Signature & Attestation</h2>
            <p className="text-sm mb-6" style={{ color: T.textBody }}>Please sign below to certify your responses.</p>
            <SignaturePad
              signatureDataURL={signatureDataURL}
              onSignatureChange={(url) => { setSignatureDataURL(url); setErrors((p) => { const n = { ...p }; delete n.signature; return n; }); }}
              error={errors.signature}
            />
            <NavButtons onPrev={handlePrev} onNext={handleNext} nextLabel="Submit Survey" nextEnabled={!!signatureDataURL} />
          </div>
        </div>
      </div>
    );
  }

  /* ─── QUESTION STEPPER ─── */
  const q = visibleQuestions[currentQ];

  return (
    <div className="min-h-screen flex flex-col items-center p-4 sm:p-6" style={PAGE_BG}>
      <div className="w-full max-w-2xl">
        <Header />
        <ProgressBar step={getStep()} total={totalSteps} />
        <div className="p-6 sm:p-8 rounded-2xl" style={CARD_STYLE}>
          <h2 className="text-lg font-semibold mb-6" style={{ color: T.text, lineHeight: 1.5 }}>{q.text}</h2>

          {q.type === "single" && (
            <div className="space-y-2">
              {q.options.map((opt) => {
                const sel = answers[q.id] === opt;
                return (
                  <button key={opt} onClick={() => setAnswer(q.id, opt)}
                    className="w-full text-left p-4 rounded-xl text-sm transition-all"
                    style={{ background: sel ? T.accentSubtle : "rgba(255,255,255,0.03)", border: sel ? `1px solid ${T.accentBorder}` : `1px solid ${T.cardBorder}`, color: sel ? T.text : T.textBody }}>
                    <span className="inline-block w-5 h-5 rounded-full mr-3 align-middle"
                      style={{ border: sel ? `5px solid ${T.accent}` : "2px solid rgba(255,255,255,0.2)", background: sel ? T.bg : "transparent" }} />
                    {opt}
                  </button>
                );
              })}
            </div>
          )}

          {q.type === "multi" && (
            <div className="space-y-2">
              {q.options.map((opt) => {
                const sel = (answers[q.id] || []).includes(opt);
                return (
                  <button key={opt} onClick={() => toggleMulti(q.id, opt)}
                    className="w-full text-left p-4 rounded-xl text-sm transition-all"
                    style={{ background: sel ? T.accentSubtle : "rgba(255,255,255,0.03)", border: sel ? `1px solid ${T.accentBorder}` : `1px solid ${T.cardBorder}`, color: sel ? T.text : T.textBody }}>
                    <span className="inline-block w-5 h-5 rounded mr-3 align-middle text-center leading-5 text-xs"
                      style={{ border: sel ? "none" : "2px solid rgba(255,255,255,0.2)", background: sel ? T.accent : "transparent", color: sel ? "#fff" : "transparent" }}>
                      {sel ? "✓" : ""}
                    </span>
                    {opt}
                  </button>
                );
              })}
              <p className="text-xs mt-2" style={{ color: T.textDim }}>Select all that apply</p>
            </div>
          )}

          {q.type === "rank" && <RankQuestion options={q.options} value={answers[q.id]} onChange={(v) => setAnswer(q.id, v)} />}

          {q.type === "text" && (
            <div>
              <textarea value={answers[q.id] || ""} onChange={(e) => setAnswer(q.id, e.target.value)}
                placeholder="Type your response here... (optional)" rows={5}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-y transition-all"
                style={{ background: T.inputBg, border: `1px solid ${T.inputBorder}`, color: T.text, minHeight: 120 }} />
              <p className="text-xs mt-2" style={{ color: T.textDim }}>This field is optional</p>
            </div>
          )}

          <NavButtons onPrev={handlePrev} onNext={handleNext}
            nextLabel={currentQ === visibleQuestions.length - 1 ? "Continue →" : "Continue →"}
            nextEnabled={canProceed()} />
        </div>
      </div>
    </div>
  );
}
