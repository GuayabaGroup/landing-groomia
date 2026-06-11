"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { Icon } from "./icons";
import {
  AppCalendarMock,
  ChatMock,
  CRMMock,
  CustomerDataMock,
  DashboardMock,
  PhoneFrame,
} from "./mockups";

export const PawsPattern = () => {
  const tile = 260;
  return (
    <svg width="100%" height="100%" style={{ opacity: 0.22 }}>
      <defs>
        <symbol id="paw-print" viewBox="0 0 24 24">
          <g fill="#B8A0D0">
            <ellipse cx="6" cy="9" rx="1.8" ry="2.4" />
            <ellipse cx="10" cy="6.5" rx="1.8" ry="2.4" />
            <ellipse cx="14" cy="6.5" rx="1.8" ry="2.4" />
            <ellipse cx="18" cy="9" rx="1.8" ry="2.4" />
            <path d="M12 11.5c-3.2 0-5.5 2.6-5.5 5 0 1.7 1.4 2.7 3 2.7 1.1 0 1.6-.6 2.5-.6s1.4.6 2.5.6c1.6 0 3-1 3-2.7 0-2.4-2.3-5-5.5-5z" />
          </g>
        </symbol>
        <pattern id="paws-tile" width={tile} height={tile} patternUnits="userSpaceOnUse">
          <g transform={`rotate(-18 ${tile * 0.3} ${tile * 0.32})`}>
            <use href="#paw-print" x={tile * 0.3 - 18} y={tile * 0.32 - 18} width="36" height="36" />
          </g>
          <g transform={`rotate(22 ${tile * 0.72} ${tile * 0.74})`}>
            <use href="#paw-print" x={tile * 0.72 - 18} y={tile * 0.74 - 18} width="36" height="36" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#paws-tile)" />
    </svg>
  );
};

export const Header = ({ onCta }: { onCta: () => void }) => (
  <header className="site-header">
    <div className="container row">
      <a href="#top" className="logo-wrap" aria-label="Groomia">
        <Image src="/groomia_logo.png" alt="Groomia" width={120} height={32} priority />
      </a>
      <nav className="nav-desktop" aria-label="Principal">
        <a href="#como-funciona">Cómo funciona</a>
        <a href="#beneficios">Beneficios</a>
        <a href="#planes">Planes</a>
        <a href="#preguntas">Preguntas</a>
      </nav>
      <div className="header-cta-mobile">
        <button type="button" className="btn btn-primary btn-compact" onClick={onCta}>
          Probar gratis
        </button>
      </div>
      <div className="header-cta-desktop">
        <a href="#login" style={{ color: "var(--text-soft)", fontWeight: 500, fontSize: 15 }}>
          Iniciar sesión
        </a>
        <button type="button" className="btn btn-primary btn-compact" onClick={onCta}>
          Probá Groomia gratis →
        </button>
      </div>
    </div>
  </header>
);

const HeroVisual = () => (
  <div className="hero-visual-stack">
    <div className="hv-phone hv-back">
      <PhoneFrame width={320}>
        <AppCalendarMock />
      </PhoneFrame>
    </div>
    <div className="hv-phone hv-front">
      <PhoneFrame width={240}>
        <ChatMock
          name="Asistente IA Groomia"
          avatar={<Icon.Sparkle size={18} style={{ color: "var(--secondary)" }} />}
          messages={[
            { day: "Hoy" },
            { from: "me", text: "¿Cuántos turnos tengo el viernes?", time: "9:38" },
            {
              from: "them",
              text: "Tenés 3 turnos el viernes 15/05:\n\n• 09:00 — Toby (corte completo)\n• 11:30 — Rocco (paquete spa)\n• 15:30 — Milo (baño)\n\nOcupación: 45%.",
              time: "9:38",
            },
          ]}
        />
      </PhoneFrame>
    </div>
  </div>
);

export const Hero = ({ onCta }: { onCta: () => void }) => (
  <section className="hero" id="top">
    <div className="paws-bg" aria-hidden="true">
      <PawsPattern />
    </div>
    <div className="container" style={{ position: "relative", zIndex: 1 }}>
      <div className="hero-grid">
        <div>
          <span className="badge"><Icon.Paw size={14} /> Acceso libre · Plan de lanzamiento</span>
          <h1 className="h1" style={{ marginTop: 16 }}>
            Hecho para groomers. Tu agenda y tus avisos llegan{" "}
            <span className="accent">por WhatsApp</span>, sin escribir un mensaje.
          </h1>
          <p className="lead" style={{ marginTop: 16, maxWidth: 560 }}>
            La primera plataforma diseñada desde cero para peluquerías caninas. Tus clientes reservan desde un link, los recordatorios se mandan solos, y tenés la ficha de cada perro a un click.
          </p>
          <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 12 }}>
            <button type="button" className="btn btn-primary btn-full" style={{ maxWidth: 380 }} onClick={onCta}>
              Probá Groomia gratis <Icon.Arrow size={18} />
            </button>
            <ul className="fine-list" style={{ marginTop: 4 }}>
              <li><Icon.Sparkle size={14} style={{ color: "var(--secondary-700)" }} /> Acceso libre</li>
              <li><Icon.Card size={14} style={{ color: "var(--secondary-700)" }} /> Sin tarjeta</li>
            </ul>
          </div>
        </div>
        <div className="hero-visual">
          <HeroVisual />
        </div>
      </div>
    </div>
  </section>
);

export const HowItWorks = () => (
  <section className="section" id="como-funciona">
    <div className="container">
      <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto" }}>
        <span className="eyebrow">Cómo funciona</span>
        <h2 className="h2" style={{ marginTop: 8 }}>En 5 minutos tu agenda está trabajando sola.</h2>
        <p className="lead" style={{ marginTop: 12, fontStyle: "italic" }}>
          Configurás una vez. Trabaja por vos para siempre.
        </p>
      </div>
      <div className="steps-grid">
        {[
          { n: "01", t: "Cargás tus servicios y horarios", d: "Cortes, baños, paquetes, duración real, precios. Te guiamos paso a paso." },
          { n: "02", t: "Compartís tu link de reservas", d: "Lo pegás en Instagram o WhatsApp Business. Tus clientes reservan, 24/7." },
          { n: "03", t: "Recibís todo por WhatsApp", d: "Confirmaciones, recordatorios y avisos automáticos. Para vos y para tus clientes." },
        ].map((s, i, arr) => (
          <div key={i} className="step-row">
            <div className="step-number-col">
              <div className="step-num">{s.n}</div>
              {i < arr.length - 1 && <div className="step-connector" aria-hidden="true" />}
            </div>
            <div className="step-text">
              <h3 className="h3" style={{ marginBottom: 6 }}>{s.t}</h3>
              <p className="lead">{s.d}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const BenefitChats01 = () => (
  <div className="benefit-01-chats">
    <div className="b01-phone b01-client">
      <PhoneFrame width={232} time="18:30">
        <ChatMock
          name="Mateo Pet Studio"
          avatar="🐾"
          status="cuenta verificada"
          messages={[
            { day: "Jueves 14 may" },
            {
              from: "them",
              text: "¡Hola María! Te recordamos que mañana traés a Toby:\n\n📅  Vie 15/05 · 09:00\n✂️  Corte completo\n📍  Mateo Pet Studio",
              subtext: "Gestioná tu turno con los botones",
              time: "18:30",
              actions: ["Confirmar", "Reagendar", "Cancelar cita"],
            },
            { from: "me", text: "Confirmar", time: "18:32" },
          ]}
        />
      </PhoneFrame>
    </div>
    <div className="b01-phone b01-owner">
      <PhoneFrame width={232} time="18:32">
        <ChatMock
          name="Asistente IA Groomia"
          avatar={<Icon.Sparkle size={18} style={{ color: "var(--secondary)" }} />}
          status="responde al instante"
          messages={[
            { day: "Jueves 14 may" },
            { from: "them", text: "✅ María confirmó el turno de Toby.\n\n📅 Mañana vie 15/05 · 09:00\n✂️ Corte completo", time: "18:32" },
            { from: "me", text: "¿Cuántos confirmados tengo mañana?", time: "18:33" },
            { from: "them", text: "Tenés 2 de 3 confirmados para el viernes. Falta Milo (15:30).", time: "18:33" },
          ]}
        />
      </PhoneFrame>
    </div>
  </div>
);

const BenefitBlock = ({
  n,
  title,
  body,
  eyebrow,
  visual,
  reverse,
  star,
}: {
  n: string;
  title: string;
  body: string;
  eyebrow: string;
  visual: ReactNode;
  reverse?: boolean;
  star?: boolean;
}) => (
  <div className={`benefit ${reverse ? "reverse" : ""}`}>
    <div className="benefit-visual">{visual}</div>
    <div className="benefit-text">
      <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, color: "var(--secondary-700)", letterSpacing: "0.12em" }}>
          BLOQUE {n}
        </span>
        {star && <span style={{ color: "var(--secondary-700)" }}>⭐</span>}
      </div>
      <div className="eyebrow" style={{ color: "var(--primary)" }}>{eyebrow}</div>
      <h3 className="h2" style={{ marginTop: 8, fontSize: 24 }}>{title}</h3>
      <p className="lead" style={{ marginTop: 12 }}>{body}</p>
    </div>
  </div>
);

export const Benefits = () => (
  <section className="section alt-bg" id="beneficios">
    <div className="container">
      <div style={{ textAlign: "center", maxWidth: 720, margin: "0 auto" }}>
        <span className="eyebrow">Beneficios</span>
        <h2 className="h2" style={{ marginTop: 8 }}>Problemas reales. Soluciones que ves en pantalla.</h2>
      </div>

      <BenefitBlock
        n="01"
        star
        title="Tus clientes y vos, siempre al tanto. Sin que muevas un dedo."
        body="Confirmación cuando reservan. Recordatorio 24 hs antes. Recordatorio 2 hs antes. Aviso si reprogramás. «Gracias por venir» después del corte. Todo automático, todo por WhatsApp."
        eyebrow="Notificaciones por WhatsApp"
        visual={<BenefitChats01 />}
      />

      <BenefitBlock
        n="02"
        reverse
        title="Tu agenda se llena sola, con la cara de tu peluquería."
        body="Tus clientes abren tu link, cargan sus datos y los de su perro una sola vez, y reservan en segundos. Nada de mensajes cruzados, nada de dobles turnos. La pantalla de reservas usa los colores de tu marca: cada groomer tiene su propio look, no una app genérica."
        eyebrow="Reservas 24/7 con tu marca"
        visual={<PhoneFrame width={260}><CustomerDataMock /></PhoneFrame>}
      />

      <BenefitBlock
        n="03"
        title="Todo tu negocio en una sola pantalla."
        body="Ingreso del día estimado, completado y pendiente. Asistencia, confirmados y ocupación de la semana. Insights de clientes nuevos, retención y los que no volvieron. Datos reales, en vivo — no más planillas ni cálculos a mano."
        eyebrow="Dashboard del negocio"
        visual={<PhoneFrame width={260}><DashboardMock /></PhoneFrame>}
      />

      <BenefitBlock
        n="04"
        reverse
        title="Toda la historia del cliente y del perro, en una pantalla."
        body="Historial de turnos completados, cancelados y ausencias. Gasto total, ticket promedio, servicios favoritos. Notas con alergias y particularidades. Acciones rápidas: llamar, mandar WhatsApp, agendar."
        eyebrow="Ficha completa del cliente"
        visual={<PhoneFrame width={260}><CRMMock /></PhoneFrame>}
      />

      <BenefitBlock
        n="05"
        title="Te informa. No agenda."
        body="Le preguntás «¿cuántos turnos tengo hoy?», «¿cuánto facturé esta semana?», «¿quién viene a las 4?» y te responde al instante. Tus clientes también pueden consultarle por sus turnos. El asistente no toma reservas. A propósito. Las reservas se hacen siempre por el link de la agenda para evitar dobles agendamientos."
        eyebrow="Asistente de IA por WhatsApp"
        visual={
          <PhoneFrame width={260}>
            <ChatMock
              name="Asistente IA Groomia"
              avatar={<Icon.Sparkle size={18} style={{ color: "var(--secondary)" }} />}
              status="responde al instante"
              messages={[
                { day: "Hoy" },
                { from: "me", text: "¿Cuántos turnos tengo mañana?", time: "8:42" },
                { from: "them", text: "Mañana tenés 8 turnos: 4 cortes completos, 3 baños y 1 paquete spa. El primero a las 9:00 con Coco (caniche).", time: "8:42" },
                { from: "me", text: "¿Cuánto facturé esta semana?", time: "8:43" },
                { from: "them", text: "Esta semana facturaste $94.700 con 11 turnos completados. 18% más que la semana pasada.", time: "8:43" },
              ]}
            />
          </PhoneFrame>
        }
      />
    </div>
  </section>
);

export const Features = () => {
  const items = [
    { i: <Icon.Calendar />, t: "Agenda 24/7 con link público", d: "Tus clientes reservan sin escribirte." },
    { i: <Icon.Chat />, t: "Notificaciones por WhatsApp", d: "Confirmaciones, recordatorios y avisos automáticos." },
    { i: <Icon.Wallet />, t: "Cobro de seña", d: "MercadoPago oficial. Monto o porcentaje configurable." },
    { i: <Icon.Spark />, t: "Asistente de IA por WhatsApp", d: "Te informa. No agenda — para evitar dobles turnos." },
    { i: <Icon.Chart />, t: "Dashboard del negocio", d: "Ingresos, asistencia, ocupación, clientes inactivos. Datos reales, no planillas." },
    { i: <Icon.Paw />, t: "Ficha completa del cliente", d: "Historial, gasto, notas, acciones rápidas." },
    { i: <Icon.Users />, t: "Múltiples groomers", d: "Agenda compartida del equipo." },
    { i: <Icon.List />, t: "Catálogo de servicios", d: "Precio, duración y groomer asignado." },
  ];
  return (
    <section className="section" id="features">
      <div className="container">
        <div style={{ textAlign: "center", maxWidth: 760, margin: "0 auto" }}>
          <span className="eyebrow">Funcionalidades</span>
          <h2 className="h2" style={{ marginTop: 8 }}>
            Todo lo que necesita una peluquería canina que quiere dejar de improvisar.
          </h2>
        </div>
        <div className="feat-grid" style={{ marginTop: 40 }}>
          {items.map((it, i) => (
            <div key={i} className="feat">
              <div className="feat-icon">{it.i}</div>
              <div>
                <h3>{it.t}</h3>
                <p>{it.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const CTAMid = ({ onCta }: { onCta: () => void }) => (
  <section className="section dark-bg" style={{ position: "relative", overflow: "hidden" }}>
    <div className="paws-bg" aria-hidden="true" style={{ opacity: 0.4 }}>
      <PawsPattern />
    </div>
    <div className="container" style={{ position: "relative", textAlign: "center", maxWidth: 820 }}>
      <h2 className="h2">¿Te imaginás abrir tu agenda y ver el día listo, sin haber escrito un mensaje?</h2>
      <p className="lead" style={{ marginTop: 16, color: "rgba(255,255,255,0.85)" }}>
        Probá Groomia con acceso libre. Si no te suma, no pagás nada.
      </p>
      <button type="button" className="btn btn-secondary" style={{ marginTop: 24, minWidth: 280 }} onClick={onCta}>
        Empezar prueba gratis <Icon.Arrow size={18} />
      </button>
      <ul className="fine-list" style={{ justifyContent: "center", marginTop: 24, color: "rgba(255,255,255,0.85)" }}>
        <li><Icon.Paw size={14} /> Acceso libre · Sin compromiso</li>
        <li><Icon.Card size={14} /> Sin tarjeta para empezar</li>
        <li><Icon.Handshake size={14} /> Acompañamiento 1 a 1</li>
        <li><Icon.Check size={14} /> Cancelás cuando quieras</li>
      </ul>
    </div>
  </section>
);

export const Plans = ({ onCta }: { onCta: () => void }) => {
  const plans = [
    {
      name: "Inicial",
      price: "Gratis",
      priceSub: "para siempre",
      tag: "Sin tarjeta. Sin permanencia.",
      cta: "Empezar gratis →",
      secondary: true,
      features: [
        "1 groomer",
        "Agenda con link público de reservas",
        "Hasta 30 turnos por mes",
        "Recordatorio por WhatsApp manual",
        "Catálogo de servicios básico",
      ],
    },
    {
      name: "Profesional",
      price: "US$ 10",
      priceSub: "/mes",
      tag: "🎁 Liberado por lanzamiento",
      cta: "Activar ahora →",
      features: [
        "Todo lo del Inicial",
        "Turnos ilimitados",
        "Notificaciones WhatsApp automáticas",
        "Cobro de seña con MercadoPago",
        "Asistente de IA por WhatsApp",
        "Ficha completa del cliente",
      ],
    },
    {
      name: "Peluquería",
      price: "US$ 25",
      priceSub: "/mes",
      tag: "🎁 Liberado por lanzamiento",
      cta: "Activar ahora →",
      featured: true,
      flag: "⭐ Más elegido",
      features: [
        "Todo lo del Profesional",
        "Hasta 5 groomers",
        "Agenda compartida del equipo",
        "Dashboard avanzado",
        "Soporte prioritario por WhatsApp",
      ],
    },
    {
      name: "Estudio",
      price: "US$ 40",
      priceSub: "/mes",
      tag: "🎁 Liberado por lanzamiento",
      cta: "Activar ahora →",
      features: [
        "Todo lo de Peluquería",
        "Groomers ilimitados",
        "Múltiples sucursales",
        "Reportes financieros completos",
        "Onboarding 1 a 1 con el equipo",
        "Soporte humano en menos de 24 hs",
      ],
    },
  ];
  return (
    <section className="section" id="planes">
      <div className="container">
        <div style={{ textAlign: "center", maxWidth: 720, margin: "0 auto" }}>
          <span className="eyebrow">Planes</span>
          <h2 className="h2" style={{ marginTop: 8 }}>Elegí el plan que se ajusta a tu peluquería.</h2>
          <p className="lead" style={{ marginTop: 12 }}>
            Durante el lanzamiento, todos los planes están liberados sin costo mientras estamos en beta.
          </p>
          <div
            style={{
              marginTop: 20, display: "inline-flex", gap: 10, alignItems: "center",
              background: "var(--bg-alt)", border: "1.5px solid var(--secondary)",
              color: "var(--primary)", padding: "12px 18px", borderRadius: 999, fontSize: 14, fontWeight: 600,
              maxWidth: "100%", textAlign: "left",
            }}
          >
            <Icon.Gift size={18} style={{ flex: "0 0 18px", color: "var(--secondary-700)" }} />
            <span>
              <strong>Acceso liberado por lanzamiento</strong> · Todos los planes pagos quedan en $0 mientras estamos en beta.
            </span>
          </div>
        </div>

        <div className="plans-grid" style={{ marginTop: 48 }}>
          {plans.map((p, i) => (
            <div key={i} className={`plan-card ${p.featured ? "featured" : ""}`}>
              {p.flag && <span className="plan-flag">{p.flag}</span>}
              <div>
                <div className="plan-name">{p.name}</div>
                <div style={{ marginTop: 8, display: "flex", alignItems: "baseline", gap: 6 }}>
                  <span className="plan-price">{p.price}</span>
                  <small className="plan-price">
                    <span style={{ fontSize: 14, fontWeight: 500, color: "var(--text-soft)" }}>{p.priceSub}</span>
                  </small>
                </div>
                <div
                  className="plan-tag"
                  style={{
                    marginTop: 6,
                    color: p.featured ? "var(--secondary-700)" : "var(--text-soft)",
                    fontWeight: p.featured ? 600 : 400,
                  }}
                >
                  {p.tag}
                </div>
              </div>
              <ul className="plan-features">
                {p.features.map((f, j) => (
                  <li key={j}>
                    <Icon.Check size={14} />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className={`btn btn-full ${p.secondary ? "btn-outline" : "btn-primary"}`}
                onClick={onCta}
              >
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Comparison = () => {
  const rows = [
    "Especializada en peluquerías caninas",
    "Link de reservas 24/7",
    "Notificaciones por WhatsApp automáticas",
    "Cobro de seña automático",
    "Ficha histórica del perro y dueño",
    "Coordina varios groomers",
    "Asistente de IA que responde tus dudas",
    "Soporte que entiende el rubro",
  ];
  const data: string[][] = [
    ["✓", "✗", "✗"],
    ["✓", "✓", "✗"],
    ["✓", "✗", "✗"],
    ["✓", "⚪", "✗"],
    ["✓", "✗", "⚪"],
    ["✓", "⚪", "✗"],
    ["✓", "✗", "✗"],
    ["✓", "✗", "—"],
  ];
  const Cell = ({ v }: { v: string }) => {
    if (v === "✓") return <Icon.Check size={20} style={{ color: "var(--secondary-700)" }} />;
    if (v === "✗") return <Icon.X size={18} style={{ color: "var(--text-soft)" }} />;
    if (v === "⚪") return <span style={{ display: "inline-block", width: 10, height: 10, borderRadius: "50%", background: "var(--accent)" }} />;
    return <span style={{ color: "var(--text-soft)" }}>—</span>;
  };
  return (
    <section className="section alt-bg" id="comparativa">
      <div className="container">
        <div style={{ textAlign: "center", maxWidth: 720, margin: "0 auto" }}>
          <span className="eyebrow">Comparativa</span>
          <h2 className="h2" style={{ marginTop: 8 }}>¿Por qué elegir Groomia?</h2>
          <p className="lead" style={{ marginTop: 12 }}>Comparalo vos mismo con las alternativas más comunes.</p>
        </div>

        <div style={{ marginTop: 40, overflowX: "auto" }}>
          <table className="compare-table" style={{ background: "#fff", borderRadius: 12, boxShadow: "var(--shadow-md)" }}>
            <thead>
              <tr>
                <th></th>
                <th className="us">⭐ Groomia</th>
                <th>Apps genéricas</th>
                <th>WhatsApp + libreta</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  <td>{r}</td>
                  <td className="us"><Cell v={data[i][0]} /></td>
                  <td><Cell v={data[i][1]} /></td>
                  <td><Cell v={data[i][2]} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: 18, marginTop: 24, fontSize: 13, color: "var(--text-soft)", flexWrap: "wrap" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <Icon.Check size={14} style={{ color: "var(--secondary-700)" }} /> Sí
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <Icon.X size={14} /> No
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--accent)" }} /> A veces
          </span>
        </div>
      </div>
    </section>
  );
};

export const FAQ = () => {
  const [open, setOpen] = useState(0);
  const items: [string, string][] = [
    ["¿Groomia es un producto nuevo? ¿Qué garantías tengo?", "Sí, estamos en lanzamiento. Por eso ofrecemos acceso libre sin tarjeta, sin permanencia y onboarding personal del equipo. Si no te suma, simplemente no seguís — no perdés nada y no pagás nada."],
    ["¿Por qué debería ser de los primeros en probarlo?", "Los groomers que se suman ahora reciben acceso directo al equipo para sugerir mejoras y atención personalizada que no podremos sostener cuando seamos miles."],
    ["¿Cómo reservan mis clientes exactamente?", "Vos compartís un link (lo pegás en Instagram, WhatsApp Business o donde quieras). Tus clientes lo abren, eligen servicio, groomer y horario, pagan la seña y listo. No descargan ninguna app."],
    ["¿El asistente de IA toma reservas por mí?", "No. A propósito. El asistente responde consultas — «¿cuántos turnos tengo hoy?», «¿quién viene a las 4?» — pero las reservas se hacen siempre por el link de la agenda. Esto evita dobles agendamientos y errores de horario."],
    ["¿Necesito saber de tecnología para usarlo?", "Para nada. Si sabés usar WhatsApp e Instagram, ya tenés todo lo que necesitás. Y en tu primera semana te acompañamos en una videollamada 1 a 1 para configurar todo juntos."],
    ["¿Qué pasa si un cliente reserva un horario que ya tengo ocupado?", "No puede pasar. La agenda solo muestra los horarios realmente disponibles, calculando el tiempo del servicio y de cada groomer. Cero superposiciones, cero dobles turnos."],
    ["¿Cómo cobro la seña y cuándo me llega la plata?", "La seña se cobra automáticamente vía MercadoPago al momento de reservar y se acredita en tu cuenta como cualquier pago de MercadoPago. Vos definís el monto o porcentaje."],
    ["¿Cómo funciona la ficha completa del cliente?", "Cada cliente tiene una ficha con datos del dueño y del perro: raza, foto, alergias, comportamiento, historial de turnos completos/cancelados/ausencias, gasto total, ticket promedio y servicios favoritos. Acciones rápidas para llamar, mandar WhatsApp o agendar."],
    ["¿Qué muestra el dashboard exactamente?", "Ingreso estimado del día, porcentaje de asistencia, ocupación de la semana y clientes inactivos. Datos reales, no planillas."],
    ["¿Puedo agregar a mis compañeros de la peluquería?", "Sí. Podés sumar a los groomers con los que trabajás, asignarles servicios y horarios propios y coordinar todo en una sola agenda. Cada cliente elige con quién quiere atenderse."],
    ["¿Y si un cliente quiere reagendar o cancelar?", "Lo hace desde el mismo link que usó para reservar. Vos recibís el aviso por WhatsApp y la agenda se actualiza sola. Definís hasta cuándo se puede cancelar sin perder la seña."],
    ["¿Puedo usarlo si trabajo en mi casa o a domicilio?", "Sí. Funciona igual de bien si trabajás solo en tu casa, en una peluquería compartida o vas a domicilio. Configurás tus horarios y zonas, y listo."],
    ["¿Mis datos y los de mis clientes están protegidos?", "Sí. Usamos encriptación, integraciones oficiales (WhatsApp Business API y MercadoPago) y nunca compartimos datos con terceros. Cumplimos con la normativa local de protección de datos personales."],
  ];
  return (
    <section className="section" id="preguntas">
      <div className="container" style={{ maxWidth: 820 }}>
        <div style={{ textAlign: "center" }}>
          <span className="eyebrow">Preguntas frecuentes</span>
          <h2 className="h2" style={{ marginTop: 8 }}>Lo que más nos preguntan antes de empezar.</h2>
        </div>
        <div style={{ marginTop: 32 }}>
          {items.map(([q, a], i) => (
            <div key={i} className={`faq-item ${open === i ? "open" : ""}`}>
              <button
                type="button"
                className="faq-trigger"
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
              >
                <span>{q}</span>
                <span className="faq-icon"><Icon.Plus size={16} /></span>
              </button>
              <div className="faq-panel">
                <div className="faq-body">{a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const CTAFinal = ({ onCta }: { onCta: () => void }) => (
  <section className="cta-final" style={{ paddingTop: 80, paddingBottom: 80, position: "relative" }}>
    <div className="paws-bg" aria-hidden="true" style={{ opacity: 0.5 }}>
      <PawsPattern />
    </div>
    <div className="container" style={{ position: "relative", textAlign: "center", maxWidth: 820 }}>
      <h2 className="h2" style={{ fontSize: "clamp(28px, 4.5vw, 48px)", lineHeight: 1.18 }}>
        Vos hacés el trabajo creativo.<br />
        <span style={{ color: "var(--secondary)" }}>Groomia</span> hace el administrativo.
      </h2>
      <p className="lead" style={{ marginTop: 16, color: "rgba(255,255,255,0.9)" }}>
        Sumate al lanzamiento. Tu agenda trabaja sola desde la primera reserva.
      </p>
      <button
        type="button"
        className="btn btn-secondary btn-full"
        style={{ marginTop: 24, maxWidth: 360 }}
        onClick={onCta}
      >
        Probá Groomia gratis <Icon.Arrow size={18} />
      </button>
      <p style={{ marginTop: 14, fontSize: 13, color: "rgba(255,255,255,0.85)" }}>
        Acceso libre · Sin tarjeta · Onboarding 1 a 1 · Cancelás cuando quieras.
      </p>
      <div style={{ marginTop: 28, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14, fontSize: 13, color: "rgba(255,255,255,0.85)" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Icon.Lock size={14} /> Datos protegidos</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Icon.Card size={14} /> MercadoPago oficial</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Icon.Whats size={14} /> WhatsApp Business API</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>🇦🇷 Soporte humano en español</span>
      </div>
    </div>
  </section>
);

export const Footer = ({ onCta }: { onCta: () => void }) => (
  <footer className="site-footer" id="footer">
    <div className="container">
      <div className="footer-grid">
        <div>
          <div className="logo-wrap" style={{ marginBottom: 14 }}>
            <Image
              src="/groomia_logo.png"
              alt="Groomia"
              width={140}
              height={36}
              style={{ height: 36, width: "auto", filter: "brightness(0) invert(1) saturate(0)", opacity: 0.95 }}
            />
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.6, color: "rgba(255,255,255,0.7)", maxWidth: 320 }}>
            La agenda inteligente para peluquerías caninas. Hecha en Buenos Aires.
          </p>
          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            {["IG", "TT", "YT"].map((s, i) => (
              <a
                key={i}
                href="#"
                style={{
                  width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,0.08)",
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, fontWeight: 700,
                }}
              >
                {s}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4>Producto</h4>
          <a href="#como-funciona">Cómo funciona</a>
          <a href="#beneficios">Beneficios</a>
          <a href="#planes">Planes</a>
          <a href="#preguntas">Preguntas</a>
        </div>
        <div>
          <h4>Empresa</h4>
          <a href="#">Sobre nosotros</a>
          <a href="#">Blog</a>
          <a href="#">Comunidad</a>
          <a href="mailto:guayabagroup@outlook.com">Contacto</a>
        </div>
        <div>
          <h4>Legales</h4>
          <a href="#">Términos</a>
          <a href="https://groomia.app/privacy/groomia" target="_blank" rel="noopener noreferrer">Privacidad</a>
          <a href="https://groomia.app/delete-account/groomia" target="_blank" rel="noopener noreferrer">Eliminar cuenta</a>
          <a href="#">Cookies</a>
        </div>
      </div>
      <div style={{ marginTop: 40, padding: "24px 0", borderTop: "1px solid rgba(255,255,255,0.1)", display: "flex", flexDirection: "column", gap: 14 }}>
        <button type="button" className="btn btn-secondary" onClick={onCta} style={{ alignSelf: "flex-start" }}>
          Probar Groomia gratis <Icon.Arrow size={18} />
        </button>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.65)" }}>
          ✨ Acceso libre · 💳 Sin tarjeta
        </div>
      </div>
      <div style={{ marginTop: 24, fontSize: 12, color: "rgba(255,255,255,0.5)", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 20 }}>
        © 2026 Groomia. Hecho para que dejes de gestionar tu negocio desde una libreta.
      </div>
    </div>
  </footer>
);
