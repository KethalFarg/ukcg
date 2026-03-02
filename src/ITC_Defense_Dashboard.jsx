import { useState } from "react";

const TABS = ["Overview", "Import Data", "Self-Inflicted", "Arguments", "Timeline", "Contacts"];

const importData = {
  china: [
    { year: "2022", vol: 3957, val: 10159672, auv: 2568 },
    { year: "2023", vol: 4950, val: 15609296, auv: 3153 },
    { year: "2024", vol: 5947, val: 13193207, auv: 2218 },
    { year: "J-N 2024", vol: 4629, val: 10324336, auv: 2230 },
    { year: "J-N 2025", vol: 3564, val: 6713148, auv: 1884 },
  ],
  india: [
    { year: "2022", vol: 3543, val: 7545613, auv: 2130 },
    { year: "2023", vol: 2082, val: 4434426, auv: 2130 },
    { year: "2024", vol: 2294, val: 4956972, auv: 2161 },
    { year: "J-N 2024", vol: 2162, val: 4604884, auv: 2130 },
    { year: "J-N 2025", vol: 792, val: 2246566, auv: 2838 },
  ],
};

const selfInflicted = [
  { cause: "Monterrey Shutdown", impact: "$171M goodwill impairment; 30% capacity lost; CEO called it 'key driver'", date: "Sep 2022", imports: "ZERO connection" },
  { cause: "St. Marys Closure", impact: "Only U.S. plant closed; 12% capacity cut; ZERO U.S. manufacturing", date: "Feb 2024", imports: "ZERO connection" },
  { cause: "Brookfield LBO Debt", impact: "$1.125B gross debt; $104M/yr interest = 21% of revenue", date: "2015-present", imports: "ZERO connection" },
  { cause: "LTA Expiration", impact: "Price collapse from $10,700 to $4,000/MT as contracts expired", date: "2022-2024", imports: "ZERO connection" },
  { cause: "NYSE Delisting Warnings", impact: "Stock below $1.00; two warnings; considering reverse split", date: "2024-2025", imports: "ZERO connection" },
  { cause: "Securities Fraud Class Action", impact: "Porter v. GrafTech: 30 years of environmental violations alleged", date: "Jan 2024", imports: "ZERO connection" },
];

const arguments_ = [
  { their: "Imports have surged", ours: "Down 35.9% YoY (6,791→4,356 MT). Their own data.", strength: 95 },
  { their: "Imports depressed prices", ours: "GrafTech CEO: 'global overcapacity, aggressive competitor behavior.' Industry-wide, not import-specific.", strength: 90 },
  { their: "Lost market share to imports", ours: "GrafTech U.S. volume UP 48% YoY; Q4 UP 83%. No displacement.", strength: 92 },
  { their: "Financial injury from imports", ours: "$601M losses from Monterrey/debt/LTAs. Total import value only ~$9M.", strength: 95 },
  { their: "Threat from Chinese capacity", ours: "U.S. EAF expansion adds 16-25K MT demand. Market growing 4-6x current imports.", strength: 85 },
  { their: "Price underselling", ours: "India AUV UP 33%. Mixed HTS category. CEO: 'quality carries the day, service carries the day.'", strength: 88 },
  { their: "Industry consensus", ours: "GrafTech has ZERO U.S. manufacturing. Imports from own plants in France/Spain/Mexico.", strength: 90 },
  { their: "CVD subsidies enable dumping", ours: "Chinese exports to U.S. declining. $9M in imports can't injure $1.5B+ industry.", strength: 82 },
];

const timeline = [
  { date: "Feb 24, 2026", event: "Petition Filed", status: "done", urgent: false },
  { date: "Feb 27, 2026", event: "Federal Register Notice Published", status: "done", urgent: false },
  { date: "Mar 6, 2026", event: "Entry of Appearance Deadline", status: "upcoming", urgent: true },
  { date: "Mar 10, 2026", event: "ITC Questionnaires Due", status: "upcoming", urgent: true },
  { date: "Mar 13-15, 2026", event: "Request to Appear at Conference", status: "upcoming", urgent: false },
  { date: "Mar 16, 2026", event: "Written Testimony Due (4 PM)", status: "upcoming", urgent: true },
  { date: "Mar 16, 2026", event: "DOC Initiation Expected", status: "upcoming", urgent: false },
  { date: "Mar 17, 2026", event: "ITC Staff Conference (9:30 AM)", status: "upcoming", urgent: true },
  { date: "Mar 20, 2026", event: "Post-Conference Briefs Due (5:15 PM)", status: "upcoming", urgent: true },
  { date: "Apr 10, 2026", event: "ITC Preliminary Determination", status: "future", urgent: true },
  { date: "~May 20, 2026", event: "DOC Preliminary CVD (cash deposits begin)", status: "future", urgent: false },
  { date: "~Aug 3, 2026", event: "DOC Preliminary AD (cash deposits begin)", status: "future", urgent: false },
  { date: "~Sep 17, 2026", event: "ITC Final CVD Determination", status: "future", urgent: false },
  { date: "~Dec 1, 2026", event: "ITC Final AD Determination", status: "future", urgent: false },
];

const contacts = [
  { category: "Petitioners", entries: [
    { name: "Resonac Graphite America Inc.", detail: "478 Ridge Rd, Ridgeville SC 29472 | Jim Gehrman | 843-875-3200" },
    { name: "Tokai Carbon GE LLC", detail: "6210 Ardrey Kell Road, Charlotte NC 20277 | Jay McCloy | 980-260-1131" },
  ]},
  { category: "Petitioners' Counsel", entries: [
    { name: "Kelley Drye & Warren LLP", detail: "670 Marine Ave SW Ste 600, Washington DC 20024 | 202-342-8400" },
    { name: "Key Attorneys", detail: "David Hartquist, John Herrmann, Paul Rosenthal, Kathleen Cannon" },
  ]},
  { category: "Recommended Defense Counsel", entries: [
    { name: "Curtis Mallet-Prevost", detail: "Best ITC respondent-side win rate. SDGE circumvention experience." },
    { name: "Trade Pacific PLLC", detail: "Strong AD/CVD respondent practice." },
    { name: "Grunfeld Desiderio Lebowitz", detail: "Experienced customs & trade remedies firm." },
  ]},
  { category: "ITC Investigation Contacts", entries: [
    { name: "Investigation Office", detail: "500 E Street SW, Washington DC 20436 | 202-205-2000" },
    { name: "Federal Register Notice", detail: "Inv. 701-TA-787-788 & 731-TA-1775-1776 (Preliminary)" },
  ]},
];

function fmt(n) { return n.toLocaleString(); }
function fmtUSD(n) { return "$" + n.toLocaleString(); }

export default function ITCDashboard() {
  const [tab, setTab] = useState("Overview");

  const chinaYoY = ((3564 - 4629) / 4629 * 100).toFixed(1);
  const indiaYoY = ((792 - 2162) / 2162 * 100).toFixed(1);
  const combinedYoY = ((4356 - 6791) / 6791 * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="bg-blue-900 text-white p-4">
        <h1 className="text-xl font-bold">ITC Defense Command Center</h1>
        <p className="text-blue-200 text-sm">Inv. 701-TA-787-788 / 731-TA-1775-1776 | Large Diameter Graphite Electrodes</p>
      </div>

      <div className="flex border-b bg-white overflow-x-auto">
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${tab === t ? "border-blue-600 text-blue-600 bg-blue-50" : "border-transparent text-gray-500 hover:text-gray-700"}`}>
            {t}
          </button>
        ))}
      </div>

      <div className="p-4 max-w-5xl mx-auto">
        {tab === "Overview" && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <StatCard label="Subject Imports (2025)" value="4,356 MT" sub="Jan-Nov | 4% market share" color="green" />
              <StatCard label="YoY Import Change" value={combinedYoY + "%"} sub="Declining sharply" color="green" />
              <StatCard label="GrafTech Losses" value="$601M" sub="2023-2025 cumulative" color="red" />
              <StatCard label="LBO Interest/yr" value="$104M" sub="21% of revenue" color="red" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <StatCard label="U.S. Manufacturing" value="ZERO" sub="St. Marys idled Feb 2024" color="red" />
              <StatCard label="EAF New Demand" value="16-25K MT" sub="4-6x current imports" color="blue" />
              <StatCard label="GrafTech U.S. Vol" value="+48% YoY" sub="Q4 2025: +83% YoY" color="blue" />
              <StatCard label="ITC Vote" value="Apr 10" sub="45 days from petition" color="amber" />
            </div>
            <div className="bg-white rounded-lg border p-4">
              <h3 className="font-bold text-blue-900 mb-2">5 Defense Pillars</h3>
              <div className="space-y-2 text-sm">
                <PillarRow n="1" title="Alternative Causation" desc="$601M in losses from Monterrey, St. Marys, LBO debt, LTA expiration — none connected to imports" />
                <PillarRow n="2" title="Non-Price Factors" desc="CEO: 'Quality carries the day, service carries the day' — 18 days before petition" />
                <PillarRow n="3" title="Declining Imports" desc="Down 35.9% YoY. India down 63.4%. No surge." />
                <PillarRow n="4" title="Growing U.S. Demand" desc="$20B+ in new EAF mills = 16-25K MT new electrode demand" />
                <PillarRow n="5" title="No U.S. Production" desc="GrafTech imports from France, Spain, Mexico. ZERO domestic electrode manufacturing." />
              </div>
            </div>
            <div className="bg-amber-50 border border-amber-300 rounded-lg p-4">
              <h3 className="font-bold text-amber-800 mb-1">⚠️ Next Critical Deadline</h3>
              <p className="text-amber-900 font-semibold">March 6, 2026 — Entry of Appearance</p>
              <p className="text-amber-700 text-sm">Must file with ITC Secretary. Cannot participate without this.</p>
            </div>
          </div>
        )}

        {tab === "Import Data" && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-blue-900">Import Data (Petitioners' Own Filing)</h2>
            <div className="grid grid-cols-3 gap-3">
              <StatCard label="China YoY" value={chinaYoY + "%"} sub="4,629→3,564 MT" color="green" />
              <StatCard label="India YoY" value={indiaYoY + "%"} sub="2,162→792 MT" color="green" />
              <StatCard label="Combined YoY" value={combinedYoY + "%"} sub="6,791→4,356 MT" color="green" />
            </div>
            <div className="bg-white rounded-lg border overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-blue-900 text-white">
                  <tr><th className="p-2 text-left">Country</th><th className="p-2">2022</th><th className="p-2">2023</th><th className="p-2">2024</th><th className="p-2">J-N 2024</th><th className="p-2 bg-green-800">J-N 2025</th></tr>
                </thead>
                <tbody>
                  <tr className="bg-blue-50"><td className="p-2 font-bold" colSpan={6}>CHINA — Volume (MT)</td></tr>
                  <tr>{["", ...importData.china.map(d => d.vol)].map((v, i) => <td key={i} className={`p-2 text-center ${i === 5 ? "bg-green-50 font-bold text-green-700" : ""}`}>{i === 0 ? "Volume" : fmt(v)}</td>)}</tr>
                  <tr>{["", ...importData.china.map(d => d.auv)].map((v, i) => <td key={i} className="p-2 text-center">{i === 0 ? "AUV ($/MT)" : fmtUSD(v)}</td>)}</tr>
                  <tr className="bg-orange-50"><td className="p-2 font-bold" colSpan={6}>INDIA — Volume (MT)</td></tr>
                  <tr>{["", ...importData.india.map(d => d.vol)].map((v, i) => <td key={i} className={`p-2 text-center ${i === 5 ? "bg-green-50 font-bold text-green-700" : ""}`}>{i === 0 ? "Volume" : fmt(v)}</td>)}</tr>
                  <tr>{["", ...importData.india.map(d => d.auv)].map((v, i) => <td key={i} className={`p-2 text-center ${i === 5 ? "bg-green-50 font-bold text-green-700" : ""}`}>{i === 0 ? "AUV ($/MT)" : fmtUSD(v)}</td>)}</tr>
                  <tr className="bg-purple-50"><td className="p-2 font-bold" colSpan={6}>COMBINED</td></tr>
                  <tr className="font-bold">{["", 7500, 7032, 8241, 6791, 4356].map((v, i) => <td key={i} className={`p-2 text-center ${i === 5 ? "bg-green-100 text-green-800" : ""}`}>{i === 0 ? "Volume" : fmt(v)}</td>)}</tr>
                </tbody>
              </table>
            </div>
            <div className="bg-green-50 border border-green-300 rounded-lg p-4">
              <h3 className="font-bold text-green-800">🔑 Key Takeaways</h3>
              <ul className="text-sm text-green-900 mt-1 space-y-1">
                <li>• Combined imports DOWN 35.9% on comparable period basis</li>
                <li>• India AUV UP 33.2% ($2,130→$2,838) — moving UPMARKET, not undercutting</li>
                <li>• India volume at 792 MT annualized = ~865 MT = 0.7-0.8% market share — POTENTIAL NEGLIGIBILITY</li>
                <li>• Total CIF value Jan-Nov 2025: only $8.96M — a fraction of GrafTech's $601M losses</li>
              </ul>
            </div>
          </div>
        )}

        {tab === "Self-Inflicted" && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-blue-900">GrafTech Self-Inflicted Injury Causes</h2>
            <div className="bg-red-50 border border-red-300 rounded-lg p-3">
              <p className="text-red-900 font-bold text-center">GrafTech cumulative losses 2023-2025: $601 MILLION</p>
              <p className="text-red-700 text-center text-sm">Total subject import value (Jan-Nov 2025): $8.96 million</p>
            </div>
            {selfInflicted.map((s, i) => (
              <div key={i} className="bg-white rounded-lg border p-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-blue-900">{s.cause}</h3>
                    <p className="text-sm text-gray-700 mt-1">{s.impact}</p>
                    <p className="text-xs text-gray-500 mt-1">{s.date}</p>
                  </div>
                  <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded whitespace-nowrap">{s.imports}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "Arguments" && (
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-blue-900">Rebuttal Matrix: Their Arguments vs. Our Response</h2>
            <p className="text-sm text-gray-600">Kelley Drye & Warren LLP (Petitioners' Counsel) anticipated arguments and point-by-point rebuttals</p>
            {arguments_.map((a, i) => (
              <div key={i} className="bg-white rounded-lg border overflow-hidden">
                <div className="bg-red-50 p-3 border-b">
                  <p className="text-sm font-bold text-red-800">🔴 THEIR CLAIM: "{a.their}"</p>
                </div>
                <div className="bg-green-50 p-3">
                  <p className="text-sm font-bold text-green-800">🟢 OUR REBUTTAL: {a.ours}</p>
                </div>
                <div className="px-3 py-2 bg-gray-50">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">Rebuttal strength:</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: `${a.strength}%` }} />
                    </div>
                    <span className="text-xs font-bold text-green-700">{a.strength}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "Timeline" && (
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-blue-900">Investigation Timeline</h2>
            {timeline.map((t, i) => (
              <div key={i} className={`flex items-center gap-3 p-3 rounded-lg border ${
                t.status === "done" ? "bg-gray-50 border-gray-200" :
                t.urgent ? "bg-red-50 border-red-300" :
                t.status === "upcoming" ? "bg-amber-50 border-amber-200" :
                "bg-blue-50 border-blue-200"
              }`}>
                <div className={`w-3 h-3 rounded-full flex-shrink-0 ${
                  t.status === "done" ? "bg-gray-400" :
                  t.urgent ? "bg-red-500 animate-pulse" :
                  t.status === "upcoming" ? "bg-amber-500" :
                  "bg-blue-400"
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold">{t.event}</p>
                  <p className="text-xs text-gray-600">{t.date}</p>
                </div>
                {t.urgent && t.status !== "done" && <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded font-bold">CRITICAL</span>}
                {t.status === "done" && <span className="text-xs bg-gray-400 text-white px-2 py-0.5 rounded">DONE</span>}
              </div>
            ))}
          </div>
        )}

        {tab === "Contacts" && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-blue-900">Key Contacts & Resources</h2>
            {contacts.map((cat, i) => (
              <div key={i} className="bg-white rounded-lg border">
                <div className="bg-blue-900 text-white px-3 py-2 rounded-t-lg">
                  <h3 className="font-bold text-sm">{cat.category}</h3>
                </div>
                {cat.entries.map((e, j) => (
                  <div key={j} className="p-3 border-b last:border-b-0">
                    <p className="font-bold text-sm">{e.name}</p>
                    <p className="text-xs text-gray-600 mt-1">{e.detail}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value, sub, color }) {
  const colors = {
    green: "bg-green-50 border-green-200 text-green-800",
    red: "bg-red-50 border-red-200 text-red-800",
    blue: "bg-blue-50 border-blue-200 text-blue-800",
    amber: "bg-amber-50 border-amber-200 text-amber-800",
  };
  return (
    <div className={`rounded-lg border p-3 ${colors[color]}`}>
      <p className="text-xs opacity-75">{label}</p>
      <p className="text-xl font-bold">{value}</p>
      <p className="text-xs opacity-75">{sub}</p>
    </div>
  );
}

function PillarRow({ n, title, desc }) {
  return (
    <div className="flex gap-2">
      <span className="bg-blue-900 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">{n}</span>
      <div><span className="font-bold">{title}:</span> <span className="text-gray-600">{desc}</span></div>
    </div>
  );
}
