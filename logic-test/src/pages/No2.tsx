function sortStrings(arr: string[]): string[] {
    return [...arr].sort((a, b) => {

        const prefixA = a.match(/^[A-Za-z]+/)?.[0] || "";
        const prefixB = b.match(/^[A-Za-z]+/)?.[0] || "";

        if (prefixA !== prefixB) {
            return prefixA.localeCompare(prefixB);
        }

        const numA = parseInt(a.match(/\d+/)?.[0] || "0");
        const numB = parseInt(b.match(/\d+/)?.[0] || "0");

        return numA - numB;
    });
}

export default function No2() {
    const data1 = ["TH19", "SG20", "TH2"];
    const data2 = ["TH10", "TH3Netflix", "TH1", "TH7"];

    return (
        <div style={{ width: "100%", overflowX: "auto", paddingLeft: "50px" }}>
            <h1>ข้อที่ 2</h1>
            <div style={{ marginTop: 1 }}>
                <div style={{ display: "flex", gap: "50px", paddingLeft: "20px" }}>
                    <h3>{`ชุดข้อมูลที่ 1 ( ${data1.join(", ")} )`}</h3>
                    <h3>{sortStrings(data1).join(", ")}</h3>
                </div>
            </div>
            <div style={{ marginTop: 2, marginBottom: 2 }}>____________________________________________________</div>
            <div style={{ marginBottom: 2 }}>
                <div style={{ display: "flex", gap: "50px", paddingLeft: "20px" }}>
                    <h3>{`ชุดข้อมูลที่ 2 ( ${data2.join(", ")} )`}</h3>
                    <h3>{sortStrings(data2).join(", ")}</h3>
                </div>
            </div>
        </div>
    )
}