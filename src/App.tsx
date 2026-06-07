import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import Diary from "@/pages/Diary";
import Daily from "@/pages/Daily";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/diary" element={<Diary />} />
        <Route path="/daily" element={<Daily />} />
      </Routes>
    </Router>
  );
}
