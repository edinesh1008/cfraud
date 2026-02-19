import { Link, useNavigate } from "react-router-dom";
import { Shield, Bell, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import LanguageSwitcher from "./LanguageSwitcher";
import { ALERTS } from "@/data/seedData";

interface NavItem { label: string; href: string; }

const NAV_LINKS: Record<string, NavItem[]> = {
  citizen: [
    { label: "Dashboard", href: "/citizen/dashboard" },
    { label: "New Report", href: "/citizen/new-report" },
    { label: "Awareness", href: "/citizen/awareness" },
  ],
  police: [
    { label: "Dashboard", href: "/police/dashboard" },
    { label: "Reports", href: "/police/reports" },
  ],
  bank: [
    { label: "Dashboard", href: "/bank/dashboard" },
    { label: "Advisories", href: "/bank/advisories" },
  ],
  support: [
    { label: "Dashboard", href: "/support/dashboard" },
  ],
};

const ROLE_COLORS: Record<string, string> = {
  citizen: "text-accent",
  police: "text-primary",
  bank: "text-success",
  support: "text-warning",
};

export default function NavBar() {
  const { t } = useLang();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showAlerts, setShowAlerts] = useState(false);
  const unread = ALERTS.filter((a) => !a.read).length;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const links = user?.role ? NAV_LINKS[user.role] ?? [] : [];
  const roleColor = user?.role ? ROLE_COLORS[user.role] : "text-primary";

  return (
    <nav className="portal-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-1.5 rounded-lg bg-primary/10 border border-primary/20 group-hover:bg-primary/20 transition-colors">
              <Shield className="h-5 w-5 text-primary" />
            </div>
            <span className="font-bold text-sm tracking-tight hidden sm:block">
              {t.appName}
            </span>
          </Link>

          {/* Desktop nav links */}
          {user && (
            <div className="hidden md:flex items-center gap-1">
              {links.map((l) => (
                <Link
                  key={l.href}
                  to={l.href}
                  className="px-3 py-1.5 rounded-md text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          )}

          {/* Right side */}
          <div className="flex items-center gap-3">
            <LanguageSwitcher />

            {user && (
              <>
                {/* Alerts bell */}
                <div className="relative">
                  <button
                    onClick={() => setShowAlerts(!showAlerts)}
                    className="relative p-2 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <Bell className="h-4 w-4 text-muted-foreground" />
                    {unread > 0 && (
                      <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-danger animate-pulse" />
                    )}
                  </button>
                  {showAlerts && (
                    <div className="absolute right-0 top-10 w-80 rounded-xl border border-border/50 bg-card shadow-card z-50 overflow-hidden">
                      <div className="px-4 py-3 border-b border-border/30 flex items-center justify-between">
                        <span className="text-sm font-semibold">{t.alerts}</span>
                        <span className="text-xs text-muted-foreground">{unread} unread</span>
                      </div>
                      <div className="max-h-64 overflow-y-auto">
                        {ALERTS.map((a) => (
                          <div key={a.id} className={`px-4 py-3 border-b border-border/20 hover:bg-muted/20 ${!a.read ? "bg-primary/5" : ""}`}>
                            <div className="flex items-start gap-2">
                              <span className={`mt-1 h-2 w-2 rounded-full flex-shrink-0 ${
                                a.severity === "critical" ? "bg-danger" :
                                a.severity === "high" ? "bg-warning" :
                                a.severity === "medium" ? "bg-yellow-400" : "bg-success"
                              }`} />
                              <div>
                                <p className="text-xs text-foreground leading-snug">{a.message}</p>
                                <p className="text-xs text-muted-foreground mt-1">{a.time}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* User info */}
                <div className="hidden sm:flex items-center gap-2">
                  <div className="text-right">
                    <p className="text-xs font-medium text-foreground leading-none">{user.name.split(" ")[0]}</p>
                    <p className={`text-xs capitalize ${roleColor} leading-none mt-0.5`}>{user.role}</p>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="p-2 rounded-lg hover:bg-danger/10 text-muted-foreground hover:text-danger transition-colors"
                  title={t.logout}
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </>
            )}

            {/* Helpline badge */}
            <span className="hidden lg:flex items-center gap-1 text-xs font-mono text-success border border-success/20 bg-success/5 rounded-lg px-2 py-1">
              📞 {t.helpline}
            </span>

            {/* Mobile menu toggle */}
            {user && (
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-muted/50"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            )}
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && user && (
          <div className="md:hidden border-t border-border/30 py-2 animate-fade-in-up">
            {links.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 rounded-md text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50"
              >
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
