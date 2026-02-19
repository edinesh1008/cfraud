import NavBar from "@/components/NavBar";
import { AWARENESS_TIPS } from "@/data/seedData";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Phone, ExternalLink } from "lucide-react";

const SEVERITY_STYLES: Record<string, string> = {
  critical: "border-danger/30 bg-danger/5",
  high: "border-warning/30 bg-warning/5",
  medium: "border-yellow-500/30 bg-yellow-500/5",
  info: "border-primary/30 bg-primary/5",
};

const REAL_SCAMS = [
  { title: "TRAI Call Scam", date: "Dec 2024", impact: "₹12Cr", desc: "Fraudsters posing as TRAI officials threatened to disconnect SIM unless 'verification fee' paid." },
  { title: "Fake Investment App", date: "Nov 2024", impact: "₹85Cr", desc: "App mimicking a major broker promised 40% returns. 3,200 victims in 6 states." },
  { title: "Digital Arrest Scam", date: "Oct 2024", impact: "₹230Cr", desc: "Fake CBI/ED officers demanded money via video call claiming 'digital arrest warrant'." },
];

export default function Awareness() {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== "citizen") navigate("/citizen/login");
  }, [user, navigate]);

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-2xl font-bold text-foreground">Fraud Awareness Hub</h1>
          <p className="text-sm text-muted-foreground mt-1">Stay informed to stay protected</p>
        </div>

        {/* Emergency */}
        <div className="rounded-2xl border border-danger/30 bg-danger/10 p-5 mb-8 flex flex-col sm:flex-row items-start sm:items-center gap-4 animate-fade-in-up">
          <div className="flex-shrink-0 text-4xl">🚨</div>
          <div className="flex-1">
            <p className="font-bold text-danger text-lg">Fallen victim to fraud?</p>
            <p className="text-sm text-foreground mt-0.5">Call immediately — every minute counts for fund recovery!</p>
          </div>
          <a
            href="tel:1930"
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-danger text-white font-bold text-lg shadow-lg hover:opacity-90 transition-opacity"
          >
            <Phone className="h-5 w-5" />
            1930
          </a>
        </div>

        {/* Golden rules */}
        <h2 className="section-title mb-4 animate-fade-in-up">Golden Rules of Cyber Safety</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10 stagger-children">
          {AWARENESS_TIPS.map((tip) => (
            <div
              key={tip.id}
              className={`rounded-xl border p-5 transition-all hover:-translate-y-0.5 animate-fade-in-up ${SEVERITY_STYLES[tip.severity]}`}
            >
              <div className="text-3xl mb-3">{tip.icon}</div>
              <h3 className="font-bold text-foreground mb-2">{tip.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{tip.content}</p>
            </div>
          ))}
        </div>

        {/* Recent scams */}
        <h2 className="section-title mb-4 animate-fade-in-up">Recent Scam Alerts — India</h2>
        <div className="space-y-3 mb-8 animate-fade-in-up">
          {REAL_SCAMS.map((s) => (
            <div key={s.title} className="rounded-xl border border-border/40 bg-card p-4 flex gap-4">
              <div className="flex-shrink-0">
                <span className="badge-high">{s.date}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <span className="font-semibold text-sm text-foreground">{s.title}</span>
                  <span className="text-xs text-danger font-mono font-bold">{s.impact} loss</span>
                </div>
                <p className="text-xs text-muted-foreground">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Resources */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in-up">
          {[
            { label: "cybercrime.gov.in", desc: "National Cyber Crime Reporting Portal", url: "https://cybercrime.gov.in" },
            { label: "cert-in.org.in", desc: "Indian Computer Emergency Response Team", url: "https://cert-in.org.in" },
          ].map((r) => (
            <a
              key={r.label}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="role-card flex items-center gap-3 group"
            >
              <ExternalLink className="h-4 w-4 text-primary flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-primary">{r.label}</p>
                <p className="text-xs text-muted-foreground">{r.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </main>
    </div>
  );
}
