import React, { useEffect } from "react";
import Header from "./components/Header";
import SettingsPanel from "./components/SettingsPanel";
import PreviewCard from "./components/PreviewCard";
import { useSettings } from "./context/SettingsContext";

function AppShell() {
  const { theme } = useSettings();

  // Optional: set a data attribute for easy theming
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <div className="container">
      <Header />
      <div className="grid">
        <SettingsPanel />
        <PreviewCard />
      </div>
    </div>
  );
}

export default function App() {
  return <AppShell />;
}
