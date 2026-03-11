import { useState } from "react";

function autocomplete(search: string, items: string[], maxResult: number): string[] {
    const s = search.toLowerCase();

    const result = items
        .filter(item => item.toLowerCase().includes(s))
        .sort((a, b) => {
            const aLower = a.toLowerCase();
            const bLower = b.toLowerCase();

            const posA = aLower.indexOf(s);
            const posB = bLower.indexOf(s);

            const score = (pos: number, word: string) => {
                if (pos === 0) return 0; // ขึ้นต้น
                if (pos === word.length - s.length) return 2; // อยู่ท้าย
                return 1; // อยู่กลาง
            };

            return score(posA, aLower) - score(posB, bLower);
        });

    return result.slice(0, maxResult);
}

export default function No3() {
    const [search, setSearch] = useState("th");
    const [max, setMax] = useState(2);
    const data = ["Mother", "Think", "Worthy", "Apple", "Android"];
    const result = autocomplete(
        search,
        data,
        max
    );

    return (
        <div style={{ width: "100%", overflowX: "auto", paddingLeft: "50px" }}>
            <h1>ข้อที่ 3</h1>
            <div>
                <label>Search :</label>
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div>
                <label>Max Result :</label>
                <input
                    type="number"
                    value={max}
                    onChange={(e) => setMax(Number(e.target.value))}
                />
            </div>
            <div style={{ marginTop: 1 }}>
                <div style={{ display: "flex", gap: "50px", paddingLeft: "20px" }}>
                    <h3>ค้นหา</h3>
                    <h3>{search}</h3>
                </div>
                <div style={{ display: "flex", gap: "50px", paddingLeft: "20px" }}>
                    <h3>จากข้อมูล</h3>
                    <h3>{data.map(item => `"${item}"`).join(", ")}</h3>
                </div>
                <div style={{ display: "flex", gap: "50px", paddingLeft: "20px" }}>
                    <h3>จำนวนค่าสูงสุดที่ต้องการ</h3>
                    <h3>{max}</h3>
                </div>
                <div style={{ display: "flex", gap: "50px", paddingLeft: "20px" }}>
                    <h3>ผลลัพธ์</h3>
                    <h3>{result.map(item => `"${item}"`).join(", ")}</h3>
                </div>
            </div>
        </div>
    )
}