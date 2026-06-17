import { Routes, Route } from "react-router";
import { Toaster } from "@/components/ui/sonner";
import Navigation from "@/components/Navigation";
import Home from "./pages/Home";
import GameDetail from "./pages/GameDetail";
import Library from "./pages/Library";
import Upload from "./pages/Upload";
import Community from "./pages/Community";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0D0D0D]">
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/game/:slug" element={<GameDetail />} />
        <Route path="/library" element={<Library />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/community" element={<Community />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#1A1A2E",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#fff",
          },
        }}
      />
    </div>
  );
}
