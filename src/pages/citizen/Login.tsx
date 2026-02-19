import RoleLogin from "@/components/RoleLogin";

export default function CitizenLogin() {
  return (
    <RoleLogin
      role="citizen"
      title="Citizen Fraud Reporting Portal"
      subtitle="Report incidents, track status & stay safe"
      gradientClass="from-blue-500 to-indigo-600"
      accentColor="text-blue-500"
      registerPath="/citizen/register"
      dashboardPath="/citizen/dashboard"
    />
  );
}
