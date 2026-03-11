import { Link } from "react-router-dom";

export default function Navbar() {
    const navStyle = {
        display: "flex",
        gap: "12px",
        padding: "15px",
        background: "#1f2937",
    };

    const btnStyle = {
        padding: "8px 16px",
        background: "#3b82f6",
        color: "white",
        textDecoration: "none",
        borderRadius: "6px",
        fontWeight: "500",
    };

    return (
        <nav style={navStyle}>
            <Link style={btnStyle} to="/">หน้าแรก</Link>
            <Link style={btnStyle} to="/No1">ข้อที่ 1</Link>
            <Link style={btnStyle} to="/No2">ข้อที่ 2</Link>
            <Link style={btnStyle} to="/No3">ข้อที่ 3</Link>
            <Link style={btnStyle} to="/No4">ข้อที่ 4</Link>
            <Link style={btnStyle} to="/No5">ข้อที่ 5</Link>
            <Link style={btnStyle} to="/No6">ข้อที่ 6</Link>
        </nav>
    );
}