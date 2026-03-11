import { useState } from "react";

function sortDescNumber(num: number): number {
    return Number(
        num
            .toString()
            .split("")
            .sort((a, b) => Number(b) - Number(a))
            .join("")
    );
}

export default function No5() {
    const [number, setNumber] = useState("3008");

    return (
        <div style={{ width: "100%", overflowX: "auto", paddingLeft: "50px" }}>
            <h1>ข้อที่ 5</h1>
            <div style={{ marginTop: 1 }}>
                <div style={{ display: "flex", gap: "50px", paddingLeft: "20px" }}>
                    <div>
                        <label>Number :</label>
                        <input
                            type="text"
                            value={number}
                            onChange={(e) => setNumber(e.target.value)}
                        />

                        <p>Number: {sortDescNumber(Number(number))}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}