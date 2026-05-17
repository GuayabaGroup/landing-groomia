import type { CSSProperties, ReactNode } from "react";
import { Icon } from "./icons";

export const PhoneFrame = ({
  children,
  time = "9:41",
  width = 280,
}: {
  children: ReactNode;
  time?: string;
  width?: number;
}) => (
  <div className="phone" style={{ width }}>
    <div className="phone-screen">
      <div className="phone-status">
        <span>{time}</span>
        <span className="icons">
          <svg width="16" height="10" viewBox="0 0 16 10" fill="currentColor">
            <path d="M2 4l1-1 5 5 5-5 1 1-6 6z" opacity="0" />
            <circle cx="2" cy="8" r="1.2" />
            <circle cx="6" cy="8" r="1.2" />
            <circle cx="10" cy="8" r="1.2" />
            <circle cx="14" cy="8" r="1.2" />
          </svg>
          <svg width="14" height="10" viewBox="0 0 14 10" fill="currentColor">
            <path d="M7 1a8 8 0 0 1 6 2.5l-1.5 1.5a6 6 0 0 0-9 0L1 3.5A8 8 0 0 1 7 1zm0 4a4 4 0 0 1 3 1.3L8.5 7.8a2 2 0 0 0-3 0L4 6.3A4 4 0 0 1 7 5z" />
          </svg>
          <span className="battery" />
        </span>
      </div>
      <div style={{ height: "calc(100% - 36px)" }}>{children}</div>
    </div>
  </div>
);

type ChatMessage =
  | { day: string }
  | {
      from: "me" | "them";
      text: string;
      subtext?: string;
      time?: string;
      actions?: string[];
    };

export const ChatMock = ({
  name,
  status = "en línea",
  avatar,
  messages,
  contactColor,
}: {
  name: string;
  status?: string;
  avatar: ReactNode;
  messages: ChatMessage[];
  contactColor?: string;
}) => (
  <div className="chat">
    <div className="chat-header" style={{ background: contactColor || "var(--chat-header)" }}>
      <button
        type="button"
        style={{ background: "transparent", border: 0, color: "#fff", padding: 0, marginRight: 4 }}
      >
        <Icon.Arrow size={18} style={{ transform: "rotate(180deg)" }} />
      </button>
      <div className="chat-avatar">{avatar}</div>
      <div>
        <div className="chat-name">{name}</div>
        <div className="chat-status">{status}</div>
      </div>
    </div>
    <div className="chat-body">
      {messages.map((m, i) => {
        if ("day" in m) return <div key={i} className="chat-day">{m.day}</div>;
        const side = m.from === "me" ? "out" : "in";
        return (
          <div key={i} style={{ display: "contents" }}>
            <div className={`bubble ${side} ${m.actions ? "with-actions" : ""}`}>
              <div>{m.text}</div>
              {m.subtext && <div className="bubble-sub">{m.subtext}</div>}
              <span className="meta">
                {m.time}
                {m.from === "me" && <span className="check">✓✓</span>}
              </span>
            </div>
            {m.actions && (
              <div className={`bubble-actions ${side}`}>
                {m.actions.map((a, j) => (
                  <button key={j} type="button" className="bubble-action">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="9 14 4 9 9 4" />
                      <path d="M20 20v-7a4 4 0 0 0-4-4H4" />
                    </svg>
                    <span>{a}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  </div>
);

export const CalendarMock = () => (
  <div className="calendar-mock">
    <div className="cal-top">
      <div>
        <div className="cal-title">Jueves 14</div>
        <div className="cal-sub">7/12 turnos · 58%</div>
      </div>
      <div style={{ display: "flex", gap: 6 }}>
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--secondary)" }} />
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--primary)" }} />
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--accent)" }} />
      </div>
    </div>
    <div className="cal-grid">
      <div className="cal-hours">
        <span>9</span><span>10</span><span>11</span><span>12</span>
        <span>13</span><span>14</span><span>15</span><span>16</span>
      </div>
      <div className="cal-events">
        <div className="cal-event teal" style={{ top: 8, height: 40 }}>
          <strong>9:00 · Coco</strong>Corte completo · Mateo
        </div>
        <div className="cal-event" style={{ top: 56, height: 28 }}>
          <strong>10:30 · Luna</strong>Baño hidratación
        </div>
        <div className="cal-event lav" style={{ top: 92, height: 56 }}>
          <strong>11:30 · Rocco</strong>Paquete spa
        </div>
        <div className="cal-event teal" style={{ top: 156, height: 40, opacity: 0.95 }}>
          <strong>14:00 · Toby</strong>Corte completo · Mateo
        </div>
        <div className="cal-event" style={{ top: 204, height: 28 }}>
          <strong>15:30 · Bella</strong>Corte de uñas
        </div>
      </div>
    </div>
  </div>
);

export const BookingMock = () => (
  <div style={{ height: "100%", background: "linear-gradient(180deg, var(--bg-alt) 0%, #fff 40%)", padding: 14, fontFamily: "var(--font-body)" }}>
    <div style={{ textAlign: "center", marginBottom: 12 }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: "var(--primary)", letterSpacing: "0.08em" }}>MATEO PET STUDIO</div>
      <div style={{ fontSize: 13, color: "var(--text-soft)", marginTop: 3 }}>Reservá tu turno</div>
    </div>
    <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text)", margin: "8px 0 6px" }}>1 · Elegí tu servicio</div>
    {[
      { n: "Corte completo", d: "90 min", p: "$12.500", sel: true },
      { n: "Baño con hidratación", d: "60 min", p: "$8.500" },
      { n: "Paquete spa", d: "120 min", p: "$18.000" },
    ].map((s, i) => (
      <div
        key={i}
        style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          padding: "8px 10px", borderRadius: 8, marginBottom: 5,
          background: s.sel ? "rgba(63,196,196,0.12)" : "#fff",
          border: `1px solid ${s.sel ? "var(--secondary)" : "rgba(91,61,122,0.08)"}`,
          fontSize: 11,
        }}
      >
        <div>
          <div style={{ fontWeight: 600, color: "var(--text)" }}>{s.n}</div>
          <div style={{ color: "var(--text-soft)", fontSize: 10 }}>{s.d}</div>
        </div>
        <div style={{ fontWeight: 700, color: "var(--primary)" }}>{s.p}</div>
      </div>
    ))}
    <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text)", margin: "12px 0 6px" }}>2 · Elegí horario</div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 5 }}>
      {["10:30", "11:00", "14:00", "15:30", "16:00", "17:30"].map((t, i) => (
        <div
          key={i}
          style={{
            padding: "7px 0", textAlign: "center", borderRadius: 6,
            fontSize: 10, fontWeight: 600,
            background: t === "14:00" ? "var(--primary)" : "#fff",
            color: t === "14:00" ? "#fff" : "var(--text)",
            border: "1px solid rgba(91,61,122,0.1)",
          }}
        >
          {t}
        </div>
      ))}
    </div>
    <div style={{ marginTop: 12, padding: 10, background: "#fff", borderRadius: 8, border: "1px solid rgba(91,61,122,0.08)", fontSize: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", color: "var(--text-soft)" }}>
        <span>Total</span>
        <span style={{ fontWeight: 700, color: "var(--text)" }}>$12.500</span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
        <span style={{ color: "var(--primary)" }}>Seña a pagar ahora</span>
        <span style={{ fontWeight: 700, color: "var(--primary)" }}>$3.500</span>
      </div>
    </div>
    <button
      type="button"
      style={{
        width: "100%", marginTop: 10, padding: "10px", borderRadius: 8,
        background: "var(--primary)", color: "#fff", border: 0, fontWeight: 700, fontSize: 11,
      }}
    >
      Pagar seña y reservar →
    </button>
  </div>
);

export const PaymentMock = () => (
  <div style={{ height: "100%", background: "linear-gradient(180deg, #009ee3 0%, #007eb5 100%)", padding: 14, color: "#fff", fontFamily: "var(--font-body)" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
      <div style={{ width: 26, height: 26, borderRadius: "50%", background: "#fff", color: "#009ee3", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 14 }}>$</div>
      <div style={{ fontSize: 13, fontWeight: 700 }}>Pago seguro</div>
    </div>
    <div style={{ background: "#fff", color: "var(--text)", borderRadius: 12, padding: 14 }}>
      <div style={{ fontSize: 10, color: "var(--text-soft)", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700 }}>Reserva</div>
      <div style={{ fontSize: 13, fontWeight: 700, marginTop: 3 }}>Corte completo · Toby</div>
      <div style={{ fontSize: 11, color: "var(--text-soft)", marginTop: 2 }}>Jue 14 · 14:00 · con Mateo</div>
      <div style={{ height: 1, background: "var(--line)", margin: "12px 0" }} />
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, marginBottom: 4 }}>
        <span style={{ color: "var(--text-soft)" }}>Total servicio</span>
        <span style={{ color: "var(--text-soft)" }}>$12.500</span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
        <span style={{ fontWeight: 700 }}>Seña a pagar ahora</span>
        <span style={{ fontWeight: 700, color: "var(--primary)" }}>$3.500</span>
      </div>
      <div style={{ marginTop: 12, padding: 8, background: "var(--bg-alt)", borderRadius: 8, fontSize: 10, color: "var(--primary)", display: "flex", alignItems: "center", gap: 6 }}>
        <Icon.Lock size={12} /> Pago 100% seguro · Encriptado
      </div>
      <button
        type="button"
        style={{ width: "100%", marginTop: 12, padding: 10, background: "#009ee3", color: "#fff", border: 0, borderRadius: 8, fontWeight: 700, fontSize: 12 }}
      >
        Pagar seña $3.500
      </button>
      <div style={{ display: "flex", gap: 6, justifyContent: "center", marginTop: 10, fontSize: 9, color: "var(--text-soft)" }}>
        <span>Tarjeta</span>·<span>Saldo</span>·<span>Transferencia</span>
      </div>
    </div>
    <div style={{ textAlign: "center", marginTop: 12, fontSize: 10, opacity: 0.85 }}>
      Procesado por integración de pagos oficial
    </div>
  </div>
);

export const CRMMock = () => {
  const purple = "var(--primary)";
  const accentSoft = "rgba(184,160,208,0.35)";

  const StatCard = ({ icon, value, label, iconBg }: { icon: ReactNode; value: string; label: string; iconBg: string }) => (
    <div
      style={{
        flex: 1, background: "#fff", borderRadius: 14, padding: "10px 12px",
        boxShadow: "0 2px 8px rgba(91,61,122,0.05)",
        border: "1px solid rgba(91,61,122,0.04)",
      }}
    >
      <div
        style={{
          width: 22, height: 22, borderRadius: "50%", background: iconBg,
          color: purple, display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 11, marginBottom: 6,
        }}
      >
        {icon}
      </div>
      <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, color: "var(--text)", lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 9.5, color: "var(--text-soft)", marginTop: 4 }}>{label}</div>
    </div>
  );

  const HistoryItem = ({ date, time, service, groomer, status }: { date: string; time: string; service: string; groomer: string; status: string }) => (
    <div
      style={{
        background: "#fff", borderRadius: 12, padding: 10,
        boxShadow: "0 1px 4px rgba(91,61,122,0.04)",
        border: "1px solid rgba(91,61,122,0.04)",
        display: "flex", alignItems: "stretch", gap: 10,
      }}
    >
      <div
        style={{
          flex: "0 0 56px", display: "flex", flexDirection: "column", justifyContent: "center",
          borderRight: `3px solid ${accentSoft}`, paddingRight: 8,
        }}
      >
        <div style={{ fontSize: 10, fontWeight: 700, color: "var(--text)", lineHeight: 1.2 }}>{date}</div>
        <div style={{ fontSize: 9, color: "var(--text-soft)", marginTop: 1 }}>{time}</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text)" }}>{service}</div>
        <div style={{ fontSize: 10, color: "var(--text-soft)", marginTop: 1 }}>{groomer}</div>
        <div
          style={{
            display: "inline-flex", alignItems: "center", gap: 3, marginTop: 5,
            background: accentSoft, color: purple,
            padding: "2px 8px", borderRadius: 999, fontSize: 9, fontWeight: 600,
          }}
        >
          <span style={{ fontSize: 8 }}>◷</span>{status}
        </div>
      </div>
    </div>
  );

  return (
    <div
      style={{
        height: "100%", background: "#F6F2F8",
        fontFamily: "var(--font-body)", color: "var(--text)",
        display: "flex", flexDirection: "column", overflow: "hidden", position: "relative",
      }}
    >
      <div className="crm-scroll" style={{ flex: 1, overflowY: "auto", overflowX: "hidden" }}>
        <div style={{ padding: "14px 16px 6px", textAlign: "center" }}>
          <div
            style={{
              width: 58, height: 58, borderRadius: "50%", background: accentSoft,
              color: purple, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18,
            }}
          >
            MS
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, marginTop: 8, color: "var(--text)" }}>
            María Sánchez
          </div>
          <div style={{ fontSize: 11, color: "var(--text-soft)", marginTop: 2, display: "inline-flex", alignItems: "center", gap: 4 }}>
            <Icon.Phone size={10} /> 11 0000 0000
          </div>
          <div style={{ marginTop: 8 }}>
            <span
              style={{
                display: "inline-flex", alignItems: "center", gap: 5,
                background: "rgba(63,196,196,0.18)", color: "var(--secondary-700)",
                padding: "4px 11px", borderRadius: 999, fontSize: 10.5, fontWeight: 700,
              }}
            >
              <span style={{ fontSize: 9 }}>⟲</span>Recurrente
            </span>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: 14, padding: "12px 16px 14px" }}>
          {[
            { l: "Llamar", icon: <Icon.Phone size={14} />, bg: "rgba(184,160,208,0.32)" },
            { l: "WhatsApp", icon: <Icon.Whats size={14} />, bg: "rgba(63,196,196,0.25)", color: "var(--secondary-700)" },
            { l: "Agendar", icon: <Icon.Calendar size={14} />, bg: "rgba(184,160,208,0.32)" },
          ].map((a, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
              <div
                style={{
                  width: 36, height: 36, borderRadius: "50%", background: a.bg,
                  color: a.color || purple,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                {a.icon}
              </div>
              <span style={{ fontSize: 10, color: "var(--text)", fontWeight: 500 }}>{a.l}</span>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 8, padding: "0 14px" }}>
          <StatCard icon="✓" iconBg="rgba(63,196,196,0.18)" value="75%" label="Asistencia" />
          <StatCard icon="$" iconBg="rgba(184,160,208,0.35)" value="$9.366" label="Ticket promedio" />
        </div>

        <div
          style={{
            margin: "10px 14px 0", background: "#fff", borderRadius: 14, padding: "14px 14px 10px",
            boxShadow: "0 2px 8px rgba(91,61,122,0.05)", border: "1px solid rgba(91,61,122,0.04)",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 26, color: "var(--text)", lineHeight: 1 }}>12</div>
            <div style={{ fontSize: 10.5, color: "var(--text-soft)", marginTop: 4 }}>Total turnos</div>
          </div>
          <div style={{ height: 1, background: "rgba(91,61,122,0.08)", margin: "12px 0 10px" }} />

          {[
            { icon: "✓", label: "Completadas", value: "9", pct: "75%", color: "#2BA35F", barBg: "rgba(43,163,95,0.18)", bar: "#2BA35F", barW: 75 },
            { icon: "✕", label: "Canceladas", value: "2", pct: "17%", color: "#D94B5F", barBg: "rgba(217,75,95,0.18)", bar: "#D94B5F", barW: 17 },
            { icon: "!", label: "Ausencias", value: "1", pct: "8%", color: "#E0A100", barBg: "rgba(245,184,0,0.22)", bar: "#E0A100", barW: 8 },
          ].map((r, i) => (
            <div key={i} style={{ marginBottom: i < 2 ? 9 : 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span
                  style={{
                    width: 16, height: 16, borderRadius: "50%", background: r.barBg, color: r.color,
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    fontSize: 9, fontWeight: 800,
                  }}
                >
                  {r.icon}
                </span>
                <span style={{ flex: 1, fontSize: 11, color: "var(--text)" }}>{r.label}</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: r.color }}>{r.value}</span>
                <span style={{ fontSize: 9.5, color: "var(--text-soft)", minWidth: 24, textAlign: "right" }}>{r.pct}</span>
              </div>
              <div style={{ height: 3, background: "rgba(91,61,122,0.08)", borderRadius: 999, overflow: "hidden" }}>
                <div style={{ width: `${r.barW}%`, height: "100%", background: r.bar, borderRadius: 999 }} />
              </div>
            </div>
          ))}
          <div style={{ height: 1, background: "rgba(91,61,122,0.08)", margin: "10px 0 8px" }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 10, color: "var(--text-soft)" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
              <Icon.Calendar size={10} /> Cliente desde
            </span>
            <span style={{ fontWeight: 700, color: "var(--text)" }}>Mar 2024</span>
          </div>
        </div>

        <div style={{ padding: "14px 14px 0" }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, color: "var(--text)", marginBottom: 8 }}>Mascota</div>
          <div
            style={{
              background: "#fff", borderRadius: 14, padding: 12,
              boxShadow: "0 2px 8px rgba(91,61,122,0.05)", border: "1px solid rgba(91,61,122,0.04)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <div
                style={{
                  width: 32, height: 32, borderRadius: "50%", background: accentSoft,
                  color: purple, display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 14,
                }}
              >
                🐾
              </div>
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, color: "var(--text)", lineHeight: 1.1 }}>Toby</div>
                <div style={{ fontSize: 10, color: "var(--text-soft)", marginTop: 2 }}>Canino · Caniche</div>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 14px" }}>
              {[
                { l: "Peso", v: "6 kg" },
                { l: "Tamaño", v: "Pequeño" },
                { l: "Género", v: "Macho" },
                { l: "Color", v: "Blanco" },
                { l: "Edad", v: "4 años" },
              ].map((f, i) => (
                <div key={i}>
                  <div style={{ fontSize: 9.5, color: "var(--text-soft)" }}>{f.l}</div>
                  <div style={{ fontSize: 11.5, color: "var(--text)", fontWeight: 600, marginTop: 1 }}>{f.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ padding: "12px 14px 0" }}>
          <div
            style={{
              background: "#fff", borderRadius: 14, padding: "11px 12px",
              boxShadow: "0 2px 8px rgba(91,61,122,0.05)", border: "1px solid rgba(91,61,122,0.04)",
            }}
          >
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 12, color: "var(--text)", marginBottom: 4 }}>Notas</div>
            <div style={{ fontSize: 10.5, color: "var(--text-soft)", lineHeight: 1.45, display: "flex", gap: 6 }}>
              <span style={{ flexShrink: 0, color: purple, fontSize: 12 }}>📝</span>
              <span>Pata delicado por reciente operación, tener cuidado.</span>
            </div>
          </div>
        </div>

        <div style={{ padding: "14px 14px 14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, color: "var(--text)" }}>Historial de turnos</div>
            <div style={{ fontSize: 11, color: "var(--text-soft)" }}>12</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
            <HistoryItem date="15 may 2026" time="09:00 - 10:00" service="Corte completo" groomer="Mateo" status="Próximo" />
            <HistoryItem date="18 abr 2026" time="11:30 - 12:30" service="Baño hidratación" groomer="Mateo" status="Completado" />
            <HistoryItem date="22 mar 2026" time="14:00 - 16:00" service="Paquete spa" groomer="Mateo" status="Completado" />
          </div>
        </div>
      </div>
    </div>
  );
};

export const DashboardMock = () => {
  const purple = "var(--primary)";
  const purpleSofter = "rgba(184,160,208,0.18)";
  const peach = "linear-gradient(135deg, rgba(184,160,208,0.18) 0%, rgba(255,225,210,0.45) 100%)";

  const Card = ({ children, style }: { children: ReactNode; style?: CSSProperties }) => (
    <div
      style={{
        background: "#fff", borderRadius: 16, padding: 12,
        boxShadow: "0 2px 10px rgba(91,61,122,0.06)",
        border: "1px solid rgba(91,61,122,0.04)",
        ...style,
      }}
    >
      {children}
    </div>
  );

  return (
    <div
      style={{
        height: "100%", background: "#F6F2F8",
        fontFamily: "var(--font-body)", color: "var(--text)",
        display: "flex", flexDirection: "column", overflow: "hidden",
      }}
    >
      <div className="dash-scroll" style={{ flex: 1, overflowY: "auto", overflowX: "hidden", padding: "12px 12px 6px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <div
              style={{
                width: 28, height: 28, borderRadius: "50%", background: purple, color: "#fff",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: 700, fontSize: 12,
              }}
            >
              M
            </div>
            <span style={{ fontWeight: 600, fontSize: 13, color: "var(--text)" }}>Mateo Pet Studio</span>
            <span style={{ color: "var(--text-soft)", fontSize: 9 }}>▾</span>
          </div>
          <div
            style={{
              width: 26, height: 26, borderRadius: "50%", background: "#fff",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 2px 6px rgba(91,61,122,0.08)", color: "var(--text)", fontSize: 13,
            }}
          >
            🔔
          </div>
        </div>

        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 17, color: "var(--text)", lineHeight: 1.2, marginBottom: 10 }}>
          ¡Buenas tardes, Mateo!
        </div>

        <Card style={{ background: peach, padding: "12px 12px 10px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: "var(--text-soft)", letterSpacing: "0.08em" }}>PROGRESO DE HOY</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 3, marginTop: 2 }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 26, color: "var(--text)", lineHeight: 1 }}>7</span>
                <span style={{ fontSize: 13, color: "var(--text-soft)" }}>/ 12</span>
              </div>
              <div style={{ fontSize: 10, color: "var(--text-soft)", marginTop: 3 }}>58% Agenda de turnos</div>
            </div>
            <div
              style={{
                width: 30, height: 30, borderRadius: "50%", background: purple,
                color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 13, fontWeight: 800,
              }}
            >
              ✓
            </div>
          </div>

          <div style={{ height: 1, background: "rgba(91,61,122,0.10)", margin: "10px 0 9px" }} />

          <div style={{ fontSize: 9, fontWeight: 700, color: "var(--text-soft)", letterSpacing: "0.08em", marginBottom: 5 }}>SIGUIENTE TURNO</div>
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <div
              style={{
                display: "inline-flex", alignItems: "center", gap: 4,
                background: "rgba(255,255,255,0.7)", color: purple,
                padding: "4px 8px", borderRadius: 999, fontSize: 10, fontWeight: 700,
                whiteSpace: "nowrap",
              }}
            >
              <span style={{ fontSize: 9 }}>🕒</span>17:00 PM
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: 12, color: "var(--text)" }}>Milo</div>
              <div style={{ fontSize: 10, color: "var(--text-soft)" }}>Baño hidratación</div>
            </div>
            <span style={{ color: "var(--text-soft)", fontSize: 14 }}>›</span>
          </div>
        </Card>

        <div
          style={{
            marginTop: 12, padding: 4,
            background: "rgba(184,160,208,0.20)", borderRadius: 999,
            display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2,
          }}
        >
          {[
            { l: "Día", sel: true },
            { l: "Semana" },
            { l: "Mes" },
          ].map((t, i) => (
            <div
              key={i}
              style={{
                textAlign: "center", padding: "6px 0", borderRadius: 999,
                fontSize: 11, fontWeight: 700,
                background: t.sel ? "#fff" : "transparent",
                color: t.sel ? "var(--text)" : "var(--text-soft)",
                boxShadow: t.sel ? "0 1px 4px rgba(91,61,122,0.10)" : "none",
              }}
            >
              {t.l}
            </div>
          ))}
        </div>

        <Card style={{ marginTop: 10, background: "#FBF8FD", borderLeft: `3px solid ${purple}` }}>
          <div style={{ fontSize: 9, fontWeight: 700, color: "var(--text-soft)", letterSpacing: "0.08em" }}>INGRESO ESTIMADO</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 7, marginTop: 2 }}>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 24, color: "var(--text)", lineHeight: 1 }}>$184.500</span>
            <span style={{ fontSize: 10, fontWeight: 700, color: "#2BA35F" }}>↗ +18%</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, marginTop: 9, color: "var(--text-soft)", fontWeight: 600, letterSpacing: "0.04em" }}>
            <span>COMPLETADO</span>
            <span style={{ color: "var(--text)", fontWeight: 700 }}>$94.700</span>
          </div>
          <div style={{ height: 1, background: "rgba(91,61,122,0.08)", margin: "7px 0" }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 10, color: "var(--text-soft)", fontWeight: 600, letterSpacing: "0.04em" }}>
            <span>PENDIENTE <span style={{ color: "var(--text)", fontWeight: 700, marginLeft: 4 }}>$89.800</span></span>
            <span>CANCELADO <span style={{ color: "var(--text)", fontWeight: 700, marginLeft: 4 }}>$0</span></span>
          </div>
          <div style={{ height: 4, background: "rgba(91,61,122,0.10)", borderRadius: 999, marginTop: 9, overflow: "hidden" }}>
            <div style={{ width: "52%", height: "100%", background: purple, borderRadius: 999 }} />
          </div>
        </Card>

        <div style={{ marginTop: 10, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          <Card>
            <div style={{ fontSize: 9, fontWeight: 700, color: "var(--text-soft)", letterSpacing: "0.08em" }}>ASISTENCIA</div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22, color: "var(--text)", marginTop: 2, lineHeight: 1 }}>92%</div>
            <div style={{ height: 1, background: "rgba(91,61,122,0.08)", margin: "12px 0 6px" }} />
            <div style={{ fontSize: 9, color: "var(--text-soft)" }}>Alta estabilidad</div>
          </Card>
          <Card style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div
              style={{
                width: 54, height: 54, borderRadius: "50%",
                background: `conic-gradient(${purple} 0deg ${0.58 * 360}deg, ${purpleSofter} ${0.58 * 360}deg 360deg)`,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 42, height: 42, borderRadius: "50%", background: "#fff",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 12, color: "var(--text)",
                }}
              >
                7/12
              </div>
            </div>
            <div style={{ fontSize: 9, color: "var(--text-soft)", marginTop: 6 }}>58% Confirmado</div>
          </Card>
        </div>

        <Card style={{ marginTop: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontSize: 9, fontWeight: 700, color: "var(--text-soft)", letterSpacing: "0.08em" }}>OCUPACIÓN SEMANAL</span>
            <span style={{ fontSize: 10, color: "var(--text-soft)", fontWeight: 600 }}>Promedio 71%</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 5, marginTop: 9 }}>
            {[55, 70, 65, 85, 90, 60, 50].map((h, i) => (
              <div key={i} style={{ height: 36, background: purpleSofter, borderRadius: 6, position: "relative", overflow: "hidden" }}>
                <div
                  style={{
                    position: "absolute", left: 0, right: 0, bottom: 0,
                    height: `${h}%`,
                    background: i === 4 ? purple : "rgba(91,61,122,0.30)",
                    borderRadius: 6,
                  }}
                />
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 5, marginTop: 5, fontSize: 9, color: "var(--text-soft)", fontWeight: 600, textAlign: "center" }}>
            <span>L</span><span>M</span><span>M</span><span>J</span>
            <span style={{ color: purple, fontWeight: 700 }}>V</span><span>S</span><span>D</span>
          </div>
        </Card>

        <Card style={{ marginTop: 10, marginBottom: 4 }}>
          <div style={{ fontSize: 9, fontWeight: 700, color: "var(--text-soft)", letterSpacing: "0.08em", marginBottom: 9 }}>INSIGHTS DE CLIENTES</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
            {[
              { v: "4", l: "NUEVOS" },
              { v: "82%", l: "RETENCIÓN" },
              { v: "3", l: "SIN VOLVER" },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, color: purple, lineHeight: 1 }}>{s.v}</div>
                <div style={{ fontSize: 8.5, color: "var(--text-soft)", fontWeight: 600, letterSpacing: "0.06em", marginTop: 5 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div
        style={{
          height: 48, display: "grid", gridTemplateColumns: "repeat(5, 1fr)",
          background: "rgba(255,255,255,0.95)",
          borderTop: "1px solid rgba(91,61,122,0.06)",
          position: "relative", flexShrink: 0,
        }}
      >
        {[
          { icon: "⌂", label: "Inicio", active: true },
          { icon: "📅", label: "Calendario" },
          { icon: "💬", label: "Chat", center: true },
          { icon: "👥", label: "Clientes" },
          { icon: "⋯", label: "Más" },
        ].map((nav, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2, position: "relative" }}>
            {nav.center ? (
              <>
                <div
                  style={{
                    position: "absolute", top: -8, width: 34, height: 34, borderRadius: "50%",
                    background: "rgba(91,61,122,0.16)", color: purple,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13,
                  }}
                >
                  {nav.icon}
                </div>
                <div style={{ fontSize: 8.5, fontWeight: 500, color: "var(--text-soft)", marginTop: 22 }}>{nav.label}</div>
              </>
            ) : (
              <>
                <div style={{ fontSize: 14, color: nav.active ? purple : "var(--text-soft)" }}>{nav.icon}</div>
                <div style={{ fontSize: 8.5, fontWeight: nav.active ? 700 : 500, color: nav.active ? purple : "var(--text-soft)" }}>{nav.label}</div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export const AppCalendarMock = () => {
  const days: (number | null)[][] = [
    [null, null, null, null, 1, 2, 3],
    [4, 5, 6, 7, 8, 9, 10],
    [11, 12, 13, 14, 15, 16, 17],
    [18, 19, 20, 21, 22, 23, 24],
    [25, 26, 27, 28, 29, 30, 31],
  ];
  const turnos = [
    { from: "09:00", to: "10:00", initials: "TO", name: "Toby", service: "Corte completo", dur: "60 min", status: "confirmado", tag: "VIP" },
    { from: "11:30", to: "13:30", initials: "RO", name: "Rocco", service: "Paquete spa", dur: "120 min", status: "confirmado" as const, tag: undefined as string | undefined },
    { from: "15:30", to: "16:30", initials: "MI", name: "Milo", service: "Baño", dur: "60 min", status: "pendiente", tag: "Nuevo" },
  ];

  return (
    <div
      style={{
        height: "100%",
        background: "linear-gradient(180deg, #F8F5FA 0%, #F2EBF6 38%, #FDF2EE 100%)",
        fontFamily: "var(--font-body)",
        color: "var(--text)",
        display: "flex", flexDirection: "column",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div style={{ padding: "14px 16px 6px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 24, color: "var(--text)", letterSpacing: "-0.02em" }}>Calendario</div>
        <div
          style={{
            background: "rgba(184,160,208,0.45)", color: "var(--primary)",
            padding: "4px 12px", borderRadius: 999, fontSize: 12, fontWeight: 600,
          }}
        >
          Hoy
        </div>
      </div>

      <div
        style={{
          margin: "8px 12px 0",
          padding: "10px 10px 8px",
          background: "rgba(255,255,255,0.65)",
          border: "1px solid rgba(255,255,255,0.95)",
          borderRadius: 18,
          boxShadow: "0 4px 14px rgba(91,61,122,0.07)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 6px 6px" }}>
          <span style={{ width: 22, height: 22, borderRadius: "50%", background: "rgba(255,255,255,0.8)", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "var(--text-soft)", fontSize: 14, lineHeight: 1, fontWeight: 500 }}>‹</span>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 15, color: "var(--text)" }}>Mayo 2026</div>
          <span style={{ width: 22, height: 22, borderRadius: "50%", background: "rgba(255,255,255,0.8)", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "var(--text-soft)", fontSize: 14, lineHeight: 1, fontWeight: 500 }}>›</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", textAlign: "center", fontSize: 9, color: "var(--text-soft)", textTransform: "uppercase", fontWeight: 600, padding: "2px 0 3px", letterSpacing: "0.08em" }}>
          {["L", "M", "M", "J", "V", "S", "D"].map((d, i) => <div key={i}>{d}</div>)}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)" }}>
          {days.flat().map((d, i) => {
            const isToday = d === 14;
            const isSelected = d === 15;
            const isWeekend = (i % 7) >= 5;
            return (
              <div key={i} style={{ height: 26, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {d && (
                  <div
                    style={{
                      width: 22, height: 22, borderRadius: "50%",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 11, fontWeight: isSelected || isToday ? 700 : 500,
                      background: isSelected ? "var(--primary)" : "transparent",
                      color: isSelected ? "#fff" : isWeekend ? "var(--text-soft)" : "var(--text)",
                      border: isToday && !isSelected ? "1.5px solid var(--primary)" : "none",
                    }}
                  >
                    {d}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ padding: "12px 16px 6px", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, color: "var(--text)" }}>Viernes, 15 De Mayo</div>
        <div style={{ fontSize: 11, color: "var(--text-soft)" }}>3 turnos</div>
      </div>

      <div style={{ flex: 1, overflow: "hidden", padding: "0 12px 8px", display: "flex", flexDirection: "column", gap: 7 }}>
        {turnos.map((t, i) => {
          const ok = t.status === "confirmado";
          return (
            <div
              key={i}
              style={{
                background: "#fff",
                borderRadius: 14,
                padding: "10px 12px",
                display: "flex", alignItems: "stretch", gap: 11,
                boxShadow: "0 2px 6px rgba(91,61,122,0.07)",
                border: "1px solid rgba(91,61,122,0.04)",
                borderLeft: `4px solid ${ok ? "var(--secondary)" : "#f5b800"}`,
                position: "relative",
              }}
            >
              <div
                style={{
                  flex: "0 0 38px",
                  display: "flex", flexDirection: "column",
                  alignItems: "center", justifyContent: "center",
                  paddingRight: 9,
                  borderRight: "2px solid rgba(91,61,122,0.18)",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                <span style={{ fontSize: 12, fontWeight: 700, color: "var(--text)", lineHeight: 1.05 }}>{t.from}</span>
                <span style={{ fontSize: 10, color: "var(--text-soft)", lineHeight: 1, margin: "2px 0" }}>—</span>
                <span style={{ fontSize: 10, color: "var(--text-soft)", lineHeight: 1.05 }}>{t.to}</span>
              </div>

              <div
                style={{
                  flex: "0 0 32px", width: 32, height: 32, borderRadius: "50%",
                  background: "rgba(184,160,208,0.45)", color: "var(--primary)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontWeight: 700, fontSize: 11, alignSelf: "center",
                }}
              >
                {t.initials}
              </div>

              <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: 3 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 0 }}>
                  <span style={{ fontWeight: 700, fontSize: 13, color: "var(--text)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", minWidth: 0 }}>{t.name}</span>
                  {t.tag && (
                    <span
                      style={{
                        display: "inline-flex", alignItems: "center", gap: 2,
                        fontSize: 9, fontWeight: 700,
                        background: "rgba(89,141,255,0.14)",
                        color: "#3b6bd6",
                        padding: "2px 7px", borderRadius: 999,
                        whiteSpace: "nowrap", lineHeight: 1.2, flex: "0 0 auto",
                      }}
                    >
                      <span style={{ fontSize: 8 }}>★</span>{t.tag}
                    </span>
                  )}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "var(--text-soft)" }}>
                  <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t.service}</span>
                  <span style={{ width: 3, height: 3, borderRadius: "50%", background: "currentColor", flexShrink: 0 }} />
                  <span style={{ whiteSpace: "nowrap" }}>{t.dur}</span>
                </div>
              </div>

              <div style={{ alignSelf: "center", flexShrink: 0 }}>
                <span
                  title={ok ? "Confirmado" : "Pendiente"}
                  style={{
                    width: 22, height: 22, borderRadius: "50%",
                    background: ok ? "rgba(63,196,196,0.2)" : "rgba(245,184,0,0.22)",
                    color: ok ? "var(--secondary-700)" : "#a37100",
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    fontSize: 11, fontWeight: 800,
                  }}
                >
                  {ok ? "✓" : "○"}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute", right: 14, bottom: 60,
          width: 42, height: 42, borderRadius: "50%",
          background: "var(--primary)", color: "#fff",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 8px 20px rgba(91,61,122,0.45)",
          fontSize: 22, fontWeight: 300, lineHeight: 1,
        }}
      >
        +
      </div>

      <div
        style={{
          height: 50, display: "grid", gridTemplateColumns: "repeat(5, 1fr)",
          background: "rgba(255,255,255,0.95)",
          borderTop: "1px solid rgba(91,61,122,0.08)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          flexShrink: 0,
        }}
      >
        {[
          { icon: "⌂", label: "Inicio" },
          { icon: "📅", label: "Calendario", active: true },
          { icon: "💬", label: "Chat", center: true },
          { icon: "👥", label: "Clientes" },
          { icon: "⋯", label: "Más" },
        ].map((nav, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2, position: "relative" }}>
            {nav.center ? (
              <div
                style={{
                  position: "absolute", top: -10, width: 36, height: 36, borderRadius: "50%",
                  background: "rgba(91,61,122,0.18)", color: "var(--primary)",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14,
                }}
              >
                {nav.icon}
              </div>
            ) : (
              <div style={{ fontSize: 15, color: nav.active ? "var(--primary)" : "var(--text-soft)" }}>{nav.icon}</div>
            )}
            <div
              style={{
                fontSize: 9, fontWeight: nav.active ? 700 : 500,
                color: nav.active ? "var(--primary)" : "var(--text-soft)",
                marginTop: nav.center ? 20 : 0,
              }}
            >
              {nav.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const CustomerDataMock = () => {
  const brand = "#2BA3A3";
  const brandSoft = "rgba(63,196,196,0.14)";
  const cream = "#E8DFC9";
  const creamSoft = "#F2EBDA";

  const Label = ({ children }: { children: ReactNode }) => (
    <div
      style={{
        fontSize: 9, fontWeight: 700, color: brand,
        textTransform: "uppercase", letterSpacing: "0.1em",
        marginBottom: 5,
      }}
    >
      {children}
    </div>
  );

  const Field = ({ children, style }: { children: ReactNode; style?: CSSProperties }) => (
    <div
      style={{
        background: cream, borderRadius: 10,
        padding: "9px 11px", fontSize: 12,
        color: "var(--text)", fontWeight: 500,
        ...style,
      }}
    >
      {children}
    </div>
  );

  return (
    <div
      style={{
        height: "100%", background: "#F6EFE0",
        fontFamily: "var(--font-body)", color: "var(--text)",
        display: "flex", flexDirection: "column", overflow: "hidden",
        position: "relative",
      }}
    >
      <div
        style={{
          padding: "10px 14px 8px",
          display: "flex", alignItems: "center", gap: 6,
          borderBottom: "1px solid rgba(43,163,163,0.08)",
        }}
      >
        <div
          style={{
            width: 18, height: 18, borderRadius: "50%",
            background: brand, color: "#fff",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 10, fontWeight: 800,
          }}
        >
          M
        </div>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, color: brand }}>Mateo Pet Studio</span>
      </div>

      <div className="cust-data-scroll" style={{ flex: 1, overflowY: "auto", overflowX: "hidden", padding: "10px 14px 12px", position: "relative" }}>
        <div style={{ fontSize: 9, fontWeight: 700, color: "#C84B6E", letterSpacing: "0.12em" }}>PASO 4 DE 4</div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22, color: "var(--text)", lineHeight: 1.1, marginTop: 2 }}>Tus datos</div>
        <div style={{ fontSize: 10.5, color: "var(--text-soft)", marginTop: 3, marginBottom: 11 }}>
          Completá la información para finalizar tu reserva.
        </div>

        <Label>Nombre completo</Label>
        <Field>María Sánchez</Field>

        <div style={{ marginTop: 10 }}>
          <Label>Número de teléfono</Label>
          <div style={{ display: "flex", gap: 6 }}>
            <Field style={{ flex: "0 0 62px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 3 }}>
              <span>AR&nbsp;+54</span>
              <span style={{ color: "var(--text-soft)", fontSize: 9 }}>▾</span>
            </Field>
            <Field style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span>11 0000 0000</span>
              <span
                style={{
                  width: 13, height: 13, borderRadius: "50%", border: `1.5px solid ${brand}`,
                  color: brand, display: "inline-flex", alignItems: "center", justifyContent: "center",
                  fontSize: 8, fontWeight: 800,
                }}
              >
                ✓
              </span>
            </Field>
          </div>
        </div>

        <div style={{ marginTop: 12 }}>
          <Label>Datos de la mascota</Label>
          <div style={{ fontSize: 10, color: "var(--text-soft)", marginTop: -2, marginBottom: 6 }}>
            Seleccioná una mascota registrada o agregá una nueva.
          </div>
          <div
            style={{
              background: creamSoft, borderRadius: 12, padding: 10,
              border: "1px solid rgba(43,163,163,0.08)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: "var(--text)" }}>Mascota nueva #1</span>
              <span style={{ color: "var(--text-soft)", fontSize: 11 }}>×</span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <div>
                <div style={{ fontSize: 8.5, fontWeight: 700, color: brand, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>Nombre</div>
                <div style={{ background: cream, borderRadius: 8, padding: "6px 9px", fontSize: 11, fontWeight: 500 }}>Toby</div>
              </div>
              <div>
                <div style={{ fontSize: 8.5, fontWeight: 700, color: brand, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>Raza</div>
                <div style={{ background: cream, borderRadius: 8, padding: "6px 9px", fontSize: 11, fontWeight: 500 }}>Caniche</div>
              </div>
            </div>

            <div style={{ marginTop: 8 }}>
              <div style={{ fontSize: 8.5, fontWeight: 700, color: brand, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 5 }}>Tamaño</div>
              <div style={{ display: "flex", gap: 5 }}>
                {[
                  { l: "Pequeño", sel: true },
                  { l: "Mediano" },
                  { l: "Grande" },
                ].map((s, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1, textAlign: "center", padding: "6px 0", borderRadius: 999,
                      fontSize: 10, fontWeight: 700,
                      background: s.sel ? brand : cream,
                      color: s.sel ? "#fff" : "var(--text)",
                    }}
                  >
                    {s.l}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5 }}>
                <span style={{ fontSize: 8.5, fontWeight: 700, color: brand, textTransform: "uppercase", letterSpacing: "0.08em" }}>Notas adicionales</span>
                <span
                  style={{
                    fontSize: 8, fontWeight: 700, color: brand,
                    background: "rgba(43,163,163,0.12)", padding: "2px 7px", borderRadius: 999,
                    textTransform: "uppercase", letterSpacing: "0.08em",
                  }}
                >
                  Opcional
                </span>
              </div>
              <div style={{ fontSize: 9.5, color: "var(--text-soft)", marginBottom: 5, lineHeight: 1.4 }}>
                Contanos sobre el comportamiento o condiciones de salud que el profesional debería conocer.
              </div>
              <div
                style={{
                  background: cream, borderRadius: 8, padding: "7px 9px",
                  border: `1px solid ${brandSoft}`,
                  fontSize: 10.5, lineHeight: 1.45, color: "var(--text)", minHeight: 38,
                }}
              >
                Pata delicado por reciente operación, tener cuidado.
              </div>
            </div>

            <button
              type="button"
              style={{
                width: "100%", marginTop: 10, padding: "9px 0",
                borderRadius: 999, background: brand, color: "#fff", border: 0,
                fontSize: 10.5, fontWeight: 700, letterSpacing: "0.05em",
                display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 5,
              }}
            >
              <span
                style={{
                  width: 11, height: 11, borderRadius: "50%", background: "rgba(255,255,255,0.25)",
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  fontSize: 8, fontWeight: 800,
                }}
              >
                ✓
              </span>
              GUARDAR MASCOTA
            </button>
          </div>

          <button
            type="button"
            style={{
              width: "100%", marginTop: 9, padding: "9px 0",
              borderRadius: 999, background: "transparent",
              border: `1.5px dashed ${brand}`, color: brand,
              fontSize: 10.5, fontWeight: 600, letterSpacing: "0.02em",
            }}
          >
            + Agregar otra mascota
          </button>
        </div>
      </div>

      <div
        style={{
          marginTop: 8, padding: "9px 14px 10px",
          background: "rgba(232,223,201,0.92)",
          borderTop: "1px solid rgba(43,163,163,0.08)",
          boxShadow: "0 -10px 14px -8px rgba(91,61,122,0.18)",
          position: "relative", zIndex: 2,
        }}
      >
        <div style={{ fontSize: 8.5, color: "var(--text-soft)", letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 600 }}>
          1 servicio · Mateo
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 1 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: "var(--text)" }}>$12.500</span>
          <span style={{ fontSize: 10.5, color: brand, fontWeight: 600 }}>vie 15 may · 09:00</span>
        </div>
        <button
          type="button"
          style={{
            width: "100%", marginTop: 7, padding: "9px 0", borderRadius: 999,
            background: brand, color: "#fff", border: 0,
            fontSize: 11, fontWeight: 700, letterSpacing: "0.05em",
          }}
        >
          CONFIRMAR RESERVA
        </button>
      </div>
    </div>
  );
};
