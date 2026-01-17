import React from "react";
import { useSettings } from "../context/SettingsContext";

export default function SettingsPanel() {
  const { theme, language, setTheme, setLanguage, resetSettings } = useSettings();

  return (
    <section className="card">
      <h2>{language === "th" ? "การตั้งค่า" : "Settings"}</h2>

      <div className="row">
        <div>
          <div className="label">{language === "th" ? "ธีม" : "Theme"}</div>
          <div className="btnGroup">
            <button
              className={theme === "light" ? "btn active" : "btn"}
              onClick={() => setTheme("light")}
            >
              {language === "th" ? "สว่าง" : "Light"}
            </button>
            <button
              className={theme === "dark" ? "btn active" : "btn"}
              onClick={() => setTheme("dark")}
            >
              {language === "th" ? "มืด" : "Dark"}
            </button>
          </div>
        </div>

        <div>
          <div className="label">{language === "th" ? "ภาษา" : "Language"}</div>
          <div className="btnGroup">
            <button
              className={language === "en" ? "btn active" : "btn"}
              onClick={() => setLanguage("en")}
            >
              EN
            </button>
            <button
              className={language === "th" ? "btn active" : "btn"}
              onClick={() => setLanguage("th")}
            >
              TH
            </button>
          </div>
        </div>
      </div>

      <button className="btn danger" onClick={resetSettings}>
        {language === "th" ? "รีเซ็ตค่าเริ่มต้น" : "Reset to defaults"}
      </button>
    </section>
  );
}
