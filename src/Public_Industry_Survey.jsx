import { useState, useRef, useEffect } from "react";

const FACTORS = [
  { id: "tech", label: "Technical support & engineering services", icon: "🔧" },
  { id: "perf", label: "Product performance (consumption rate, stability)", icon: "⚡" },
  { id: "qual", label: "Quality & consistency", icon: "✓" },
  { id: "del", label: "Delivery reliability & lead times", icon: "📦" },
  { id: "price", label: "Price", icon: "💲" },
  { id: "emerg", label: "Emergency supply capability", icon: "🚨" },
  { id: "rel", label: "Supplier relationship & responsiveness", icon: "🤝" },
];

const ROLES = [
  "EAF Steelmaker",
  "Steel Mill — Purchasing / Procurement",
  "Foundry / Specialty Metals",
  "Electrode Distributor / Trader",
  "Industry Consultant",
  "Other",
];
const EXPERIENCE = ["Less than 5 years", "5–10 years", "10–20 years", "20+ years"];
const REGIONS = ["Northeast", "Southeast", "Midwest", "Southwest", "West Coast", "Outside U.S."];

function ProgressBar({ pct }) {
  return (
    <div style={{ width: "100%", height: 4, background: "#E2E8F0", borderRadius: 2, overflow: "hidden" }}>
      <div
        style={{
          width: `${pct}%`,
          height: "100%",
          background: "linear-gradient(90deg, #0D9488, #14B8A6)",
          borderRadius: 2,
          transition: "width 0.5s ease",
        }}
      />
    </div>
  );
}

function RankList({ items, setItems }) {
  const [dragging, setDragging] = useState(null);
  const [touchY, setTouchY] = useState(null);
  const listRef = useRef(null);

  const onDragStart = (e, idx) => {
    setDragging(idx);
    e.dataTransfer.effectAllowed = "move";
  };
  const onDragOver = (e, idx) => {
    e.preventDefault();
    if (dragging === null || dragging === idx) return;
    const next = [...items];
    const [moved] = next.splice(dragging, 1);
    next.splice(idx, 0, moved);
    setItems(next);
    setDragging(idx);
  };
  const onDragEnd = () => setDragging(null);

  const onTouchStart = (e, idx) => {
    setDragging(idx);
    setTouchY(e.touches[0].clientY);
  };
  const onTouchMove = (e) => {
    if (dragging === null || !listRef.current) return;
    e.preventDefault();
    const y = e.touches[0].clientY;
    const children = Array.from(listRef.current.children);
    for (let i = 0; i < children.length; i++) {
      const rect = children[i].getBoundingClientRect();
      if (y > rect.top && y < rect.bottom && i !== dragging) {
        const next = [...items];
        const [moved] = next.splice(dragging, 1);
        next.splice(i, 0, moved);
        setItems(next);
        setDragging(i);
        break;
      }
    }
    setTouchY(y);
  };
  const onTouchEnd = () => { setDragging(null); setTouchY(null); };

  return (
    <div ref={listRef} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd} style={{ touchAction: "none" }}>
      {items.map((item, idx) => (
        <div
          key={item.id}
          draggable
          onDragStart={(e) => onDragStart(e, idx)}
          onDragOver={(e) => onDragOver(e, idx)}
          onDragEnd={onDragEnd}
          onTouchStart={(e) => onTouchStart(e, idx)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "12px 16px",
            marginBottom: 6,
            background: dragging === idx ? "#F0FDFA" : "#FFFFFF",
            border: dragging === idx ? "2px solid #14B8A6" : "1px solid #E2E8F0",
            borderRadius: 10,
            cursor: "grab",
            userSelect: "none",
            transition: "all 0.15s ease",
            boxShadow: dragging === idx ? "0 4px 12px rgba(13,148,136,0.15)" : "0 1px 3px rgba(0,0,0,0.04)",
          }}
        >
          <span
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: idx === 0 ? "#0D9488" : idx < 3 ? "#99F6E4" : "#F1F5F9",
              color: idx === 0 ? "#FFF" : idx < 3 ? "#0D6E64" : "#64748B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: 13,
              flexShrink: 0,
            }}
          >
            {idx + 1}
          </span>
          <span style={{ fontSize: 15, color: "#1E293B", flex: 1 }}>{item.label}</span>
          <span style={{ fontSize: 16, opacity: 0.5, cursor: "grab" }}>☰</span>
        </div>
      ))}
    </div>
  );
}

function RadioGroup({ options, value, onChange, name }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {options.map((opt, i) => (
        <label
          key={i}
          onClick={() => onChange(opt)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 14px",
            borderRadius: 10,
            border: value === opt ? "2px solid #14B8A6" : "1px solid #E2E8F0",
            background: value === opt ? "#F0FDFA" : "#FFFFFF",
            cursor: "pointer",
            transition: "all 0.15s ease",
            fontSize: 14,
            color: "#334155",
          }}
        >
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: "50%",
              border: value === opt ? "5px solid #0D9488" : "2px solid #CBD5E1",
              background: "#FFF",
              flexShrink: 0,
              transition: "all 0.15s ease",
            }}
          />
          {opt}
        </label>
      ))}
    </div>
  );
}

function Dropdown({ options, value, onChange, placeholder }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        width: "100%",
        padding: "10px 14px",
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: "#FFF",
        fontSize: 14,
        color: value ? "#1E293B" : "#94A3B8",
        appearance: "none",
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M2 4l4 4 4-4' fill='none' stroke='%2394A3B8' stroke-width='2'/%3E%3C/svg%3E")`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right 14px center",
        cursor: "pointer",
      }}
    >
      <option value="" disabled>{placeholder}</option>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}

function QuestionCard({ number, total, question, children }) {
  return (
    <div
      style={{
        background: "#FFFFFF",
        borderRadius: 16,
        padding: "28px 24px",
        marginBottom: 16,
        boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
        border: "1px solid #F1F5F9",
      }}
    >
      <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 16 }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: "#0D9488", textTransform: "uppercase", letterSpacing: 1 }}>
          Q{number}/{total}
        </span>
      </div>
      <p style={{ fontSize: 16, fontWeight: 600, color: "#0F172A", marginBottom: 20, lineHeight: 1.5 }}>
        {question}
      </p>
      {children}
    </div>
  );
}

// Aggregate results charts
function BarChart({ data, title }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div style={{ marginBottom: 28 }}>
      <p style={{ fontSize: 14, fontWeight: 700, color: "#0F172A", marginBottom: 12 }}>{title}</p>
      {data.map((d, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <span style={{ fontSize: 12, color: "#64748B", width: 180, textAlign: "right", flexShrink: 0 }}>{d.label}</span>
          <div style={{ flex: 1, height: 22, background: "#F1F5F9", borderRadius: 6, overflow: "hidden" }}>
            <div
              style={{
                width: `${(d.value / max) * 100}%`,
                height: "100%",
                background: `linear-gradient(90deg, #0D9488, #14B8A6)`,
                borderRadius: 6,
                transition: "width 0.6s ease",
                minWidth: d.value > 0 ? 4 : 0,
              }}
            />
          </div>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#0D9488", width: 24 }}>{d.value}</span>
        </div>
      ))}
    </div>
  );
}

function PieChart({ data, title }) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const colors = ["#0D9488", "#14B8A6", "#5EEAD4", "#99F6E4", "#CCFBF1", "#A7F3D0"];
  let cum = 0;
  const slices = data.filter(d => d.value > 0).map((d, i) => {
    const start = cum;
    cum += (d.value / total) * 360;
    return { ...d, start, end: cum, color: colors[i % colors.length] };
  });

  const gradientStr = slices.length === 0
    ? "#F1F5F9"
    : slices.map((s) => `${s.color} ${s.start}deg ${s.end}deg`).join(", ");

  return (
    <div style={{ marginBottom: 28 }}>
      <p style={{ fontSize: 14, fontWeight: 700, color: "#0F172A", marginBottom: 12 }}>{title}</p>
      <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: "50%",
            background: `conic-gradient(${gradientStr})`,
            flexShrink: 0,
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {slices.map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 10, height: 10, borderRadius: 2, background: s.color, flexShrink: 0 }} />
              <span style={{ fontSize: 12, color: "#475569" }}>
                {s.label} ({Math.round((s.value / total) * 100)}%)
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PublicIndustrySurvey() {
  const [step, setStep] = useState(0); // 0=intro, 1=survey, 2=submitted, 3=results
  const [role, setRole] = useState("");
  const [experience, setExperience] = useState("");
  const [region, setRegion] = useState("");
  const [ranked, setRanked] = useState([...FACTORS]);
  const [pricePrimary, setPricePrimary] = useState("");
  const [switchDomestic, setSwitchDomestic] = useState("");
  const [supplyGap, setSupplyGap] = useState("");
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState([]);
  const [responses, setResponses] = useState([]);
  const [animIn, setAnimIn] = useState(false);

  useEffect(() => {
    setAnimIn(false);
    const t = setTimeout(() => setAnimIn(true), 50);
    return () => clearTimeout(t);
  }, [step]);

  const validate = () => {
    const e = [];
    if (!pricePrimary) e.push("Please answer the price factor question");
    if (!switchDomestic) e.push("Please answer the supply restriction question");
    if (!supplyGap) e.push("Please answer the supply gap question");
    setErrors(e);
    return e.length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const response = {
      role, experience, region, ranked: ranked.map((r) => r.id),
      pricePrimary, switchDomestic, supplyGap, comment,
      ts: new Date().toISOString(),
    };
    setResponses((prev) => [...prev, response]);
    setStep(2);
  };

  const allResponses = responses;

  const computeRankingScores = () => {
    const scores = {};
    FACTORS.forEach((f) => (scores[f.id] = 0));
    allResponses.forEach((r) => {
      r.ranked.forEach((id, idx) => {
        scores[id] += FACTORS.length - idx;
      });
    });
    return FACTORS.map((f) => ({ label: f.label.split("(")[0].trim(), value: scores[f.id] })).sort((a, b) => b.value - a.value);
  };

  const computePriceData = () => {
    const counts = {};
    allResponses.forEach((r) => {
      counts[r.pricePrimary] = (counts[r.pricePrimary] || 0) + 1;
    });
    return Object.entries(counts).map(([label, value]) => ({ label, value }));
  };

  const computeSwitchData = () => {
    const counts = {};
    allResponses.forEach((r) => {
      counts[r.switchDomestic] = (counts[r.switchDomestic] || 0) + 1;
    });
    return Object.entries(counts).map(([label, value]) => ({ label: label.length > 50 ? label.slice(0, 50) + "…" : label, value }));
  };

  const progress = (() => {
    if (step !== 1) return 0;
    let done = 0;
    let total = 3; // 3 required questions
    if (pricePrimary) done++;
    if (switchDomestic) done++;
    if (supplyGap) done++;
    return Math.round((done / total) * 100);
  })();

  // shared page wrapper
  const pageStyle = {
    minHeight: "100vh",
    background: "linear-gradient(180deg, #F0FDFA 0%, #F8FAFC 40%, #FFFFFF 100%)",
    fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif",
  };

  const containerStyle = {
    maxWidth: 640,
    margin: "0 auto",
    padding: "24px 20px 60px",
    opacity: animIn ? 1 : 0,
    transform: animIn ? "translateY(0)" : "translateY(12px)",
    transition: "all 0.4s ease",
  };

  // =================== INTRO ===================
  if (step === 0) {
    return (
      <div style={pageStyle}>
        <div style={containerStyle}>
          <div style={{ textAlign: "center", paddingTop: 60, paddingBottom: 40 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#CCFBF1",
                color: "#0D6E64",
                fontSize: 12,
                fontWeight: 700,
                padding: "6px 14px",
                borderRadius: 20,
                textTransform: "uppercase",
                letterSpacing: 1,
                marginBottom: 24,
              }}
            >
              ⚡ Anonymous · 90 seconds
            </div>
            <h1
              style={{
                fontSize: 32,
                fontWeight: 800,
                color: "#0F172A",
                lineHeight: 1.2,
                marginBottom: 12,
                letterSpacing: -0.5,
              }}
            >
              U.S. Steel Industry
              <br />
              <span style={{ color: "#0D9488" }}>Electrode Purchasing Survey</span>
            </h1>
            <p style={{ fontSize: 16, color: "#64748B", lineHeight: 1.6, maxWidth: 480, margin: "0 auto 12px" }}>
              Anonymous industry research on what drives graphite electrode purchasing decisions at U.S. steel mills.
            </p>
            <p style={{ fontSize: 13, color: "#94A3B8", lineHeight: 1.5, maxWidth: 440, margin: "0 auto 32px" }}>
              Responses are anonymous and will be used in aggregate to inform industry research on electrode supply chain dynamics. No individual responses will be attributed.
            </p>
            <button
              onClick={() => setStep(1)}
              style={{
                background: "linear-gradient(135deg, #0D9488, #14B8A6)",
                color: "#FFF",
                border: "none",
                padding: "14px 48px",
                borderRadius: 12,
                fontSize: 16,
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 4px 16px rgba(13,148,136,0.3)",
                transition: "transform 0.15s ease, box-shadow 0.15s ease",
              }}
              onMouseOver={(e) => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 6px 20px rgba(13,148,136,0.4)"; }}
              onMouseOut={(e) => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 4px 16px rgba(13,148,136,0.3)"; }}
            >
              Start Survey →
            </button>
          </div>

          {allResponses.length > 0 && (
            <div style={{ textAlign: "center", marginTop: 16 }}>
              <button
                onClick={() => setStep(3)}
                style={{
                  background: "none",
                  border: "1px solid #E2E8F0",
                  padding: "10px 24px",
                  borderRadius: 10,
                  fontSize: 13,
                  color: "#64748B",
                  cursor: "pointer",
                }}
              >
                View Results ({allResponses.length} response{allResponses.length !== 1 ? "s" : ""})
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // =================== SURVEY ===================
  if (step === 1) {
    return (
      <div style={pageStyle}>
        <div style={{ position: "sticky", top: 0, zIndex: 10, background: "rgba(240,253,250,0.9)", backdropFilter: "blur(8px)", padding: "12px 20px 8px" }}>
          <div style={{ maxWidth: 640, margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: "#0D9488" }}>Electrode Purchasing Survey</span>
              <span style={{ fontSize: 12, color: "#94A3B8" }}>{progress}% complete</span>
            </div>
            <ProgressBar pct={progress} />
          </div>
        </div>

        <div style={containerStyle}>
          {/* Optional demographics */}
          <div
            style={{
              background: "#FFFFFF",
              borderRadius: 16,
              padding: "24px",
              marginBottom: 16,
              boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
              border: "1px solid #F1F5F9",
            }}
          >
            <p style={{ fontSize: 13, fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", letterSpacing: 1, marginBottom: 16 }}>
              Optional — helps us analyze patterns
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Dropdown options={ROLES} value={role} onChange={setRole} placeholder="Your role in the industry" />
              <Dropdown options={EXPERIENCE} value={experience} onChange={setExperience} placeholder="Years of experience" />
              <Dropdown options={REGIONS} value={region} onChange={setRegion} placeholder="U.S. region" />
            </div>
          </div>

          {/* Q1: Rank */}
          <QuestionCard number={1} total={5} question="Rank these factors in order of importance when your company selects a graphite electrode supplier. Drag to reorder — #1 = most important.">
            <RankList items={ranked} setItems={setRanked} />
          </QuestionCard>

          {/* Q2: Price primary */}
          <QuestionCard number={2} total={5} question="Is price the primary factor in your company's electrode purchasing decisions?">
            <RadioGroup
              name="price"
              options={[
                "No — other factors are more important than price",
                "Price is one of several equally weighted factors",
                "Yes — price is the primary deciding factor",
              ]}
              value={pricePrimary}
              onChange={setPricePrimary}
            />
          </QuestionCard>

          {/* Q3: Switch domestic */}
          <QuestionCard number={3} total={5} question="If duties were imposed on imported electrodes and your current import supplier could no longer compete, what would be the impact on your operations?">
            <RadioGroup
              name="switch"
              options={[
                "Significant disruption — we depend on imports for sizes or specs domestic producers don't reliably offer",
                "Moderate disruption — we would need time to qualify and transition to alternative suppliers",
                "Minimal disruption — we could switch to domestic suppliers without significant issues",
                "No impact — we already source entirely from domestic producers",
              ]}
              value={switchDomestic}
              onChange={setSwitchDomestic}
            />
          </QuestionCard>

          {/* Q4: Supply gap */}
          <QuestionCard number={4} total={5} question="Are there electrode sizes, specifications, or technical services that your current import supplier provides which domestic producers do not adequately offer?">
            <RadioGroup
              name="gap"
              options={[
                "Yes — there are specific products or services we cannot get domestically",
                "Partially — domestic producers offer some but not all of what we need",
                "No — domestic producers can supply everything we need",
                "Unsure / not applicable",
              ]}
              value={supplyGap}
              onChange={setSupplyGap}
            />
          </QuestionCard>

          {/* Q5: Open comment */}
          <QuestionCard number={5} total={5} question="Any additional thoughts on what drives electrode purchasing decisions in your experience? (Optional)">
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share any insights about quality, service, supply reliability, or other factors that influence your purchasing..."
              rows={4}
              style={{
                width: "100%",
                padding: "12px 14px",
                borderRadius: 10,
                border: "1px solid #E2E8F0",
                background: "#FFF",
                fontSize: 14,
                color: "#334155",
                resize: "vertical",
                fontFamily: "inherit",
                boxSizing: "border-box",
              }}
            />
          </QuestionCard>

          {/* Errors */}
          {errors.length > 0 && (
            <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 12, padding: 16, marginBottom: 16 }}>
              {errors.map((e, i) => (
                <p key={i} style={{ fontSize: 13, color: "#DC2626", margin: "4px 0" }}>• {e}</p>
              ))}
            </div>
          )}

          {/* Submit */}
          <button
            onClick={handleSubmit}
            style={{
              width: "100%",
              background: "linear-gradient(135deg, #0D9488, #14B8A6)",
              color: "#FFF",
              border: "none",
              padding: "16px",
              borderRadius: 12,
              fontSize: 16,
              fontWeight: 700,
              cursor: "pointer",
              boxShadow: "0 4px 16px rgba(13,148,136,0.3)",
              transition: "transform 0.15s ease",
            }}
            onMouseOver={(e) => (e.target.style.transform = "translateY(-1px)")}
            onMouseOut={(e) => (e.target.style.transform = "translateY(0)")}
          >
            Submit Response
          </button>
          <p style={{ fontSize: 12, color: "#94A3B8", textAlign: "center", marginTop: 12 }}>
            Your response is anonymous. No personal data is collected.
          </p>
        </div>
      </div>
    );
  }

  // =================== THANK YOU ===================
  if (step === 2) {
    return (
      <div style={pageStyle}>
        <div style={containerStyle}>
          <div style={{ textAlign: "center", paddingTop: 80 }}>
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #0D9488, #14B8A6)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 24,
                fontSize: 32,
              }}
            >
              ✓
            </div>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: "#0F172A", marginBottom: 12 }}>Thank You</h2>
            <p style={{ fontSize: 16, color: "#64748B", lineHeight: 1.6, maxWidth: 420, margin: "0 auto 32px" }}>
              Your response has been recorded. This data helps build a clearer picture of electrode purchasing priorities across the U.S. steel industry.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <button
                onClick={() => setStep(3)}
                style={{
                  background: "linear-gradient(135deg, #0D9488, #14B8A6)",
                  color: "#FFF",
                  border: "none",
                  padding: "12px 32px",
                  borderRadius: 10,
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                View Results
              </button>
              <button
                onClick={() => {
                  if (navigator.clipboard) {
                    navigator.clipboard.writeText(window.location.href);
                  }
                }}
                style={{
                  background: "#FFF",
                  color: "#0D9488",
                  border: "2px solid #0D9488",
                  padding: "12px 32px",
                  borderRadius: 10,
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Share Survey Link
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =================== RESULTS DASHBOARD ===================
  if (step === 3) {
    const n = allResponses.length;
    const rankScores = computeRankingScores();
    const priceData = computePriceData();
    const switchData = computeSwitchData();

    // Where did "Price" land on average?
    let avgPriceRank = 0;
    if (n > 0) {
      allResponses.forEach((r) => {
        const idx = r.ranked.indexOf("price");
        avgPriceRank += idx + 1;
      });
      avgPriceRank = (avgPriceRank / n).toFixed(1);
    }

    // % who said price is NOT primary
    const notPricePrimary = n > 0
      ? Math.round((allResponses.filter((r) => r.pricePrimary.startsWith("No")).length / n) * 100)
      : 0;

    // % who said significant or moderate disruption
    const disruptionPct = n > 0
      ? Math.round(
          (allResponses.filter((r) => r.switchDomestic.startsWith("Significant") || r.switchDomestic.startsWith("Moderate")).length / n) * 100
        )
      : 0;

    return (
      <div style={pageStyle}>
        <div style={containerStyle}>
          <div style={{ textAlign: "center", marginBottom: 32, paddingTop: 20 }}>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: "#0F172A", marginBottom: 8 }}>Survey Results</h2>
            <p style={{ fontSize: 14, color: "#64748B" }}>
              {n} response{n !== 1 ? "s" : ""} collected
            </p>
          </div>

          {n === 0 ? (
            <div style={{ textAlign: "center", padding: 40, color: "#94A3B8" }}>
              <p>No responses yet. Be the first!</p>
              <button onClick={() => setStep(0)} style={{ marginTop: 16, background: "#0D9488", color: "#FFF", border: "none", padding: "10px 24px", borderRadius: 8, cursor: "pointer" }}>
                Take Survey
              </button>
            </div>
          ) : (
            <>
              {/* Key stats */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 28 }}>
                {[
                  { label: "Avg. Price Ranking", value: `#${avgPriceRank}`, sub: "out of 7 factors" },
                  { label: "Say Price Is NOT Primary", value: `${notPricePrimary}%`, sub: "of respondents" },
                  { label: "Would Face Disruption", value: `${disruptionPct}%`, sub: "if imports restricted" },
                ].map((s, i) => (
                  <div
                    key={i}
                    style={{
                      background: "#FFF",
                      borderRadius: 14,
                      padding: "20px 16px",
                      textAlign: "center",
                      border: "1px solid #F1F5F9",
                      boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                    }}
                  >
                    <p style={{ fontSize: 28, fontWeight: 800, color: "#0D9488", marginBottom: 4 }}>{s.value}</p>
                    <p style={{ fontSize: 12, fontWeight: 600, color: "#334155", marginBottom: 2 }}>{s.label}</p>
                    <p style={{ fontSize: 11, color: "#94A3B8" }}>{s.sub}</p>
                  </div>
                ))}
              </div>

              {/* Charts */}
              <div style={{ background: "#FFF", borderRadius: 16, padding: 24, border: "1px solid #F1F5F9", marginBottom: 16 }}>
                <BarChart data={rankScores} title="Factor Importance (weighted ranking score)" />
                <PieChart data={priceData} title="Is Price the Primary Factor?" />
                <BarChart data={switchData} title="Impact if Import Supply Restricted" />
              </div>

              {/* Comments */}
              {allResponses.filter((r) => r.comment).length > 0 && (
                <div style={{ background: "#FFF", borderRadius: 16, padding: 24, border: "1px solid #F1F5F9", marginBottom: 16 }}>
                  <p style={{ fontSize: 14, fontWeight: 700, color: "#0F172A", marginBottom: 12 }}>Open Comments</p>
                  {allResponses
                    .filter((r) => r.comment)
                    .map((r, i) => (
                      <div
                        key={i}
                        style={{
                          padding: "12px 16px",
                          background: "#F8FAFC",
                          borderRadius: 10,
                          marginBottom: 8,
                          fontSize: 13,
                          color: "#475569",
                          lineHeight: 1.5,
                          borderLeft: "3px solid #14B8A6",
                        }}
                      >
                        "{r.comment}"
                        <span style={{ display: "block", fontSize: 11, color: "#94A3B8", marginTop: 4 }}>
                          {r.role || "Anonymous"} · {r.region || "Unknown region"}
                        </span>
                      </div>
                    ))}
                </div>
              )}
            </>
          )}

          <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 20 }}>
            <button
              onClick={() => setStep(0)}
              style={{
                background: "linear-gradient(135deg, #0D9488, #14B8A6)",
                color: "#FFF",
                border: "none",
                padding: "12px 28px",
                borderRadius: 10,
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              ← Back to Survey
            </button>
            <button
              onClick={() => window.print()}
              style={{
                background: "#FFF",
                color: "#0D9488",
                border: "2px solid #0D9488",
                padding: "12px 28px",
                borderRadius: 10,
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Print Results
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
