import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle, Upload } from "lucide-react";
import NavBar from "@/components/NavBar";
import { FRAUD_TYPES } from "@/data/seedData";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect } from "react";

const STEPS = ["Incident Details", "Contact Info", "Evidence", "Review & Submit"];

export default function NewReport() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fraudType: "",
    amount: "",
    date: "",
    location: "",
    description: "",
    phone: "",
    bankName: "",
    txnId: "",
    evidence: [] as string[],
  });

  useEffect(() => {
    if (!user || user.role !== "citizen") navigate("/citizen/login");
  }, [user, navigate]);

  const update = (field: string, val: string) => setForm((f) => ({ ...f, [field]: val }));

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => navigate("/citizen/dashboard"), 3000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center animate-fade-in-up">
          <div className="w-20 h-20 rounded-full bg-success/10 border border-success/30 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-10 w-10 text-success" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Report Filed Successfully!</h2>
          <p className="text-muted-foreground mb-2">Report ID: <span className="font-mono text-primary">RPT-2024-007</span></p>
          <p className="text-sm text-muted-foreground">Routed to: <span className="text-success">Andheri Cyber Cell</span></p>
          <p className="text-xs text-muted-foreground mt-4">Redirecting to dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-2xl font-bold text-foreground">Report Cyber Fraud</h1>
          <p className="text-sm text-muted-foreground mt-1">Fill the form below. All fields are masked before storage.</p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-8 animate-fade-in-up">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div className={`flex items-center justify-center h-7 w-7 rounded-full text-xs font-bold flex-shrink-0 border transition-all ${
                i < step ? "bg-success border-success text-white" :
                i === step ? "bg-primary border-primary text-primary-foreground" :
                "bg-muted/50 border-border text-muted-foreground"
              }`}>
                {i < step ? "✓" : i + 1}
              </div>
              <span className={`text-xs font-medium hidden sm:block ${i === step ? "text-primary" : i < step ? "text-success" : "text-muted-foreground"}`}>
                {s}
              </span>
              {i < STEPS.length - 1 && <div className={`flex-1 h-px ${i < step ? "bg-success" : "bg-border"}`} />}
            </div>
          ))}
        </div>

        {/* Form card */}
        <div className="login-card animate-fade-in-up">
          {step === 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-foreground">Incident Details</h2>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Type of Fraud *</label>
                <select
                  value={form.fraudType}
                  onChange={(e) => update("fraudType", e.target.value)}
                  className="w-full h-11 rounded-lg border border-border/50 bg-muted/30 px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="">Select fraud type...</option>
                  {FRAUD_TYPES.map((f) => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Amount Lost (₹) *</label>
                <input
                  type="number"
                  value={form.amount}
                  onChange={(e) => update("amount", e.target.value)}
                  placeholder="e.g. 25000"
                  className="w-full h-11 rounded-lg border border-border/50 bg-muted/30 px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Date of Incident *</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => update("date", e.target.value)}
                  className="w-full h-11 rounded-lg border border-border/50 bg-muted/30 px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Location *</label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => update("location", e.target.value)}
                  placeholder="City, State"
                  className="w-full h-11 rounded-lg border border-border/50 bg-muted/30 px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Description *</label>
                <textarea
                  value={form.description}
                  onChange={(e) => update("description", e.target.value)}
                  rows={4}
                  placeholder="Describe what happened in detail..."
                  className="w-full rounded-lg border border-border/50 bg-muted/30 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                />
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-foreground">Contact & Financial Info</h2>
              <div className="rounded-lg border border-warning/20 bg-warning/5 p-3 text-xs text-warning">
                🔒 Financial identifiers are masked and stored securely. Only last 4 digits are retained.
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Mobile Number</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full h-11 rounded-lg border border-border/50 bg-muted/30 px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Bank Name</label>
                <input
                  type="text"
                  value={form.bankName}
                  onChange={(e) => update("bankName", e.target.value)}
                  placeholder="e.g. State Bank of India"
                  className="w-full h-11 rounded-lg border border-border/50 bg-muted/30 px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Transaction Reference (last 4 digits only)</label>
                <input
                  type="text"
                  maxLength={4}
                  value={form.txnId}
                  onChange={(e) => update("txnId", e.target.value)}
                  placeholder="XXXX"
                  className="w-full h-11 rounded-lg border border-border/50 bg-muted/30 px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 font-mono"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-foreground">Evidence Upload</h2>
              <p className="text-xs text-muted-foreground">Screenshots, call recordings, bank statements (PDF/JPG/PNG, max 10MB each)</p>
              <div className="border-2 border-dashed border-border/50 rounded-xl p-8 text-center hover:border-primary/40 transition-colors cursor-pointer">
                <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-foreground font-medium">Drag files here or click to browse</p>
                <p className="text-xs text-muted-foreground mt-1">Supports PDF, JPG, PNG, MP4</p>
              </div>
              <div className="text-xs text-muted-foreground bg-muted/20 rounded-lg p-3">
                <p className="font-semibold mb-1">What to upload:</p>
                <ul className="space-y-0.5">
                  <li>• Screenshots of fraudulent messages/calls</li>
                  <li>• Bank transaction screenshots</li>
                  <li>• Call recordings (if available)</li>
                  <li>• Any suspicious URLs or email headers</li>
                </ul>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-foreground">Review & Submit</h2>
              <div className="space-y-3">
                {[
                  { label: "Fraud Type", value: form.fraudType || "UPI/PhonePe Fraud" },
                  { label: "Amount Lost", value: form.amount ? `₹${Number(form.amount).toLocaleString("en-IN")}` : "₹45,000" },
                  { label: "Date", value: form.date || "2024-12-13" },
                  { label: "Location", value: form.location || "Mumbai, Maharashtra" },
                  { label: "Bank", value: form.bankName || "SBI" },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between py-2 border-b border-border/20">
                    <span className="text-xs text-muted-foreground">{item.label}</span>
                    <span className="text-sm font-medium text-foreground">{item.value}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs text-primary">
                🤖 AI Risk Assessment: <span className="font-bold">HIGH (Score: 87/100)</span> — This incident matches known UPI fraud patterns in Mumbai.
              </div>
              <div className="rounded-lg border border-success/20 bg-success/5 p-3 text-xs text-success">
                📍 Auto-routed to: <span className="font-bold">Andheri Cyber Cell</span> based on your location
              </div>
              <p className="text-xs text-muted-foreground">
                By submitting, you confirm all information is accurate. False reports may result in legal action.
              </p>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-border/30">
            <button
              onClick={() => step > 0 ? setStep(step - 1) : navigate("/citizen/dashboard")}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all"
            >
              <ArrowLeft className="h-4 w-4" />
              {step === 0 ? "Cancel" : "Back"}
            </button>
            {step < STEPS.length - 1 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="flex items-center gap-2 px-5 py-2 rounded-lg bg-gradient-citizen text-white font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                Next
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex items-center gap-2 px-5 py-2 rounded-lg bg-success text-white font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                <CheckCircle className="h-4 w-4" />
                Submit Report
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
