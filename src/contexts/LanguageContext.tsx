import { createContext, useContext, useState, ReactNode } from "react";
import { TRANSLATIONS } from "@/data/seedData";

type Lang = "en" | "hi" | "ta";

interface LanguageContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: typeof TRANSLATIONS["en"];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const t = TRANSLATIONS[lang];
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}
