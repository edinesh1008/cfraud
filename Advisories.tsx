import NavBar from "@/components/NavBar";
import { BANK_ADVISORIES } from "@/data/seedData";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { CheckCircle, Clock } from "lucide-react";

export default function BankAdvisories() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [advisories, setAdvisories] = useState(BANK_ADVISORIES);

  useEffect(() => {
    if (!user || user.role !== "bank") navigate("/bank/login");
  }, [user, navigate]);

  const markDone = (id: string) => {
    setAdvisories((prev) =>
      prev.map((a) => (a.id === id ? { ...a, actionTaken: true } : a))
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 animate-fade-in-up">
          <h1 className="text-2xl font-bold text-foreground">Security Advisories</h1>
          <p className="text-sm text-muted-foreground">Issued by CERT-In and Cyber Crime Division</p>
        </div>

        <div className="space-y-4 animate-fade-in-up">
          {advisories.map((a) => (
            <div
              key={a.id}
              className={`rounded-2xl border p-6 ${
                a.severity === "critical" ? "border-danger/30 bg-danger/5" :
                a.severity === "high" ? "border-warning/30 bg-warning/5" : "border-border/40 bg-card"
              }`}
            >
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className={a.severity === "critical" ? "badge-critical" : "badge-high"}>{a.severity.toUpperCase()}</span>
                <span className="text-xs font-mono text-muted-foreground">{a.id}</span>
                <span className="text-xs text-muted-foreground ml-auto">{a.date}</span>
              </div>
              <h3 className="text-base font-bold text-foreground mb-2">{a.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{a.summary}</p>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Affected Banks:</p>
                  <div className="flex flex-wrap gap-1">
                    {a.affectedBanks.map((b) => (
                      <span key={b} className="text-xs bg-muted/50 border border-border/40 rounded-md px-2 py-0.5 text-muted-foreground">{b}</span>
                    ))}
                  </div>
                </div>
                {a.actionTaken ? (
                  <div className="flex items-center gap-2 badge-low px-3 py-1.5 rounded-lg">
                    <CheckCircle className="h-3.5 w-3.5" />
                    <span className="text-xs font-semibold">Action Completed</span>
                  </div>
                ) : (
                  <button
                    onClick={() => markDone(a.id)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-bank text-white text-sm font-semibold hover:opacity-90 transition-opacity"
                  >
                    <Clock className="h-4 w-4" />
                    Mark as Done
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
