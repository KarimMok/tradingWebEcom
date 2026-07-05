import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import CommanderPage from "./commande_page";
import HomePage from "./HomePage";

export default function App() {
  const phone = "213XXXXXXXXX";
  const [showModal, setShowModal] = useState(false);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/commander" element={<CommanderPage />} />
    </Routes>
  );
}
