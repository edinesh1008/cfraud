import { useLang } from "@/contexts/LanguageContext";

const LANGS = [
  { code: "en", label: "EN", full: "English" },
  { code: "hi", label: "हि", full: "हिन्दी" },
  { code: "ta", label: "த", full: "தமிழ்" },
] as const;

export default function LanguageSwitcher() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex items-center gap-1 rounded-lg border border-border/50 p-0.5 bg-muted/30">
      {LANGS.map((l) => (
        <button
          key={l.code}
          onClick={() => setLang(l.code)}
          title={l.full}
          className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
            lang === l.code
              ? "bg-primary text-primary-foreground shadow"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
