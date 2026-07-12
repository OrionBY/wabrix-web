import Link from "next/link";
import { Footer, Header, WhatsAppLink } from "./site-components";

const solutions = [
  { code: "01", title: "Agenda Inteligente", text: "Reservas, reprogramaciones y recordatorios automáticos para bajar ausencias y liberar tiempo.", href: "/turnos", signal: "24/7 disponible" },
  { code: "02", title: "WhatsApp Comercial", text: "Respuestas rápidas, clasificación de consultas y derivación humana cuando realmente hace falta.", href: "/servicios-digitales", signal: "Menos demora" },
  { code: "03", title: "Mesa de Entrada IA", text: "Cada conversación queda ordenada, priorizada y lista para que tu equipo cierre oportunidades.", href: "/servicios-digitales", signal: "Más seguimiento" },
];

const packages = [
  { name: "Presencia Digital", price: "USD 120–200", fee: "USD 15–25 / mes", items: ["Web o catálogo", "Google Business Profile", "WhatsApp y formularios", "Hosting y copias"] },
  { name: "Comercio Digital", price: "USD 250–400", fee: "USD 25–45 / mes", items: ["Todo Presencia", "WhatsApp Business", "Pedidos o reservas", "Mercado Pago"] },
  { name: "Automatización Wabrix", price: "Desde USD 400", fee: "Desde USD 40 / mes", items: ["Todo Comercio", "Asistente por WhatsApp", "Agenda y recordatorios", "Seguimiento comercial"], featured: true },
];

export default function Home() {
  return <div className="site-shell"><Header />
    <main>
      <section className="hero section-grid wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> Automatización comercial para negocios reales</div>
          <h1>Convertimos consultas en <span>clientes.</span></h1>
          <p className="hero-lead">Wabrix conecta WhatsApp, agenda e inteligencia artificial para que tu negocio responda mejor, venda más y no pierda oportunidades.</p>
          <div className="actions"><WhatsAppLink label="Solicitar diagnóstico" /><Link className="button button-ghost" href="/turnos">Ver Wabrix Turnos</Link></div>
          <div className="trust-row"><span>Implementación acompañada</span><span>Soporte en Argentina</span><span>Sin cambiar tu forma de trabajar</span></div>
        </div>
        <div className="command-card" aria-label="Ejemplo de operación automatizada">
          <div className="command-top"><div><span className="status-dot" /> SISTEMA OPERATIVO</div><span>WABRIX / LIVE</span></div>
          <div className="metric-row"><div><small>CONSULTAS HOY</small><strong>24</strong></div><div><small>RESPONDIDAS</small><strong className="cyan">22</strong></div><div><small>TURNOS</small><strong className="green">08</strong></div></div>
          <div className="conversation"><div className="message incoming"><small>14:32 · WhatsApp</small><p>Hola, ¿tienen turno para kinesiología esta semana?</p></div><div className="automation-line"><span /> Analizando disponibilidad <b>0.8s</b></div><div className="message outgoing"><small>Wabrix · Automático</small><p>Sí. Hay lugar el jueves a las 16:30 o viernes a las 10:00. ¿Cuál preferís?</p></div></div>
          <div className="activity"><span>✓</span><div><b>Oportunidad clasificada</b><small>Agenda · prioridad alta · esperando confirmación</small></div></div>
        </div>
      </section>

      <section className="section wrap" id="soluciones"><div className="section-heading"><div><div className="eyebrow">SISTEMA / 01</div><h2>Tres soluciones. Un objetivo.</h2></div><p>Ordenar la atención comercial para que cada consulta avance hacia una respuesta, una reserva o una venta.</p></div>
        <div className="solution-grid">{solutions.map((s) => <Link href={s.href} className="solution-card" key={s.code}><div className="card-code">{s.code} / SOLUCIÓN</div><h3>{s.title}</h3><p>{s.text}</p><div className="card-signal"><span className="status-dot" />{s.signal}<b>→</b></div></Link>)}</div>
      </section>

      <section className="process-band"><div className="wrap process-grid"><div><span>01</span><b>Detectamos el cuello de botella</b></div><div><span>02</span><b>Configuramos la solución</b></div><div><span>03</span><b>Probamos con casos reales</b></div><div><span>04</span><b>Medimos y mejoramos</b></div></div></section>

      <section className="section wrap demo-section" id="demo">
        <div className="section-heading"><div><div className="eyebrow">DEMO / EN MOVIMIENTO</div><h2>Mirá cómo trabaja Wabrix.</h2></div><p>Dos secuencias breves reproducen el circuito real: una consulta llega, el sistema la entiende y el negocio recibe una oportunidad lista para avanzar.</p></div>
        <div className="motion-grid">
          <article className="motion-frame" aria-label="Demostración animada de atención por WhatsApp">
            <div className="motion-title"><span><i className="recording" /> DEMO 01 · WHATSAPP</span><b>00:08</b></div>
            <div className="phone-demo"><div className="phone-head"><img src="/wabrix-mark.png" alt="" /><div><b>Asistente Wabrix</b><small>activo ahora</small></div><span>•••</span></div><div className="demo-chat"><div className="demo-bubble demo-in">Hola, ¿tenés turno mañana?</div><div className="thinking"><i/><i/><i/></div><div className="demo-bubble demo-out">Sí, quedan dos horarios disponibles.</div><div className="slot-row"><span>10:30</span><span>16:00</span></div><div className="confirmed">✓ Turno reservado · 16:00</div></div></div>
            <div className="video-timeline"><span /><i /></div>
          </article>
          <article className="motion-frame analytics-frame" aria-label="Demostración animada del panel comercial">
            <div className="motion-title"><span><i className="recording cyan-rec" /> DEMO 02 · PANEL</span><b>EN VIVO</b></div>
            <div className="analytics-head"><div><small>CONVERSIÓN SEMANAL</small><strong>+28%</strong></div><span>Últimos 7 días⌄</span></div>
            <div className="chart-stage"><div className="chart-grid-lines"/><div className="bars"><i style={{"--h":"32%"} as React.CSSProperties}/><i style={{"--h":"48%"} as React.CSSProperties}/><i style={{"--h":"43%"} as React.CSSProperties}/><i style={{"--h":"65%"} as React.CSSProperties}/><i style={{"--h":"58%"} as React.CSSProperties}/><i style={{"--h":"82%"} as React.CSSProperties}/><i style={{"--h":"94%"} as React.CSSProperties}/></div><div className="chart-labels"><span>L</span><span>M</span><span>X</span><span>J</span><span>V</span><span>S</span><span>D</span></div></div>
            <div className="live-events"><div><span className="event-icon">✓</span><p><b>Nuevo turno confirmado</b><small>Kinesiología · hoy 16:00</small></p><time>AHORA</time></div><div><span className="event-icon lead">↗</span><p><b>Consulta derivada a Javier</b><small>Presupuesto · prioridad alta</small></p><time>14:38</time></div></div>
          </article>
        </div>
        <div className="proof-grid"><div><strong>8s</strong><span>respuesta inicial</span></div><div><strong>24/7</strong><span>atención disponible</span></div><div><strong>1 panel</strong><span>para ver oportunidades</span></div><div><strong>100%</strong><span>derivación humana</span></div></div>
      </section>

      <section className="section wrap" id="planes"><div className="section-heading"><div><div className="eyebrow">SISTEMA / 02</div><h2>Una entrada para cada etapa.</h2></div><p>Empezá por lo que hoy más impacto puede generar. La propuesta final se ajusta al alcance real de tu negocio.</p></div>
        <div className="pricing-grid">{packages.map((p) => <article className={`price-card ${p.featured ? "featured" : ""}`} key={p.name}>{p.featured && <div className="featured-label">MAYOR IMPACTO</div>}<div className="card-code">IMPLEMENTACIÓN</div><h3>{p.name}</h3><div className="price">{p.price}</div><div className="fee">+ {p.fee}</div><ul>{p.items.map(i => <li key={i}><span>✓</span>{i}</li>)}</ul><WhatsAppLink label="Consultar este plan" plan={p.name} ghost={!p.featured} /></article>)}</div>
      </section>

      <section className="cta-section wrap"><div><div className="eyebrow light">PRÓXIMO PASO / DIAGNÓSTICO</div><h2>Tu negocio no necesita más herramientas. Necesita un sistema que funcione.</h2></div><div><p>Contanos dónde se pierden hoy las consultas. Te proponemos un primer paso concreto, sin compromiso.</p><WhatsAppLink label="Hablar con Javier" /></div></section>
    </main><Footer /></div>;
}
