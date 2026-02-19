import RoleLogin from "@/components/RoleLogin";

export default function BankLogin() {
  return (
    <RoleLogin
      role="bank"
      title="Bank / Fintech Portal"
      subtitle="Monitor transactions & freeze accounts"
      gradientClass="from-purple-600 to-pink-600"
      accentColor="text-purple-500"
      dashboardPath="/bank/dashboard"
    />
  );
}
