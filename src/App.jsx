import { Routes, Route } from "react-router-dom";
import HomePage   from "./pages/HomePage";
import UpworkPage from "./pages/UpworkPage";

export default function App() {
  return (
    <Routes>
      <Route path="/"       element={<HomePage />} />
      <Route path="/upwork" element={<UpworkPage />} />
    </Routes>
  );
}
