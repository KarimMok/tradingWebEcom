import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

import Formulaire from "./Formulaire";
// import Formulaire from "./Formulaire";
import pack from "../assets/pack.png";
import e_learn from "../assets/e-learn.jpeg";
// 👇 importe ici toutes les images utilisées dans tes offres (Book, usb, etc.)

// ─── Mapping offre → image ───────────────────────────────
const IMAGES_PAR_OFFRE: Record<string, string> = {
  "💼 Pack": pack,
  // "🗃️ USB": e_learn, // remplace par la vraie image USB si différente
  "💻 باقة تدريب أونلاين": e_learn,
  // "📘 كتاب": Book,
};

export default function CommanderPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  //const image = location.state?.image;
  const isMobile = window.innerWidth < 768;

  // 👇 récupère "offre" depuis l'URL, ex: /commander?offre=🗃️ USB
  const offreParDefaut = searchParams.get("offre") || "";
  const verrouillerOffre = !!offreParDefaut; // verrouille si une offre est passée
  // 👇 vérifie si l'offre sélectionnée est la formation en ligne
  const estFormationEnLigne = offreParDefaut === "💻 باقة تدريب أونلاين";
  const image = location.state?.image || IMAGES_PAR_OFFRE[offreParDefaut];

  return (
    <div
      style={{ minHeight: "100vh", position: "relative", overflow: "hidden" }}
    >
      {/* ── Fond dégradé sombre (visible seulement si pas mobile, ou en fallback) ── */}
      {!isMobile && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "linear-gradient(135deg, #0a0f1e 0%, #16213e 100%)",
          }}
        />
      )}

      {/* ── Image en background plein écran sur mobile ── */}
      {isMobile && (
        <>
          <img
            src={image}
            alt="photo"
            style={{
              position: "fixed",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              zIndex: 0,
            }}
          />
          {/* ── Voile sombre pour la lisibilité du formulaire ── */}
          <div
            style={{
              position: "fixed",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(10,15,30,0.35) 0%, rgba(10,15,30,0.75) 100%)",
              zIndex: 1,
            }}
          />
        </>
      )}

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
          justifyContent: isMobile ? "flex-end" : "space-around",
          padding: isMobile ? "80px 16px 40px" : "40px 60px",
          gap: "40px",
        }}
      >
        {/* ── Photo (uniquement en desktop, car en mobile elle est en background) ── */}
        {!isMobile && (
          <img
            src={image}
            alt="image"
            style={{
              width: "45%",
              maxHeight: "80vh",
              objectFit: "contain",
              borderRadius: "16px",
              filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.6))",
            }}
          />
        )}

        {/* ── Formulaire ── */}
        <div
          style={{
            background: isMobile ? "transparent" : "rgba(10, 15, 40, 0.65)",
            backdropFilter: isMobile ? "none" : "blur(24px)",
            WebkitBackdropFilter: isMobile ? "none" : "blur(24px)",
            border: isMobile ? "none" : "1px solid rgba(255,255,255,0.12)",
            borderRadius: isMobile ? 0 : "24px",
            width: "100%",
            maxWidth: "420px",
            boxShadow: isMobile
              ? "none"
              : "0 32px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)",
            overflow: "hidden",
          }}
        >
          <Formulaire
            transparent={isMobile}
            offreParDefaut={offreParDefaut}
            verrouillerOffre={verrouillerOffre}
          />
          {estFormationEnLigne && (
            <div
              dir="rtl"
              style={{
                padding: "20px 24px",
                color: "#fff",
                fontSize: "14px",
                lineHeight: "1.8",
                borderBottom: "1px solid rgba(255,255,255,0.12)",
                background: "rgba(6, 1, 1, 0.71)",
              }}
            >
              <p
                style={{
                  fontWeight: 700,
                  fontSize: "16px",
                  marginBottom: "10px",
                }}
              >
                Formation BK Trading LIVE
              </p>
              <p style={{ marginBottom: "10px" }}>
                احصل على باك متكامل يجمع بين التعلم النظري والتطبيقي 👇
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                <li>✔️ 📘 كتاب احترافي في التداول</li>
                <li>✔️ 🔐 QR Code خاص في ظهر الكتاب</li>
                <li>✔️ 💻 accès إلى Formation Google Meet Live</li>
                <li>✔️ 📲 دخول إلى Groupe Telegram privé</li>
                <li>✔️ 🎯 استراتيجيات حصرية + شرح مباشر</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
