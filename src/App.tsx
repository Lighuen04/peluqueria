import { useState } from "react";
import PublicSite from "./pages/PublicSite";
import AdminPanel from "./pages/AdminPanel";

export default function App() {
  const [admin, setAdmin] = useState(false);

  return admin ? (
    <AdminPanel onExit={() => setAdmin(false)} />
  ) : (
    <PublicSite onAdmin={() => setAdmin(true)} />
  );
}