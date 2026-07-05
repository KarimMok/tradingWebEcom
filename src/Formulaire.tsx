import { useState, useMemo, ChangeEvent, CSSProperties } from "react";
import WILAYAS, { Wilaya } from "./data/wilaya";
import COMMUNES, { Commune } from "./data/commune";

// 🔴 Remplace par ton URL Apps Script après déploiement
const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbx4tShuq2Fg8SVuS4mfHMvdYE_XpRWJo_raf2dq9s3FQ7GLtamB6FCjihwPazbfn9Ab/exec";

interface FormData {
  nom: string;
  telephone: string;
  wilaya: string; // num de la wilaya sélectionnée
  commune: string; // nom de la commune sélectionnée
  offre: string;
}

type Status = "idle" | "loading" | "success" | "error";

interface FormulaireProps {
  transparent?: boolean;
  offreParDefaut?: string;
  verrouillerOffre?: boolean;
}

const OFFRES = [
  { value: "", label: "اختيار العرض", disabled: true },
  { value: "📘 كتاب", label: "📘 كتاب" },
  { value: "🗃️ USB", label: "🗃️ USB" },
  { value: "💼 Pack", label: "💼 Pack" },
];

const getStyles = (transparent: boolean): Record<string, CSSProperties> => ({
  wrapper: {
    minHeight: transparent ? "auto" : "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: transparent
      ? "rgba(10, 15, 30, 0.70)"
      : "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
    padding: transparent ? "0" : "20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    position: "relative" as const,
  },
  card: {
    background: transparent ? "transparent" : "rgba(255,255,255,0.05)",
    backdropFilter: transparent ? "none" : "blur(16px)",
    border: transparent ? "none" : "1px solid rgba(255,255,255,0.1)",
    borderRadius: transparent ? 0 : "20px",
    padding: transparent ? "24px 20px" : "40px 32px",
    width: "100%",
    maxWidth: "420px",
    boxShadow: transparent ? "none" : "0 24px 48px rgba(0,0,0,0.4)",
    direction: "rtl",
  },
  title: {
    color: "#ffffff",
    fontSize: "22px",
    fontWeight: 700,
    textAlign: "center",
    marginBottom: "8px",
    textShadow: transparent ? "0 2px 12px rgba(0,0,0,0.8)" : "none",
  },
  subtitle: {
    color: "rgba(255,255,255,0.7)",
    fontSize: "13px",
    textAlign: "center",
    marginBottom: "28px",
    textShadow: transparent ? "0 1px 8px rgba(0,0,0,0.8)" : "none",
  },
  field: {
    marginBottom: "16px",
  },
  inputBase: {
    width: "100%",
    padding: "12px 16px",
    background: transparent ? "rgba(0,0,0,0.35)" : "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.25)",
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
    background: transparent ? "rgba(0,0,0,0.5)" : "#1a2744",
    border: "1px solid rgba(255,255,255,0.25)",
    borderRadius: "10px",
    color: "#ffffff",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box" as const,
    cursor: "pointer" as const,
    direction: "rtl" as const,
  },
  selectDisabled: {
    opacity: 0.5,
    cursor: "not-allowed" as const,
  },
  hint: {
    color: "rgba(255,255,255,0.5)",
    fontSize: "12px",
    marginTop: "4px",
    paddingRight: "4px",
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
    background: "rgba(34,197,94,0.2)",
    border: "1px solid rgba(34,197,94,0.4)",
    borderRadius: "10px",
    color: "#86efac",
    textAlign: "center" as const,
    fontSize: "14px",
  },
  errorBox: {
    marginTop: "16px",
    padding: "12px",
    background: "rgba(239,68,68,0.2)",
    border: "1px solid rgba(239,68,68,0.4)",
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
  // ── Styles du dialogue de confirmation ──
  overlay: {
    position: "fixed" as const,
    inset: 0,
    background: "rgba(0,0,0,0.65)",
    backdropFilter: "blur(4px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    padding: "20px",
  },
  modal: {
    background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: "18px",
    padding: "28px 24px",
    width: "100%",
    maxWidth: "360px",
    boxShadow: "0 24px 48px rgba(0,0,0,0.5)",
    direction: "rtl" as const,
    textAlign: "center" as const,
  },
  modalTitle: {
    color: "#ffffff",
    fontSize: "18px",
    fontWeight: 700,
    marginBottom: "10px",
  },
  modalText: {
    color: "rgba(255,255,255,0.75)",
    fontSize: "14px",
    marginBottom: "24px",
    lineHeight: 1.6,
  },
  modalRecap: {
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "10px",
    padding: "12px",
    marginBottom: "20px",
    fontSize: "13px",
    color: "rgba(255,255,255,0.9)",
    textAlign: "right" as const,
  },
  modalButtons: {
    display: "flex",
    gap: "12px",
  },
  modalBtnConfirm: {
    flex: 1,
    padding: "12px",
    background: "linear-gradient(135deg, #22c55e, #16a34a)",
    border: "none",
    borderRadius: "10px",
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: 700,
    cursor: "pointer" as const,
  },
  modalBtnCancel: {
    flex: 1,
    padding: "12px",
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "10px",
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: 700,
    cursor: "pointer" as const,
  },
});

export default function Formulaire({
  transparent = false,
  offreParDefaut = "",
  verrouillerOffre = false,
}: FormulaireProps) {
  const S = getStyles(transparent);

  const [formData, setFormData] = useState<FormData>({
    nom: "",
    telephone: "",
    wilaya: "",
    commune: "",
    offre: offreParDefaut,
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [showConfirm, setShowConfirm] = useState(false); // 👈 état du dialogue

  // 👇 communes filtrées selon la wilaya choisie (formData.wilaya = "num" de la wilaya)
  const communesDisponibles = useMemo<Commune[]>(() => {
    if (!formData.wilaya) return [];
    return COMMUNES.filter((c) => c.wilayaNum === formData.wilaya);
  }, [formData.wilaya]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    // 👇 Filtrage spécial pour le téléphone : digits uniquement, max 10
    if (name === "telephone") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setFormData((prev) => ({ ...prev, telephone: digitsOnly }));
      if (errors.telephone) {
        setErrors((prev) => ({ ...prev, telephone: "" }));
      }
      return;
    }

    // 👇 Quand on change de wilaya, on réinitialise la commune choisie
    if (name === "wilaya") {
      setFormData((prev) => ({ ...prev, wilaya: value, commune: "" }));
      setErrors((prev) => ({ ...prev, wilaya: "", commune: "" }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = (): boolean => {
    const errs: Partial<FormData> = {};
    if (!formData.nom.trim()) errs.nom = "الاسم الكامل مطلوب";

    if (!formData.telephone.trim()) {
      errs.telephone = "رقم الهاتف مطلوب";
    } else if (formData.telephone.length !== 10) {
      errs.telephone = "رقم الهاتف يجب أن يحتوي على 10 أرقام";
    }

    if (!formData.wilaya.trim()) errs.wilaya = "الولاية مطلوبة";
    if (!formData.commune.trim()) errs.commune = "البلدية مطلوبة";
    if (!formData.offre) errs.offre = "يرجى اختيار العرض";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // 👇 Étape 1 : clic sur "تأكيد الطلب" → valide puis ouvre le dialogue
  const handleSubmitClick = () => {
    if (!validate()) return;
    setShowConfirm(true);
  };

  // 👇 Étape 2 : clic sur "نعم" dans le dialogue → envoi réel
  const handleConfirm = async () => {
    setShowConfirm(false);
    setStatus("loading");
    try {
      const wilayaChoisie = WILAYAS.find((w) => w.num === formData.wilaya);
      await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          wilaya: wilayaChoisie ? wilayaChoisie.name : formData.wilaya,
        }),
      });
      setStatus("success");
      setFormData({
        nom: "",
        telephone: "",
        wilaya: "",
        commune: "",
        offre: offreParDefaut,
      });
    } catch {
      setStatus("error");
    }
  };

  const handleCancel = () => {
    setShowConfirm(false);
  };

  const isLoading = status === "loading";
  const wilayaSelectionnee = WILAYAS.find((w) => w.num === formData.wilaya);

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
              borderColor: errors.nom ? "#ef4444" : undefined,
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
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={10}
            value={formData.telephone}
            onChange={handleChange}
            style={{
              ...S.inputBase,
              borderColor: errors.telephone ? "#ef4444" : undefined,
            }}
          />
          {errors.telephone && <p style={S.fieldError}>{errors.telephone}</p>}
        </div>

        {/* الولاية */}
        <div style={S.field}>
          <select
            name="wilaya"
            value={formData.wilaya}
            onChange={handleChange}
            style={{
              ...S.selectBase,
              borderColor: errors.wilaya ? "#ef4444" : undefined,
            }}
          >
            <option value="" disabled>
              اختر الولاية
            </option>
            {WILAYAS.map((w: Wilaya) => (
              <option key={w.num} value={w.num}>
                {w.num} - {w.name}
              </option>
            ))}
          </select>
          {errors.wilaya && <p style={S.fieldError}>{errors.wilaya}</p>}
        </div>

        {/* البلدية (dépend de la wilaya sélectionnée) */}
        <div style={S.field}>
          <select
            name="commune"
            value={formData.commune}
            onChange={handleChange}
            disabled={!formData.wilaya}
            style={{
              ...S.selectBase,
              ...(!formData.wilaya ? S.selectDisabled : {}),
              borderColor: errors.commune ? "#ef4444" : undefined,
            }}
          >
            <option value="" disabled>
              {formData.wilaya ? "اختر البلدية" : "اختر الولاية أولاً"}
            </option>
            {communesDisponibles.map((c: Commune) => (
              <option key={c.num} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
          {errors.commune && <p style={S.fieldError}>{errors.commune}</p>}
          {formData.wilaya && communesDisponibles.length === 0 && (
            <p style={S.hint}>
              لا تتوفر قائمة بلديات لهذه الولاية حالياً
            </p>
          )}
        </div>

        {/* اختيار العرض */}
        <div style={S.field}>
          <select
            name="offre"
            value={formData.offre}
            onChange={handleChange}
            disabled={verrouillerOffre}
            style={{
              ...S.selectBase,
              borderColor: errors.offre ? "#ef4444" : undefined,
              opacity: verrouillerOffre ? 0.85 : 1,
              cursor: verrouillerOffre ? "not-allowed" : "pointer",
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
          onClick={handleSubmitClick}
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

      {/* ── Dialogue de confirmation ── */}
      {showConfirm && (
        <div style={S.overlay} onClick={handleCancel}>
          <div style={S.modal} onClick={(e) => e.stopPropagation()}>
            <h3 style={S.modalTitle}>تأكيد الطلب</h3>
            <p style={S.modalText}>هل أنت متأكد من إرسال هذا الطلب؟</p>

            <div style={S.modalRecap}>
              <div>👤 {formData.nom}</div>
              <div>📞 {formData.telephone}</div>
              <div>
                📍 {wilayaSelectionnee ? wilayaSelectionnee.name : ""} -{" "}
                {formData.commune}
              </div>
              <div>🛒 {formData.offre}</div>
            </div>

            <div style={S.modalButtons}>
              <button style={S.modalBtnConfirm} onClick={handleConfirm}>
                نعم
              </button>
              <button style={S.modalBtnCancel} onClick={handleCancel}>
                لا
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
