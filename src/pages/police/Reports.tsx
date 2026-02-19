import NavBar from "@/components/NavBar";

export default function PoliceReports() {
  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-foreground">Incident Reports</h1>
        <p className="text-muted-foreground">View and manage filed reports.</p>
        <div className="mt-6 p-4 border border-dashed border-border rounded-lg">
          <p className="text-center text-muted-foreground">Reports List Coming Soon</p>
        </div>
      </main>
    </div>
  );
}
