function isValidParentheses(str: string): boolean {
    const stack: string[] = [];

    const map: Record<string, string> = {
        ")": "(",
        "]": "[",
        "}": "{",
    };

    for (const char of str) {
        if (["(", "[", "{"].includes(char)) {
            stack.push(char);
        } else {
            const last = stack.pop();
            if (last !== map[char]) return false;
        }
    }

    return stack.length === 0;
}

function generateStrings(data: string[], maxLength: number) {
    const results: string[] = [];

    function backtrack(current: string, length: number) {
        if (current.length === length) {
            results.push(current);
            return;
        }

        for (const char of data) {
            backtrack(current + char, length);
        }
    }

    for (let i = 1; i <= maxLength; i++) {
        backtrack("", i);
    }

    return results;
}

export default function No1() {
    const data = ["(", "[", "{", "}", "]", ")"];

    const strings = generateStrings(data, 4);

    const results = strings.map((s) => ({
        text: s,
        result: isValidParentheses(s),
    }));

    const chunkArray = (arr: any[], size: number) => {
        const result = [];
        for (let i = 0; i < arr.length; i += size) {
            result.push(arr.slice(i, i + size));
        }
        return result;
    };

    const trueResults = results.filter((item) => item.result);
    const columnstrue = chunkArray(trueResults, 10);

    const falseResults = results.filter((item) => !item.result);
    const columnsfalse = chunkArray(falseResults, 10);

    return (
        <div style={{ width: "100%", overflowX: "auto", padding: "50px" }}>
            <h1>ข้อที่ 1</h1>

            <div style={{ display: "flex", gap: "50px", minWidth: "800px" }}>
                <div>
                    <h3>รูปแบบวงเล็บที่ถูก : {trueResults.length}</h3>
                    <div style={{ display: "flex", gap: "15px", borderRight: "2px solid white", paddingRight: "10px", width: "200px" }}>
                        {columnstrue.map((col, colIndex) => (
                            <div key={colIndex}>
                                {col.map((item, index) => (
                                    <div key={index} style={{ textAlign: "center", border: "1px solid black", padding: "10px" }}>
                                        <p>{item.text}</p>
                                        <hr />
                                        <p>{item.result.toString()}</p>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
                <div>
                    <h3>รูปแบบวงเล็บที่ผิด : {falseResults.length}</h3>
                    <div style={{ display: "flex", gap: "15px" }}>
                        {columnsfalse.map((col, colIndex) => (
                            <div key={colIndex}>
                                {col.map((item, index) => (
                                    <div key={index} style={{ textAlign: "center", border: "1px solid black", padding: "10px" }}>
                                        <p>{item.text}</p>
                                        <hr />
                                        <p>{item.result.toString()}</p>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}