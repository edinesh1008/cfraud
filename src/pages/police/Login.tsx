import RoleLogin from "@/components/RoleLogin";

export default function PoliceLogin() {
  return (
    <RoleLogin
      role="police"
      title="Law Enforcement Portal"
      subtitle="Investigate, track & coordinate"
      gradientClass="from-slate-700 to-slate-900"
      accentColor="text-slate-400"
      dashboardPath="/police/dashboard"
    />
  );
}
