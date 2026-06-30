import { useNavigate } from "react-router-dom";
import Book from "./book.jpg";
import Formulaire from "./fomulaire";

// ─── Tokens — thème clair ───────────────────────────────────────
const C = {
  gold: "#B8860B",
  goldLight: "#D4AF37",
  goldDim: "rgba(184,134,11,0.12)",
  goldBorder: "rgba(184,134,11,0.25)",
  green: "#0a8a4e",
  blue: "#0077b6",
  bg: "#f5f4f0",
  bgSection: "#eeecea",
  surface: "#ffffff",
  surfaceDim: "rgba(255,255,255,0.7)",
  border: "rgba(0,0,0,0.08)",
  borderStrong: "rgba(0,0,0,0.13)",
  text: "#1a1a1a",
  muted: "#6b6b6b",
  hero: "#0f1a2e",
} as const;

const PHONE = "213XXXXXXXXX";

interface OfferCard {
  emoji: string;
  title: string;
  option: string;
  price: string;
  priceColor: string;
  desc: string;
  waText: string;
  featured?: boolean;
  isBook?: boolean;
}

const OFFERS: OfferCard[] = [
  {
    emoji: "📘",
    title: "كتاب التداول",
    option: "📘 كتاب",
    price: "4500 DA",
    priceColor: C.green,
    desc: "من 0 إلى الاحتراف",
    waText: "طلب كتاب التداول",
    isBook: true,
  },
  {
    emoji: "💽",
    title: "Formation USB",
    option: "💽 USB",
    price: "12000 DA",
    priceColor: C.gold,
    desc: "استراتيجيات + متابعة",
    waText: "طلب Formation USB",
    featured: true,
  },
  {
    emoji: "💼",
    title: "Pack كامل",
    option: "💼 Pack",
    price: "14900 DA",
    priceColor: C.blue,
    desc: "كتاب + USB + Bonus 🎁",
    waText: "طلب Pack كامل",
  },
];

const S = {
  goldBtn: {
    background: `linear-gradient(135deg, ${C.goldLight}, ${C.gold})`,
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    padding: "13px 20px",
    width: "100%",
    fontSize: "15px",
    fontWeight: 700,
    cursor: "pointer",
    marginTop: "16px",
    letterSpacing: "0.3px",
    boxShadow: "0 4px 14px rgba(184,134,11,0.3)",
  } as React.CSSProperties,

  sectionTitle: {
    color: C.gold,
    fontSize: "32px",
    fontWeight: 800,
    textAlign: "center" as const,
    marginBottom: "8px",
    letterSpacing: "1px",
  },

  sectionSub: {
    color: C.muted,
    textAlign: "center" as const,
    marginBottom: "48px",
    fontSize: "15px",
  },
};

function OfferCardItem({
  offer,
  onBook,
}: {
  offer: OfferCard;
  onBook: () => void;
}) {
  const handleClick = () => {
    if (offer.isBook) {
      onBook();
    } else {
      window.location.href = `https://wa.me/${PHONE}?text=${encodeURIComponent(
        offer.waText
      )}`;
    }
  };

  return (
    <div
      style={{
        background: C.surface,
        border: offer.featured
          ? `2px solid ${C.goldLight}`
          : `1px solid ${C.border}`,
        borderRadius: "20px",
        padding: "28px",
        width: "300px",
        flexShrink: 0,
        transform: offer.featured ? "scale(1.03)" : "scale(1)",
        boxShadow: offer.featured
          ? `0 8px 40px rgba(184,134,11,0.18)`
          : "0 4px 20px rgba(0,0,0,0.07)",
        position: "relative",
      }}
    >
      {offer.featured && (
        <div
          style={{
            position: "absolute",
            top: "-14px",
            left: "50%",
            transform: "translateX(-50%)",
            background: `linear-gradient(135deg, ${C.goldLight}, ${C.gold})`,
            color: "#fff",
            fontSize: "11px",
            fontWeight: 800,
            padding: "4px 14px",
            borderRadius: "20px",
            letterSpacing: "1px",
            whiteSpace: "nowrap",
          }}
        >
          ⭐ الأكثر طلباً
        </div>
      )}

      {offer.isBook ? (
        <img
          src={Book}
          alt="كتاب التداول"
          style={{
            width: "100%",
            height: "200px",
            objectFit: "cover",
            borderRadius: "12px",
            marginBottom: "16px",
            display: "block",
          }}
        />
      ) : (
        <div
          style={{
            width: "100%",
            height: "200px",
            background: C.goldDim,
            borderRadius: "12px",
            marginBottom: "16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "56px",
            border: `1px solid ${C.goldBorder}`,
          }}
        >
          {offer.emoji}
        </div>
      )}

      <h3
        style={{
          color: C.text,
          fontSize: "18px",
          fontWeight: 700,
          margin: "0 0 8px",
          direction: "rtl",
        }}
      >
        {offer.emoji} {offer.title}
      </h3>
      <p
        style={{
          color: offer.priceColor,
          fontSize: "22px",
          fontWeight: 800,
          margin: "0 0 6px",
        }}
      >
        {offer.price}
      </p>
      <p
        style={{
          color: C.muted,
          fontSize: "14px",
          margin: 0,
          direction: "rtl",
        }}
      >
        {offer.desc}
      </p>

      <button style={S.goldBtn} onClick={handleClick}>
        Commander →
      </button>
    </div>
  );
}

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        margin: 0,
        padding: 0,
        color: C.text,
        background: C.bg,
        direction: "rtl",
        width: "100%",
        overflowX: "hidden",
      }}
    >
      {/* ══════════════ HERO — fond sombre gardé pour l'impact ══════════════ */}
      <section
        style={{
          minHeight: "100vh",
          background: `linear-gradient(rgba(15,26,46,0.72), rgba(15,26,46,0.88)),
            url('https://images.unsplash.com/photo-1642790106117-e829e14a795f?auto=format&fit=crop&w=1500&q=80')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "40px 20px",
          margin: 0,
        }}
      >
        <div
          style={{
            background: C.goldDim,
            border: `1px solid ${C.goldBorder}`,
            borderRadius: "20px",
            padding: "6px 18px",
            fontSize: "13px",
            color: C.goldLight,
            marginBottom: "24px",
            letterSpacing: "1px",
          }}
        >
          🇩🇿 منصة التداول الأولى في الجزائر
        </div>

        <h1
          style={{
            fontSize: "clamp(42px, 8vw, 80px)",
            color: C.goldLight,
            letterSpacing: "4px",
            fontWeight: 900,
            margin: "0 0 12px",
            lineHeight: 1.1,
          }}
        >
          BK TRADING
        </h1>

        <h2
          style={{
            fontSize: "clamp(18px, 3vw, 26px)",
            fontWeight: 400,
            color: "#fff",
            margin: "0 0 16px",
            opacity: 0.9,
          }}
        >
          تعلم التداول من 0 إلى الاحتراف 📈
        </h2>

        <p
          style={{
            maxWidth: "480px",
            color: "rgba(255,255,255,0.65)",
            lineHeight: 1.7,
            fontSize: "16px",
            margin: "0 0 36px",
          }}
        >
          كتاب + تكوين + متابعة — كل ما تحتاجه للنجاح في عالم التداول
        </p>

        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <button
            style={{
              background: `linear-gradient(135deg, ${C.goldLight}, ${C.gold})`,
              color: "#fff",
              padding: "14px 36px",
              border: "none",
              borderRadius: "12px",
              fontSize: "16px",
              fontWeight: 700,
              cursor: "pointer",
              boxShadow: "0 4px 20px rgba(184,134,11,0.35)",
            }}
            onClick={() =>
              (window.location.href = `https://wa.me/${PHONE}?text=${encodeURIComponent(
                "أريد معلومات"
              )}`)
            }
          >
            ابدأ الآن 🚀
          </button>

          <button
            style={{
              background: "rgba(255,255,255,0.1)",
              color: "#fff",
              padding: "14px 36px",
              border: "1px solid rgba(255,255,255,0.25)",
              borderRadius: "12px",
              fontSize: "16px",
              fontWeight: 600,
              cursor: "pointer",
              backdropFilter: "blur(10px)",
            }}
            onClick={() =>
              document
                .getElementById("offers")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            اكتشف العروض ↓
          </button>
        </div>

        <div
          style={{
            display: "flex",
            gap: "40px",
            marginTop: "64px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {[
            { val: "+500", label: "طالب" },
            { val: "3", label: "عروض حصرية" },
            { val: "100%", label: "ضمان التعلم" },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: 800,
                  color: C.goldLight,
                }}
              >
                {s.val}
              </div>
              <div
                style={{
                  fontSize: "13px",
                  color: "rgba(255,255,255,0.5)",
                  marginTop: "4px",
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════ OFFERS ══════════════ */}
      <section
        id="offers"
        style={{ background: C.bgSection, padding: "80px 20px" }}
      >
        <h2 style={S.sectionTitle}>العروض</h2>
        <p style={S.sectionSub}>اختر العرض المناسب لمستواك وهدفك</p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "24px",
            flexWrap: "wrap",
          }}
        >
          {OFFERS.map((offer) => (
            <OfferCardItem
              key={offer.title}
              offer={offer}
              onBook={() =>
                navigate("/commander?offre=" + encodeURIComponent(offer.option))
              }
            />
          ))}
        </div>
      </section>

      {/* ══════════════ QUICK ORDER ══════════════ */}
      <section
        style={{
          background: C.bg,
          padding: "80px 20px",
          borderTop: `1px solid ${C.border}`,
        }}
      >
        <h2 style={S.sectionTitle}>طلب سريع 📦</h2>
        <p style={S.sectionSub}>املأ البيانات وسنتواصل معك في أقرب وقت</p>

        <div
          style={{
            maxWidth: "480px",
            margin: "0 auto",
            background: C.surface,
            border: `1px solid ${C.border}`,
            borderRadius: "24px",
            overflow: "hidden",
            boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
          }}
        >
          <Formulaire />
        </div>
      </section>

      {/* ══════════════ FOOTER ══════════════ */}
      <footer
        style={{
          background: C.hero,
          borderTop: `1px solid ${C.border}`,
          padding: "24px 20px",
          textAlign: "center",
          color: "rgba(255,255,255,0.4)",
          fontSize: "13px",
        }}
      >
        © 2025 BK Trading — جميع الحقوق محفوظة
      </footer>
    </div>
  );
}
