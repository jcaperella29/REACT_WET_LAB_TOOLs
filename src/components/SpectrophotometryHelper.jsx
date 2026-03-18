import React, { useMemo, useState } from "react";
import { LabeledInput, ResultCard } from "./ui";

export default function SpectrophotometryHelper() {
  const [mode, setMode] = useState("conc");
  const [A, setA] = useState(0.85);
  const [eps, setEps] = useState(20000);
  const [l, setL] = useState(1);
  const [c, setC] = useState(50);

  const calc = useMemo(() => {
    if (mode === "conc") {
      const conc = A / (eps * l);
      return {
        primary: `${(conc * 1e6).toFixed(2)} µM`,
        secondary: conc,
      };
    } else {
      const mol = c / 1e6;
      const absorbance = eps * l * mol;
      return {
        primary: absorbance.toFixed(3),
        secondary: mol,
      };
    }
  }, [mode, A, eps, l, c]);

  return (
    <div>
      <h2>Spectrophotometry</h2>

      <button onClick={() => setMode("conc")}>Solve Concentration</button>
      <button onClick={() => setMode("abs")}>Solve Absorbance</button>

      {mode === "conc" ? (
        <LabeledInput label="Absorbance" value={A} onChange={setA} unit="AU" />
      ) : (
        <LabeledInput label="Conc" value={c} onChange={setC} unit="µM" />
      )}

      <LabeledInput label="ε" value={eps} onChange={setEps} unit="M⁻¹cm⁻¹" />
      <LabeledInput label="Path" value={l} onChange={setL} unit="cm" />

      <ResultCard title="Result" value={calc.primary} />
    </div>
  );
}