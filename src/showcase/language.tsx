import * as React from "react";
import { Languages } from "lucide-react";
import { Button } from "@/components/ds/button";
import { LANGUAGE_STORAGE_KEY, normalizeLanguage, translateText, type Language } from "./language-data";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-500.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-600.css";

const LanguageContext = React.createContext({
  language: "en" as Language,
  toggleLanguage: () => {},
  t: (text: string | number | undefined) => String(text ?? ""),
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = React.useState<Language>("en");
  React.useEffect(() => {
    try { setLanguage(normalizeLanguage(localStorage.getItem(LANGUAGE_STORAGE_KEY))); } catch { /* Storage is optional. */ }
  }, []);
  React.useEffect(() => {
    const html = document.documentElement;
    html.lang = language;
    html.dir = language === "ar" ? "rtl" : "ltr";
    return () => { html.lang = "en"; html.dir = "ltr"; };
  }, [language]);
  const toggleLanguage = React.useCallback(() => {
    setLanguage(current => {
      const next = current === "en" ? "ar" : "en";
      try { localStorage.setItem(LANGUAGE_STORAGE_KEY, next); } catch { /* Still switch if storage is unavailable. */ }
      return next;
    });
  }, []);
  const value = React.useMemo(() => ({ language, toggleLanguage, t: (text: string | number | undefined) => translateText(text, language) }), [language, toggleLanguage]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() { return React.useContext(LanguageContext); }

export function LanguageSwitch() {
  const { language, toggleLanguage } = useLanguage();
  return <Button variant="outline" size="sm" className="language-switch" onClick={toggleLanguage}
    aria-label={language === "en" ? "Switch to Arabic" : "Switch to English"} title={language === "en" ? "التبديل إلى العربية" : "Switch to English"}>
    <Languages aria-hidden="true" /><span lang={language === "en" ? "ar" : "en"} dir={language === "en" ? "rtl" : "ltr"}>{language === "en" ? "العربية" : "English"}</span>
  </Button>;
}