import { Link } from "react-router-dom";
import { Shield, Users, Building2, Code2, ChevronRight, AlertTriangle, TrendingUp, Globe } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { ALERTS } from "@/data/seedData";

const ROLES = [
  {
    id: "citizen",
    icon: Users,
    loginPath: "/citizen/login",
    gradient: "from-cyan-500 to-blue-600",
    borderColor: "border-cyan-500/30",
    glowColor: "hover:shadow-[0_0_30px_hsl(191_95%_50%/0.3)]",
    badgeColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
    tagline: "Report fraud • Track your cases • Stay safe",
    demo: "citizen@demo.in / Citizen@123",
  },
  {
    id: "police",
    icon: Shield,
    loginPath: "/police/login",
    gradient: "from-blue-500 to-violet-600",
    borderColor: "border-blue-500/30",
    glowColor: "hover:shadow-[0_0_30px_hsl(217_100%_58%/0.3)]",
    badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/30",
    tagline: "Investigate • Risk heatmap • Jurisdiction routing",
    demo: "police@demo.in / Police@123",
  },
  {
    id: "bank",
    icon: Building2,
    loginPath: "/bank/login",
    gradient: "from-emerald-500 to-teal-600",
    borderColor: "border-emerald-500/30",
    glowColor: "hover:shadow-[0_0_30px_hsl(142_70%_45%/0.3)]",
    badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    tagline: "Risk zones • Advisories • Fraud alerts",
    demo: "bank@demo.in / Bank@123",
  },
  {
    id: "support",
    icon: Code2,
    loginPath: "/support/login",
    gradient: "from-amber-500 to-orange-500",
    borderColor: "border-amber-500/30",
    glowColor: "hover:shadow-[0_0_30px_hsl(35_95%_55%/0.3)]",
    badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    tagline: "Insights • Pattern detection • Read-only analysis",
    demo: "support@demo.in / Support@123",
  },
];

const STATS = [
  { value: "12,847", label: "Reports Filed", icon: "📋" },
  { value: "₹2.4Cr", label: "Amount Recovered", icon: "💰" },
  { value: "3,211", label: "Cases Resolved", icon: "✅" },
  { value: "98.2%", label: "AI Accuracy", icon: "🤖" },
];

export default function Index() {
  const { t } = useLang();
  const criticalAlerts = ALERTS.filter((a) => a.severity === "critical");

  return (
    <div className="min-h-screen cyber-grid" style={{ background: "var(--gradient-hero)" }}>
      {/* Top bar */}
      <div className="border-b border-border/30 bg-background/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="pulse-dot">
              <span className="h-full w-full rounded-full bg-success before:bg-success" style={{ background: "hsl(var(--success))" }} />
              <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping" style={{ background: "hsl(var(--success))", animationDuration: "1.5s" }} />
            </span>
            <span className="text-xs text-muted-foreground">Live monitoring active</span>
            <span className="mx-2 text-border">|</span>
            <Globe className="h-3 w-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground hidden sm:block">India Cyber Fraud Prevention Network</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-success">📞 Helpline: 1930</span>
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      {/* Critical alert ticker */}
      {criticalAlerts.length > 0 && (
        <div className="bg-danger/10 border-b border-danger/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center gap-3">
            <AlertTriangle className="h-4 w-4 text-danger flex-shrink-0" />
            <p className="text-xs text-danger font-medium">{criticalAlerts[0].message}</p>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        {/* Hero */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold border border-primary/30 bg-primary/10 text-primary mb-6">
            <Shield className="h-3.5 w-3.5" />
            Government of India · MHA · Cyber Crime Division
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4">
            <span className="text-foreground">{t.appName}</span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-3">
            {t.tagline}
          </p>
          <p className="text-sm text-muted-foreground">
            Powered by AI/ML · Spatio-temporal risk analysis · Real-time alerts
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16 stagger-children">
          {STATS.map((s) => (
            <div key={s.label} className="stat-card text-center animate-fade-in-up">
              <div className="text-2xl mb-1">{s.icon}</div>
              <div className="text-2xl font-bold text-primary">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Role selection */}
        <div className="mb-8 text-center">
          <h2 className="text-xl font-bold text-foreground mb-1">{t.selectRole}</h2>
          <p className="text-sm text-muted-foreground">Select your portal to get started</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 stagger-children">
          {ROLES.map((role) => {
            const Icon = role.icon;
            const labelKey = role.id as keyof typeof t;
            return (
              <Link
                key={role.id}
                to={role.loginPath}
                className={`role-card group flex flex-col gap-4 border ${role.borderColor} ${role.glowColor} transition-all duration-300 animate-fade-in-up`}
              >
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${role.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-base font-bold text-foreground mb-1">{t[labelKey] as string}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{role.tagline}</p>
                </div>

                {/* Demo credentials */}
                <div className={`rounded-lg border p-2.5 ${role.badgeColor}`}>
                  <p className="text-xs font-medium mb-0.5 opacity-70">Demo login:</p>
                  <p className="text-xs font-mono break-all leading-relaxed">{role.demo}</p>
                </div>

                {/* CTA */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-muted-foreground group-hover:text-foreground transition-colors">
                    {t.login} →
                  </span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-primary" />
            <span>{t.appName} · Ministry of Home Affairs</span>
          </div>
          <div className="flex items-center gap-4">
            <span>🔒 Data encrypted in transit and at rest</span>
            <span>|</span>
            <span>CERT-In Compliant</span>
          </div>
        </div>
      </div>
    </div>
  );
}
