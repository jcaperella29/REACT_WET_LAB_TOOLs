import React, { useState } from "react";
import PCRDilutionCalculator from "./components/PCRDilutionCalculator";
import SpectrophotometryHelper from "./components/SpectrophotometryHelper";

export default function App() {
  const [activeTool, setActiveTool] = useState("pcr");

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        <header style={{ marginBottom: 32 }}>
          <p style={eyebrowStyle}>React Wet Lab Tool</p>
          <h1 style={titleStyle}>Wet Lab Utilities</h1>
          <p style={subtitleStyle}>
            A lightweight collection of browser-based helpers.
          </p>
        </header>

        <div style={tabRowStyle}>
          <button
            onClick={() => setActiveTool("pcr")}
            style={activeTool === "pcr" ? activeTabStyle : tabStyle}
          >
            PCR Dilution
          </button>
          <button
            onClick={() => setActiveTool("spectro")}
            style={activeTool === "spectro" ? activeTabStyle : tabStyle}
          >
            Spectrophotometry
          </button>
        </div>

        {activeTool === "pcr" ? (
          <PCRDilutionCalculator />
        ) : (
          <SpectrophotometryHelper />
        )}
      </div>
    </div>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background: "#f8fafc",
  padding: "24px",
};

const containerStyle = {
  maxWidth: "1100px",
  margin: "0 auto",
};

const eyebrowStyle = {
  fontSize: "14px",
  fontWeight: 700,
  color: "#64748b",
};

const titleStyle = {
  fontSize: "42px",
  fontWeight: 800,
};

const subtitleStyle = {
  fontSize: "16px",
  color: "#475569",
};

const tabRowStyle = {
  display: "flex",
  gap: "12px",
  marginBottom: "24px",
};

const tabStyle = {
  padding: "10px 16px",
  borderRadius: "999px",
  border: "1px solid #ccc",
  cursor: "pointer",
};

const activeTabStyle = {
  ...tabStyle,
  background: "#0f172a",
  color: "#fff",
};

