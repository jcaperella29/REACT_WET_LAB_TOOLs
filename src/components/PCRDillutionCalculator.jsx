import React, { useMemo, useState } from "react";
import { LabeledInput, ResultCard } from "./ui";

export default function PCRDilutionCalculator() {
  const [c1, setC1] = useState(100);
  const [c2, setC2] = useState(10);
  const [v2, setV2] = useState(25);

  const calc = useMemo(() => {
    const V1 = (c2 * v2) / c1;
    return {
      V1,
      diluent: v2 - V1,
    };
  }, [c1, c2, v2]);

  return (
    <div>
      <h2>PCR Dilution</h2>

      <LabeledInput label="C1" value={c1} onChange={setC1} unit="ng/µL" />
      <LabeledInput label="C2" value={c2} onChange={setC2} unit="ng/µL" />
      <LabeledInput label="V2" value={v2} onChange={setV2} unit="µL" />

      <ResultCard
        title="Template Volume"
        value={`${calc.V1.toFixed(2)} µL`}
      />
      <ResultCard
        title="Diluent"
        value={`${calc.diluent.toFixed(2)} µL`}
      />
    </div>
  );
}