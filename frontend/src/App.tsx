import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";

// One <Route> per page in src/pages; BrowserRouter already wraps this in main.tsx.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/tasks" element={<Home />} />
      <Route path="/daily" element={<Home />} />
      <Route path="/weekly" element={<Home />} />
      <Route path="/time-audit" element={<Home />} />
      <Route path="/distractions" element={<Home />} />
      <Route path="/review" element={<Home />} />
      <Route path="/settings" element={<Home />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}
