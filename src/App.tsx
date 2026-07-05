import { Route, Routes } from "react-router-dom";
import CommanderPage from "./commande_page";
import HomePage from "./HomePage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/commander" element={<CommanderPage />} />
    </Routes>
  );
}
