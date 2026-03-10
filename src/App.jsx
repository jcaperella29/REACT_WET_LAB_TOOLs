import React, { useMemo, useState } from "react";

export default function App() {
  return <PCRDilutionCalculator />;
}

function PCRDilutionCalculator() {
  const [stockConcentration, setStockConcentration] = useState(100);
  const [desiredConcentration, setDesiredConcentration] = useState(10);
  const [finalVolume, setFinalVolume] = useState(25);
  const [showError, setShowError] = useState(false);

  const parsedStock = Number(stockConcentration);
  const parsedDesired = Number(desiredConcentration);
  const parsedFinalVolume = Number(finalVolume);

  const calculation = useMemo(() => {
    if (
      !Number.isFinite(parsedStock) ||
      !Number.isFinite(parsedDesired) ||
      !Number.isFinite(parsedFinalVolume) ||
      parsedStock <= 0 ||
      parsedDesired <= 0 ||
      parsedFinalVolume <= 0
    ) {
      return null;
    }

    if (parsedDesired > parsedStock) {
      return {
        error:
          "Desired concentration cannot be greater than stock concentration for a simple dilution.",
      };
    }

    const templateVolume = (parsedDesired * parsedFinalVolume) / parsedStock;
    const diluentVolume = parsedFinalVolume - templateVolume;

    if (templateVolume > parsedFinalVolume) {
      return { error: "Template volume exceeds final reaction volume." };
    }

    return {
      templateVolume,
      diluentVolume,
      formula: `V1 = (C2 × V2) / C1 = (${parsedDesired} × ${parsedFinalVolume}) / ${parsedStock}`,
    };
  }, [parsedStock, parsedDesired, parsedFinalVolume]);

  const onCalculate = () => {
    setShowError(true);
  };

  const presetButtons = [
    { label: "qPCR 20 µL", volume: 20 },
    { label: "PCR 25 µL", volume: 25 },
    { label: "PCR 50 µL", volume: 50 },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", color: "#0f172a", padding: "24px" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <div style={{ marginBottom: "32px" }}>
          <p style={{ fontSize: "14px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.2em", color: "#64748b" }}>
            React Wet Lab Tool
          </p>
          <h1 style={{ marginTop: "8px", fontSize: "42px", fontWeight: 700 }}>
            PCR Dilution Calculator
          </h1>
          <p style={{ marginTop: "12px", fontSize: "16px", color: "#475569", maxWidth: "700px" }}>
            A lightweight calculator for determining template and diluent volumes using
            <strong> C1V1 = C2V2</strong>.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
          <div style={cardStyle}>
            <h2 style={{ fontSize: "24px", fontWeight: 600 }}>Inputs</h2>
            <p style={{ marginTop: "8px", fontSize: "14px", color: "#475569" }}>
              Enter concentrations and target reaction volume.
            </p>

            <div style={{ marginTop: "24px", display: "grid", gap: "20px" }}>
              <LabeledInput
                label="Stock concentration (C1)"
                value={stockConcentration}
                onChange={setStockConcentration}
                unit="ng/µL"
              />
              <LabeledInput
                label="Desired concentration (C2)"
                value={desiredConcentration}
                onChange={setDesiredConcentration}
                unit="ng/µL"
              />
              <LabeledInput
                label="Final reaction volume (V2)"
                value={finalVolume}
                onChange={setFinalVolume}
                unit="µL"
              />
            </div>

            <div style={{ marginTop: "24px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {presetButtons.map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => setFinalVolume(preset.volume)}
                  style={smallButtonStyle}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <button onClick={onCalculate} style={buttonStyle}>
              Calculate
            </button>
          </div>

          <div style={cardStyle}>
            <h2 style={{ fontSize: "24px", fontWeight: 600 }}>Results</h2>
            <p style={{ marginTop: "8px", fontSize: "14px", color: "#475569" }}>
              Calculated from the current values.
            </p>

            {!calculation && showError && (
              <div style={errorStyle}>
                Please enter valid positive numbers in all fields.
              </div>
            )}

            {calculation?.error && (
              <div style={warnStyle}>{calculation.error}</div>
            )}

            {calculation && !calculation.error && (
              <div style={{ marginTop: "24px", display: "grid", gap: "16px" }}>
                <ResultCard
                  title="Template volume (V1)"
                  value={`${calculation.templateVolume.toFixed(2)} µL`}
                  subtitle="Volume of stock sample to add"
                />
                <ResultCard
                  title="Diluent volume"
                  value={`${calculation.diluentVolume.toFixed(2)} µL`}
                  subtitle="Water / buffer volume to add"
                />
                <div style={innerBoxStyle}>
                  <p style={{ fontSize: "14px", fontWeight: 600, color: "#334155" }}>
                    Formula used
                  </p>
                  <p style={{ marginTop: "8px", fontSize: "14px", color: "#475569" }}>
                    {calculation.formula}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function LabeledInput({ label, value, onChange, unit }) {
  return (
    <label style={{ display: "block" }}>
      <span style={{ display: "block", marginBottom: "8px", fontSize: "14px", fontWeight: 600, color: "#334155" }}>
        {label}
      </span>
      <div style={{ position: "relative" }}>
        <input
          type="number"
          step="any"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{
            width: "100%",
            borderRadius: "14px",
            border: "1px solid #cbd5e1",
            background: "#fff",
            padding: "12px 72px 12px 14px",
            fontSize: "16px",
            boxSizing: "border-box",
          }}
        />
        <span
          style={{
            position: "absolute",
            right: "14px",
            top: "50%",
            transform: "translateY(-50%)",
            fontSize: "14px",
            color: "#64748b",
          }}
        >
          {unit}
        </span>
      </div>
    </label>
  );
}

function ResultCard({ title, value, subtitle }) {
  return (
    <div style={innerBoxStyle}>
      <p style={{ fontSize: "14px", fontWeight: 600, color: "#334155" }}>{title}</p>
      <p style={{ marginTop: "8px", fontSize: "32px", fontWeight: 700 }}>{value}</p>
      <p style={{ marginTop: "4px", fontSize: "14px", color: "#64748b" }}>{subtitle}</p>
    </div>
  );
}

const cardStyle = {
  background: "#ffffff",
  border: "1px solid #e2e8f0",
  borderRadius: "24px",
  padding: "24px",
  boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
};

const innerBoxStyle = {
  border: "1px solid #e2e8f0",
  borderRadius: "16px",
  padding: "16px",
  background: "#f8fafc",
};

const buttonStyle = {
  marginTop: "24px",
  width: "100%",
  borderRadius: "16px",
  border: "none",
  background: "#0f172a",
  color: "#fff",
  padding: "14px 16px",
  fontSize: "16px",
  fontWeight: 600,
  cursor: "pointer",
};

const smallButtonStyle = {
  borderRadius: "14px",
  border: "1px solid #cbd5e1",
  background: "#f1f5f9",
  padding: "10px 12px",
  fontSize: "14px",
  fontWeight: 600,
  cursor: "pointer",
};

const errorStyle = {
  marginTop: "24px",
  borderRadius: "16px",
  border: "1px solid #fecaca",
  background: "#fef2f2",
  padding: "14px",
  fontSize: "14px",
  color: "#b91c1c",
};

const warnStyle = {
  marginTop: "24px",
  borderRadius: "16px",
  border: "1px solid #fde68a",
  background: "#fffbeb",
  padding: "14px",
  fontSize: "14px",
  color: "#92400e",
};
