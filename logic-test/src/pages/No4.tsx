import { useState } from "react";

function intToRoman(num: number): string {
    const map: [number, string][] = [
        [1000, "M"],
        [900, "CM"],
        [500, "D"],
        [400, "CD"],
        [100, "C"],
        [90, "XC"],
        [50, "L"],
        [40, "XL"],
        [10, "X"],
        [9, "IX"],
        [5, "V"],
        [4, "IV"],
        [1, "I"],
    ];

    let result = "";

    for (const [value, symbol] of map) {
        while (num >= value) {
            result += symbol;
            num -= value;
        }
    }

    return result;
}

function romanToInt(s: string): number {
    const map: Record<string, number> = {
        I: 1,
        V: 5,
        X: 10,
        L: 50,
        C: 100,
        D: 500,
        M: 1000,
    };

    let total = 0;

    for (let i = 0; i < s.length; i++) {
        const current = map[s[i]];
        const next = map[s[i + 1]];

        if (next && current < next) {
            total -= current;
        } else {
            total += current;
        }
    }

    return total;
}

export default function No4() {
    const [number, setNumber] = useState(1989);
    const [roman, setRoman] = useState("MCMLXXXIX");

    return (
        <div style={{ width: "100%", overflowX: "auto", paddingLeft: "50px" }}>
            <h1>ข้อที่ 4</h1>
            <div style={{ marginTop: 1 }}>
                <div style={{ display: "flex", gap: "50px", paddingLeft: "20px" }}>
                    <div>
                        <label>Number :</label>
                        <input
                            type="number"
                            value={number}
                            onChange={(e) => setNumber(Number(e.target.value))}
                        />

                        <p>Number: {intToRoman(number)}</p>
                    </div>
                    <div>
                        <label>Roman :</label>
                        <input
                            type="text"
                            value={roman}
                            onChange={(e) => setRoman(e.target.value)}
                        />

                        <p>Number: {romanToInt(roman)}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}