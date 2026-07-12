import Link from "next/link";

const WA = "5492604530886";
export function WhatsAppLink({ label, plan, ghost = false }: { label: string; plan?: string; ghost?: boolean }) {
  const text = plan ? `Hola Javier, quiero conocer más sobre el plan ${plan} de Wabrix.` : "Hola Javier, quiero un diagnóstico para mi negocio y conocer las soluciones de Wabrix.";
  return <a className={`button ${ghost ? "button-ghost" : "button-primary"}`} href={`https://wa.me/${WA}?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">{label}<span aria-hidden="true">↗</span></a>;
}

export function Header() { return <header className="header"><div className="wrap nav"><Link href="/" className="logo-image" aria-label="Wabrix inicio"><img src="/wabrix-logo.png" alt="Wabrix — Automatizá. Conectá. Crecé." /></Link><nav aria-label="Navegación principal"><Link href="/#soluciones">Soluciones</Link><Link href="/#demo">Demo</Link><Link href="/turnos">Turnos</Link><Link href="/servicios-digitales">Servicios</Link><Link href="/aplicaciones">Aplicaciones</Link></nav><WhatsAppLink label="Solicitar demo" /></div></header>; }
export function Footer() { return <footer><div className="wrap footer-grid"><div><Link href="/" className="footer-logo"><img src="/wabrix-logo.png" alt="Wabrix" /></Link><p>Automatización comercial y productos digitales desde San Rafael, Mendoza, para toda Argentina.</p></div><div><b>SOLUCIONES</b><Link href="/turnos">Wabrix Turnos</Link><Link href="/servicios-digitales">Servicios Digitales</Link><Link href="/aplicaciones">Aplicaciones</Link></div><div><b>CONTACTO</b><a href="https://wa.me/5492604530886" target="_blank" rel="noreferrer">WhatsApp</a><a href="mailto:hola@wabrix.io">hola@wabrix.io</a><span>San Rafael · Argentina</span></div></div><div className="wrap footer-bottom"><span>© 2026 Wabrix</span><span>Sistemas digitales para negocios reales.</span></div></footer>; }

export function ProductPage({ eyebrow, title, accent, lead, children, cta = "Solicitar una demo" }: { eyebrow: string; title: string; accent: string; lead: string; children: React.ReactNode; cta?: string }) { return <div className="site-shell"><Header /><main><section className="product-hero wrap"><div className="eyebrow"><span className="pulse" />{eyebrow}</div><h1>{title} <span>{accent}</span></h1><p>{lead}</p><WhatsAppLink label={cta} /></section>{children}</main><Footer /></div>; }
