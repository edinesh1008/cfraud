import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Shield, Eye, EyeOff, ArrowLeft } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { DEMO_USERS } from "@/data/seedData";
import LanguageSwitcher from "@/components/LanguageSwitcher";

interface RoleLoginProps {
  role: "citizen" | "police" | "bank" | "support";
  title: string;
  subtitle: string;
  gradientClass: string;
  accentColor: string;
  registerPath?: string;
  dashboardPath: string;
}

export default function RoleLogin({
  role, title, subtitle, gradientClass, accentColor, registerPath, dashboardPath,
}: RoleLoginProps) {
  const { t } = useLang();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const demoUser = DEMO_USERS[role];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      if (email === demoUser.email && password === demoUser.password) {
        login({ name: demoUser.name, email: demoUser.email, role });
        navigate(dashboardPath);
      } else {
        setError("Invalid credentials. Use the demo credentials shown below.");
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen cyber-grid flex flex-col" style={{ background: "var(--gradient-hero)" }}>
      {/* Top bar */}
      <div className="border-b border-border/30 bg-background/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 h-12 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">Back to Portal</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-success hidden sm:block">📞 1930</span>
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md animate-fade-in-up">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${gradientClass} shadow-lg mb-4`}>
              <Shield className="h-7 w-7 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">{title}</h1>
            <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
          </div>

          {/* Card */}
          <div className="login-card">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">{t.email}</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={demoUser.email}
                  className="w-full h-11 rounded-lg border border-border/50 bg-muted/30 px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">{t.password}</label>
                <div className="relative">
                  <input
                    type={showPwd ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full h-11 rounded-lg border border-border/50 bg-muted/30 px-3 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd(!showPwd)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 text-xs text-danger">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className={`w-full h-11 rounded-lg bg-gradient-to-r ${gradientClass} text-white font-semibold text-sm transition-all hover:opacity-90 disabled:opacity-60 shadow-lg`}
              >
                {loading ? "Authenticating..." : t.login}
              </button>
            </form>

            {/* Demo credentials */}
            <div className="mt-5 rounded-xl border border-border/40 bg-muted/20 p-4">
              <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Demo Credentials</p>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Email:</span>
                  <button
                    onClick={() => setEmail(demoUser.email)}
                    className={`font-mono ${accentColor} hover:underline cursor-pointer`}
                  >
                    {demoUser.email}
                  </button>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Password:</span>
                  <button
                    onClick={() => setPassword(demoUser.password)}
                    className={`font-mono ${accentColor} hover:underline cursor-pointer`}
                  >
                    {demoUser.password}
                  </button>
                </div>
                <p className="text-xs text-muted-foreground mt-1">↑ Click to auto-fill</p>
              </div>
            </div>

            {registerPath && (
              <p className="text-center text-sm text-muted-foreground mt-4">
                New here?{" "}
                <Link to={registerPath} className={`font-semibold ${accentColor} hover:underline`}>
                  {t.register}
                </Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
