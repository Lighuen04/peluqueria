import { useLayoutEffect } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router";
import AdminPanel from "./pages/AdminPanel";
import PublicSite from "./pages/PublicSite";

export default function App() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useLayoutEffect(() => {
    // Al montar una página, el destino del fragmento puede no haber existido
    // cuando el navegador intentó desplazar la página.
    const anchor = document.getElementById(window.location.hash.slice(1));
    if (anchor) {
      anchor.scrollIntoView({ behavior: "instant" });
    } else {
      document.documentElement.scrollTo?.({ top: 0, behavior: "instant" });
    }
  }, [pathname]);

  return (
    <Routes>
      <Route path="/" element={<PublicSite onAdmin={() => navigate("/admin")} />} />
      <Route path="/admin" element={<AdminPanel onExit={() => navigate("/")} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
