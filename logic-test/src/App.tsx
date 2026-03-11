import { BrowserRouter, Routes, Route } from "react-router-dom";
import No1 from "./pages/No1";
import No2 from "./pages/No2";
import No3 from "./pages/No3";
import No4 from "./pages/No4";
import No5 from "./pages/No5";
import No6 from "./pages/No6";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";


function App() {
  return (
    <BrowserRouter>
      <div style={{ background: "#1f2937", color: "white", minHeight: "100vh", width: "100vw" }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/No1" element={<No1 />} />
          <Route path="/No2" element={<No2 />} />
          <Route path="/No3" element={<No3 />} />
          <Route path="/No4" element={<No4 />} />
          <Route path="/No5" element={<No5 />} />
          <Route path="/No6" element={<No6 />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;