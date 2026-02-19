import NavBar from "@/components/NavBar";
import RiskHeatmap from "@/components/RiskHeatmap";
import { SEED_REPORTS, RISK_ZONES } from "@/data/seedData";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Eye, Brain, BarChart2, Lock } from "lucide-react";

const PATTERNS = [
  { pattern: "SIM Swap + UPI drain", confidence: 94, count: 23, trend: "↑ +12%" },
  { pattern: "Fake KYC phishing domain", confidence: 89, count: 47, trend: "↑ +31%" },
  { pattern: "Digital arrest extortion", confidence: 97, count: 18, trend: "↑ +45%" },
  { pattern: "Investment app Ponzi", confidence: 91, count: 34, trend: "→ stable" },
  { pattern: "ATM skimmer cluster", confidence: 78, count: 12, trend: "↓ -5%" },
];

export default function SupportDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== "support") navigate("/support/login");
  }, [user, navigate]);

  const avgScore = Math.round(RISK_ZONES.reduce((s, z) => s + z.score, 0) / RISK_ZONES.length);

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6 animate-fade-in-up">
          <div className="flex items-center gap-2 mb-1">
            <span className="badge-medium">READ-ONLY · ANALYST ACCESS</span>
            <Lock className="h-3.5 w-3.5 text-muted-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">AI Pattern Intelligence Dashboard</h1>
          <p className="text-sm text-muted-foreground">{user?.name} · No PII exposed</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6 stagger-children">
          {[
            { icon: BarChart2, label: "Patterns Detected", value: PATTERNS.length, color: "text-primary" },
            { icon: Brain, label: "Avg AI Accuracy", value: "91.8%", color: "text-accent" },
            { icon: Eye, label: "Reports Analyzed", value: SEED_REPORTS.length, color: "text-warning" },
            { icon: BarChart2, label: "Avg Risk Score", value: avgScore, color: "text-danger" },
          ].map((s) => (
            <div key={s.label} className="stat-card animate-fade-in-up">
              <div className="flex items-center gap-2 mb-2">
                <s.icon className={`h-4 w-4 ${s.color}`} />
                <span className="text-xs text-muted-foreground">{s.label}</span>
              </div>
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Pattern detection */}
        <div className="mb-6 animate-fade-in-up">
          <div className="flex items-center gap-2 mb-3">
            <Brain className="h-4 w-4 text-accent" />
            <h2 className="section-title">ML Pattern Detection Engine</h2>
          </div>
          <div className="rounded-xl border border-border/50 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border/30 bg-muted/20">
                    {["Attack Pattern", "ML Confidence", "Incident Count", "Trend", "Action"].map((h) => (
                      <th key={h} className="text-left px-4 py-3 text-xs text-muted-foreground font-semibold uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {PATTERNS.map((p) => (
                    <tr key={p.pattern} className="data-row">
                      <td className="px-4 py-3 font-medium text-foreground">{p.pattern}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-1.5 rounded-full bg-muted overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${p.confidence}%`,
                                background: p.confidence >= 90 ? "hsl(var(--danger))" : "hsl(var(--warning))",
                              }}
                            />
                          </div>
                          <span className="text-xs font-mono font-bold">{p.confidence}%</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-foreground">{p.count}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-semibold ${
                          p.trend.includes("↑") ? "text-danger" :
                          p.trend.includes("↓") ? "text-success" : "text-muted-foreground"
                        }`}>{p.trend}</span>
                      </td>
                      <td className="px-4 py-3">
                        <button className="text-xs text-accent hover:underline">Submit Suggestion</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* AI Explainability */}
        <div className="mb-6 animate-fade-in-up">
          <h2 className="section-title mb-3">AI Explainability — Top Risk Factors</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { factor: "Velocity anomaly (>3 txns/10min)", weight: 0.28, label: "28%" },
              { factor: "New device fingerprint", weight: 0.22, label: "22%" },
              { factor: "Geographic mismatch", weight: 0.19, label: "19%" },
              { factor: "Unusual merchant category", weight: 0.16, label: "16%" },
              { factor: "Time of day outlier", weight: 0.09, label: "9%" },
              { factor: "Other features", weight: 0.06, label: "6%" },
            ].map((f) => (
              <div key={f.factor} className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">{f.factor}</span>
                    <span className="font-semibold text-primary">{f.label}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-primary transition-all"
                      style={{ width: `${f.weight * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Map (read-only) */}
        <div className="animate-fade-in-up">
          <h2 className="section-title mb-3">Risk Distribution — Read-Only View</h2>
          <RiskHeatmap height="350px" showLabels={false} />
        </div>
      </main>
    </div>
  );
}
