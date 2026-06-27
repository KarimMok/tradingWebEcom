import { useState, ChangeEvent, CSSProperties } from "react";

// 🔴 Remplace par ton URL Apps Script après déploiement
const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycby5vjR1aKXFAbLdlbzBWQ2kvE--MaobWbvzGkJvvXxEEOBMKNKsgoFDjMLdMipLjAdD-w/exec";

interface FormData {
  nom: string;
  telephone: string;
  wilaya: string;
  offre: string;
}

type Status = "idle" | "loading" | "success" | "error";

const OFFRES = [
  { value: "", label: "اختيار العرض", disabled: true },
  { value: "📘 كتاب", label: "📘 كتاب" },
  { value: "💽 USB", label: "💽 USB" },
  { value: "💼 Pack", label: "💼 Pack" },
];

const S: Record<string, CSSProperties> = {
  wrapper: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background:
      "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
    padding: "20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  card: {
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(16px)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "20px",
    padding: "40px 32px",
    width: "100%",
    maxWidth: "420px",
    boxShadow: "0 24px 48px rgba(0,0,0,0.4)",
    direction: "rtl",
  },
  title: {
    color: "#ffffff",
    fontSize: "22px",
    fontWeight: 700,
    textAlign: "center",
    marginBottom: "8px",
  },
  subtitle: {
    color: "rgba(255,255,255,0.5)",
    fontSize: "13px",
    textAlign: "center",
    marginBottom: "28px",
  },
  field: {
    marginBottom: "16px",
  },
  inputBase: {
    width: "100%",
    padding: "12px 16px",
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: "10px",
    color: "#ffffff",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box" as const,
    direction: "rtl" as const,
  },
  selectBase: {
    width: "100%",
    padding: "12px 16px",
    background: "#1a2744",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: "10px",
    color: "#ffffff",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box" as const,
    cursor: "pointer" as const,
    direction: "rtl" as const,
  },
  btn: {
    width: "100%",
    padding: "14px",
    marginTop: "8px",
    background: "linear-gradient(135deg, #e94560, #c62a47)",
    border: "none",
    borderRadius: "10px",
    color: "#ffffff",
    fontSize: "16px",
    fontWeight: 700,
    cursor: "pointer" as const,
    letterSpacing: "0.5px",
  },
  btnDisabled: {
    opacity: 0.6,
    cursor: "not-allowed" as const,
  },
  successBox: {
    marginTop: "16px",
    padding: "12px",
    background: "rgba(34,197,94,0.15)",
    border: "1px solid rgba(34,197,94,0.3)",
    borderRadius: "10px",
    color: "#86efac",
    textAlign: "center" as const,
    fontSize: "14px",
  },
  errorBox: {
    marginTop: "16px",
    padding: "12px",
    background: "rgba(239,68,68,0.15)",
    border: "1px solid rgba(239,68,68,0.3)",
    borderRadius: "10px",
    color: "#fca5a5",
    textAlign: "center" as const,
    fontSize: "14px",
  },
  fieldError: {
    color: "#f87171",
    fontSize: "12px",
    marginTop: "4px",
    paddingRight: "4px",
  },
};

export default function Formulaire() {
  const [formData, setFormData] = useState<FormData>({
    nom: "",
    telephone: "",
    wilaya: "",
    offre: "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = (): boolean => {
    const errs: Partial<FormData> = {};
    if (!formData.nom.trim()) errs.nom = "الاسم الكامل مطلوب";
    if (!formData.telephone.trim()) errs.telephone = "رقم الهاتف مطلوب";
    else if (!/^[0-9+\s]{7,15}$/.test(formData.telephone.trim()))
      errs.telephone = "رقم الهاتف غير صحيح";
    if (!formData.wilaya.trim()) errs.wilaya = "الولاية مطلوبة";
    if (!formData.offre) errs.offre = "يرجى اختيار العرض";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setStatus("loading");
    try {
      await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      setStatus("success");
      setFormData({ nom: "", telephone: "", wilaya: "", offre: "" });
    } catch {
      setStatus("error");
    }
  };

  const isLoading = status === "loading";

  return (
    <div style={S.wrapper}>
      <div style={S.card}>
        <h2 style={S.title}>تأكيد الطلب</h2>
        <p style={S.subtitle}>يرجى ملء البيانات التالية لإتمام طلبك</p>

        {/* الاسم الكامل */}
        <div style={S.field}>
          <input
            name="nom"
            placeholder="الاسم الكامل"
            value={formData.nom}
            onChange={handleChange}
            style={{
              ...S.inputBase,
              borderColor: errors.nom ? "#ef4444" : "rgba(255,255,255,0.15)",
            }}
          />
          {errors.nom && <p style={S.fieldError}>{errors.nom}</p>}
        </div>

        {/* رقم الهاتف */}
        <div style={S.field}>
          <input
            name="telephone"
            placeholder="رقم الهاتف"
            type="tel"
            value={formData.telephone}
            onChange={handleChange}
            style={{
              ...S.inputBase,
              borderColor: errors.telephone
                ? "#ef4444"
                : "rgba(255,255,255,0.15)",
            }}
          />
          {errors.telephone && <p style={S.fieldError}>{errors.telephone}</p>}
        </div>

        {/* الولاية */}
        <div style={S.field}>
          <input
            name="wilaya"
            placeholder="الولاية"
            value={formData.wilaya}
            onChange={handleChange}
            style={{
              ...S.inputBase,
              borderColor: errors.wilaya ? "#ef4444" : "rgba(255,255,255,0.15)",
            }}
          />
          {errors.wilaya && <p style={S.fieldError}>{errors.wilaya}</p>}
        </div>

        {/* اختيار العرض */}
        <div style={S.field}>
          <select
            name="offre"
            value={formData.offre}
            onChange={handleChange}
            style={{
              ...S.selectBase,
              borderColor: errors.offre ? "#ef4444" : "rgba(255,255,255,0.15)",
            }}
          >
            {OFFRES.map((o) => (
              <option key={o.value} value={o.value} disabled={o.disabled}>
                {o.label}
              </option>
            ))}
          </select>
          {errors.offre && <p style={S.fieldError}>{errors.offre}</p>}
        </div>

        {/* زر الإرسال */}
        <button
          onClick={handleSubmit}
          disabled={isLoading}
          style={{ ...S.btn, ...(isLoading ? S.btnDisabled : {}) }}
        >
          {isLoading ? "⏳ جاري الإرسال..." : "✅ تأكيد الطلب"}
        </button>

        {status === "success" && (
          <div style={S.successBox}>
            ✅ تم إرسال طلبك بنجاح! سنتواصل معك قريباً.
          </div>
        )}
        {status === "error" && (
          <div style={S.errorBox}>
            ❌ حدث خطأ أثناء الإرسال. يرجى المحاولة مجدداً.
          </div>
        )}
      </div>
    </div>
  );
}
