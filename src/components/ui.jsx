import React from "react";

export function LabeledInput({ label, value, onChange, unit }) {
  return (
    <label>
      <div style={{ fontWeight: 600 }}>{label}</div>
      <div style={{ position: "relative" }}>
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{ paddingRight: "60px", width: "100%" }}
        />
        <span style={{ position: "absolute", right: 10, top: 8 }}>
          {unit}
        </span>
      </div>
    </label>
  );
}

export function ResultCard({ title, value, subtitle }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 12 }}>
      <div style={{ fontWeight: 600 }}>{title}</div>
      <div style={{ fontSize: 24 }}>{value}</div>
      <div style={{ fontSize: 12 }}>{subtitle}</div>
    </div>
  );
}