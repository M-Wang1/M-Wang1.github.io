import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Home from "@/pages/Home";
import Videos from "@/pages/Videos";
import Images from "@/pages/Images";
import Documents from "@/pages/Documents";
import Admin from "@/pages/Admin";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/videos" element={<Videos />} />
        <Route path="/images" element={<Images />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={
          <div className="min-h-screen pt-20 pb-12 flex items-center justify-center bg-[#0d1117]">
            <div className="text-center">
              <h1 className="font-mono text-4xl text-[#f85149] mb-4">404</h1>
              <p className="font-mono text-[#8b949e]">page not found</p>
              <a href="/" className="inline-block mt-4 text-sm text-[#58a6ff] hover:underline font-mono">
                {'>'} cd /home
              </a>
            </div>
          </div>
        } />
      </Routes>
    </Router>
  );
}
