import Book from "./book.jpg";
import Formulaire from "./fomulaire";

export default function App() {
  const phone = "213XXXXXXXXX";

  return (
    <div style={{ fontFamily: "Segoe UI", margin: 0, color: "#fff" }}>
      {/* ================= HERO ================= */}
      <div
        style={{
          height: "100vh",
          background:
            "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.9)), url('https://images.unsplash.com/photo-1642790106117-e829e14a795f?auto=format&fit=crop&w=1500&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "70px",
            color: "#D4AF37",
            letterSpacing: "3px",
          }}
        >
          BK TRADING
        </h1>

        <h2 style={{ fontSize: "28px", marginTop: "10px" }}>
          تعلم التداول من 0 إلى الاحتراف 📈
        </h2>

        <p style={{ maxWidth: "500px", opacity: 0.9 }}>
          كتاب + تكوين + متابعة كل ما تحتاجه للنجاح في عالم التداول
        </p>

        <button
          style={btnHero}
          onClick={() =>
            (window.location.href = `https://wa.me/${phone}?text=أريد معلومات`)
          }
        >
          ابدأ الآن 🚀
        </button>
      </div>

      {/* ================= OFFERS ================= */}
      <div
        style={{
          background: "#0b0b0b",
          padding: "70px 20px",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#D4AF37", fontSize: "32px" }}>العروض</h2>

        <div style={grid}>
          {/* BOOK */}
          <div style={card}>
            <img
              src={Book}
              alt="Livre de trading"
              style={{
                width: "100%",
                maxHeight: "250px",
                objectFit: "cover",
                borderRadius: "10px",
                marginBottom: "10px",
              }}
            />
            <h3>📘 كتاب التداول</h3>
            <p style={priceGreen}>4500 DA</p>
            <p>من 0 إلى الاحتراف</p>
            <button
              style={btn}
              onClick={() =>
                (window.location.href = `https://wa.me/${phone}?text=طلب كتاب التداول`)
              }
            >
              Commander
            </button>
          </div>

          {/* USB */}
          <div
            style={{
              ...card,
              border: "2px solid #D4AF37",
              transform: "scale(1.05)",
            }}
          >
            https://picsum.photos/400/250?2
            <h3>💽 Formation USB</h3>
            <p style={priceGold}>12000 DA</p>
            <p>استراتيجيات + متابعة</p>
            <button
              style={btn}
              onClick={() =>
                (window.location.href = `https://wa.me/${phone}?text=طلب Formation USB`)
              }
            >
              Commander
            </button>
          </div>

          {/* PACK */}
          <div style={card}>
            https://picsum.photos/400/250?3
            <h3>💼 Pack كامل</h3>
            <p style={priceBlue}>14900 DA</p>
            <p>كتاب + USB + Bonus 🎁</p>
            <button
              style={btn}
              onClick={() =>
                (window.location.href = `https://wa.me/${phone}?text=طلب Pack كامل`)
              }
            >
              Commander
            </button>
          </div>
        </div>
      </div>

      {/* ================= FORM ================= */}
      <div
        style={{
          background: "#000",
          padding: "60px 20px",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#D4AF37" }}>طلب سريع 📦</h2>
        <Formulaire />
        {/* <div style={form}>
          <input placeholder="الاسم الكامل" style={input} />
          <input placeholder="رقم الهاتف" style={input} />
          <input placeholder="الولاية" style={input} />

          <select style={input}>
            <option>اختيار العرض</option>
            <option>📘 كتاب</option>
            <option>💽 USB</option>
            <option>💼 Pack</option>
          </select>

          <button
            style={btnHero}
            onClick={() => alert("اتصل بنا عبر واتساب ✅")}
          >
            تأكيد الطلب
          </button>
        </div> */}
      </div>
    </div>
  );
}

/* ===== STYLES ===== */

const grid = {
  display: "flex",
  justifyContent: "center",
  gap: "20px",
  flexWrap: "wrap",
  marginTop: "20px",
} as const;

const card = {
  width: "320px",
  background: "#181818",
  padding: "20px",
  borderRadius: "15px",
  boxShadow: "0 0 20px rgba(0,0,0,0.5)",
};

const img = {
  width: "100%",
  borderRadius: "10px",
  marginBottom: "10px",
};

const btn = {
  background: "#D4AF37",
  color: "#000",
  padding: "12px",
  border: "none",
  width: "100%",
  marginTop: "10px",
  cursor: "pointer",
  borderRadius: "6px",
};

const btnHero = {
  background: "#D4AF37",
  padding: "15px 35px",
  border: "none",
  marginTop: "20px",
  cursor: "pointer",
  borderRadius: "8px",
  color: "#000",
};

const input = {
  padding: "12px",
  borderRadius: "8px",
  border: "none",
  width: "100%",
};

const form = {
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  maxWidth: "350px",
  margin: "auto",
};

const priceGreen = { color: "#00ff99" };
const priceGold = { color: "#D4AF37" };
const priceBlue = { color: "#00bfff" };
