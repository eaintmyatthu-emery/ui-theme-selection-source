import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const SettingsContext = createContext(null);

const STORAGE_KEY = "app-settings";
const DEFAULTS = { theme: "light", language: "en" };

export function SettingsProvider({ children }) {
  const [theme, setThemeState] = useState(DEFAULTS.theme);
  const [language, setLanguageState] = useState(DEFAULTS.language);

  // Load from localStorage on start
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;

      const parsed = JSON.parse(raw);
      const loadedTheme = parsed?.theme;
      const loadedLanguage = parsed?.language;

      if (loadedTheme === "light" || loadedTheme === "dark") setThemeState(loadedTheme);
      if (loadedLanguage === "en" || loadedLanguage === "th") setLanguageState(loadedLanguage);
    } catch (e) {
      // If JSON is broken, ignore and use defaults
      console.error("Failed to load settings:", e);
    }
  }, []);

  // Save to localStorage whenever theme/language changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme, language }));
    } catch (e) {
      console.error("Failed to save settings:", e);
    }
  }, [theme, language]);

  const setTheme = (newTheme) => {
    if (newTheme === "light" || newTheme === "dark") setThemeState(newTheme);
  };

  const setLanguage = (newLang) => {
    if (newLang === "en" || newLang === "th") setLanguageState(newLang);
  };

  const resetSettings = () => {
    setThemeState(DEFAULTS.theme);
    setLanguageState(DEFAULTS.language);
  };

  const value = useMemo(
    () => ({ theme, language, setTheme, setLanguage, resetSettings }),
    [theme, language]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used inside SettingsProvider");
  return ctx;
}
