import RoleLogin from "@/components/RoleLogin";

export default function SupportLogin() {
  return (
    <RoleLogin
      role="support"
      title="Analyst / Ethical Hacker Portal"
      subtitle="Read-only insights & pattern analysis"
      gradientClass="from-amber-500 to-orange-500"
      accentColor="text-amber-400"
      dashboardPath="/support/dashboard"
    />
  );
}
