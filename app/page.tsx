"use client";

import { useCallback, useEffect, useState } from "react";
import { Icon } from "../components/icons";
import {
  Benefits,
  Comparison,
  CTAFinal,
  CTAMid,
  FAQ,
  Features,
  Footer,
  Header,
  Hero,
  HowItWorks,
  Plans,
} from "../components/sections";

const Field = ({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) => (
  <label style={{ display: "block" }}>
    <span style={{ display: "block", fontSize: 13, color: "var(--text-soft)", fontWeight: 600, marginBottom: 6 }}>
      {label}
    </span>
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        width: "100%", height: 52, padding: "0 14px", borderRadius: 10,
        border: "1.5px solid var(--line)", fontSize: 16, fontFamily: "inherit",
        background: "#fff", color: "var(--text)", outline: "none",
        transition: "border-color 0.18s ease, box-shadow 0.18s ease",
      }}
      onFocus={(e) => {
        e.target.style.borderColor = "var(--primary)";
        e.target.style.boxShadow = "0 0 0 3px rgba(91,61,122,0.12)";
      }}
      onBlur={(e) => {
        e.target.style.borderColor = "var(--line)";
        e.target.style.boxShadow = "none";
      }}
    />
  </label>
);

const Modal = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", phone: "", salon: "", plan: "Profesional" });

  useEffect(() => {
    if (open) {
      setStep(1);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, background: "rgba(28, 18, 40, 0.66)", zIndex: 100,
        display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
        backdropFilter: "blur(4px)",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="card"
        style={{
          width: "100%", maxWidth: 480, padding: 24, position: "relative",
          animation: "pop 0.25s ease",
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          style={{
            position: "absolute", top: 12, right: 12, width: 36, height: 36, borderRadius: "50%",
            background: "var(--bg-alt)", border: 0, color: "var(--primary)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          <Icon.X size={16} />
        </button>
        {step === 1 && (
          <div>
            <span
              className="badge"
              style={{
                background: "rgba(63,196,196,0.15)",
                color: "var(--secondary-700)",
                borderColor: "rgba(63,196,196,0.3)",
              }}
            >
              <Icon.Gift size={14} /> Acceso libre · Beta
            </span>
            <h3 className="h2" style={{ marginTop: 12, fontSize: 24 }}>Empezá con Groomia gratis.</h3>
            <p className="lead" style={{ marginTop: 8, fontSize: 15 }}>
              Te creamos la cuenta y te llamamos para configurarla con vos.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>
              <Field label="Nombre y apellido" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="Camila Sosa" />
              <Field label="WhatsApp" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="+54 9 11 0000-0000" />
              <Field label="Nombre del negocio" value={form.salon} onChange={(v) => setForm({ ...form, salon: v })} placeholder="Mateo Pet Studio" />
            </div>
            <button
              type="button"
              className="btn btn-primary btn-full"
              style={{ marginTop: 20 }}
              onClick={() => setStep(2)}
            >
              Crear mi cuenta gratis <Icon.Arrow size={18} />
            </button>
            <p className="caption" style={{ marginTop: 12, textAlign: "center" }}>
              ✨ Sin tarjeta · 💳 Cancelás cuando quieras · 🤝 Onboarding 1 a 1
            </p>
          </div>
        )}
        {step === 2 && (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div
              style={{
                width: 72, height: 72, borderRadius: "50%",
                background: "rgba(63,196,196,0.18)", color: "var(--secondary-700)",
                margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center",
              }}
            >
              <Icon.Check size={36} />
            </div>
            <h3 className="h2" style={{ marginTop: 16, fontSize: 24 }}>
              ¡Listo, {form.name?.split(" ")[0] || "genial"}!
            </h3>
            <p className="lead" style={{ marginTop: 8 }}>
              Te enviamos el acceso a tu cuenta por WhatsApp. En las próximas 24 hs te llamamos para configurarla 1 a 1.
            </p>
            <button
              type="button"
              className="btn btn-primary btn-full"
              style={{ marginTop: 20 }}
              onClick={onClose}
            >
              Volver a la página
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const FloatCTA = ({ onCta }: { onCta: () => void }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const h = window.innerHeight;
      const footer = document.getElementById("footer");
      const ctaFinal = document.querySelector(".cta-final");
      let inHidden = false;
      [footer, ctaFinal].forEach((el) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.top < h - 60) inHidden = true;
      });
      setVisible(y > h && !inHidden);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`sticky-cta ${visible ? "visible" : ""}`}>
      <button type="button" className="btn btn-primary" onClick={onCta}>
        Probá Groomia gratis <Icon.Arrow size={18} />
      </button>
    </div>
  );
};

export default function Page() {
  const [modal, setModal] = useState(false);
  const onCta = useCallback(() => setModal(true), []);
  return (
    <>
      <Header onCta={onCta} />
      <Hero onCta={onCta} />
      <HowItWorks />
      <Benefits />
      <Features />
      <CTAMid onCta={onCta} />
      <Plans onCta={onCta} />
      <Comparison />
      <FAQ />
      <CTAFinal onCta={onCta} />
      <Footer onCta={onCta} />
      <FloatCTA onCta={onCta} />
      <Modal open={modal} onClose={() => setModal(false)} />
    </>
  );
}
