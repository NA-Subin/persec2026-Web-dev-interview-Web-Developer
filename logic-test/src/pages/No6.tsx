import { useState } from "react";

function tribonacci(seed: number[], n: number): number[] {
    const result = [...seed];

    if (n <= result.length) {
        return result.slice(0, n);
    }

    while (result.length < n) {
        const a = result[result.length - 1] ?? 0;
        const b = result[result.length - 2] ?? 0;
        const c = result[result.length - 3] ?? 0;

        result.push(a + b + c);
    }

    return result;
}

export default function No6() {
  const [seedInput, setSeedInput] = useState("10,10,10");
  const [n, setN] = useState(4);

  const seedArray = seedInput
    .split(",")
    .map((v) => Number(v.trim()))
    .filter((v) => !isNaN(v));

  const result = tribonacci(seedArray, Number(n));

  return (
    <div style={{ width: "100%", overflowX: "auto", paddingLeft: "50px" }}>
      <h1>ข้อที่ 6</h1>

      <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
        <div>
          <label>Seed (comma separated)</label>
          <br />
          <input
            value={seedInput}
            onChange={(e) => setSeedInput(e.target.value)}
            placeholder="เช่น 10,10,10"
          />
        </div>

        <div>
          <label>จำนวนที่ต้องการ (n)</label>
          <br />
          <input
            type="number"
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
          />
        </div>
      </div>

      <div>
        <b>Result :</b>
        <p>{JSON.stringify(result)}</p>
      </div>
    </div>
  );
}