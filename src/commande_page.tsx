import { useNavigate } from "react-router-dom";
import Book from "./book.jpg";
import Formulaire from "./fomulaire";

export default function CommanderPage() {
  const navigate = useNavigate();
  const isMobile = window.innerWidth < 768;

  return (
    <div
      style={{ minHeight: "100vh", position: "relative", overflow: "hidden" }}
    >
      {/* ── Fond dégradé sombre ── */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: "linear-gradient(135deg, #0a0f1e 0%, #16213e 100%)",
        }}
      />

      {/* ── Bouton retour ── */}
      <button
        onClick={() => navigate(-1)}
        style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          background: "rgba(255,255,255,0.12)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255,255,255,0.2)",
          borderRadius: "12px",
          color: "#fff",
          padding: "10px 18px",
          cursor: "pointer",
          zIndex: 100,
          fontSize: "14px",
          fontWeight: 600,
          letterSpacing: "0.5px",
          display: "flex",
          alignItems: "center",
          gap: "6px",
        }}
      >
        رجوع ←
      </button>

      {/* ── Contenu en row ── */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          minHeight: "100vh",
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          alignItems: "center",
          justifyContent: "space-around",
          padding: isMobile ? "80px 16px 40px" : "40px 60px",
          gap: "40px",
        }}
      >
        {/* ── Photo ── */}
        <img
          src={Book}
          alt="كتاب التداول"
          style={{
            width: isMobile ? "100%" : "45%",
            maxHeight: "80vh",
            objectFit: "contain",
            borderRadius: "16px",
            filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.6))",
          }}
        />

        {/* ── Formulaire ── */}
        <div
          style={{
            background: "rgba(10, 15, 40, 0.65)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "24px",
            width: "100%",
            maxWidth: "420px",
            boxShadow:
              "0 32px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)",
            overflow: "hidden",
          }}
        >
          <Formulaire />
        </div>
      </div>
    </div>
  );
}
