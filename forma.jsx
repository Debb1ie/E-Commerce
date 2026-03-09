import { useState, useEffect, useRef, useCallback } from "react";

/* ── TOKENS ─────────────────────────────────────────── */
const C = {
  ink: "#0A0A0F", paper: "#F5F0E8", cream: "#EDE8DC",
  rust: "#C4472A", gold: "#D4A847", sage: "#4A6741",
  slate: "#2E3A4E", mist: "#A8B5C2", white: "#FAFAF7",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Mono:wght@300;400;500&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { cursor: none !important; overflow-x: hidden; }
  * { cursor: none !important; }
  ::selection { background: ${C.rust}; color: ${C.white}; }

  @keyframes spin    { to { transform: rotate(360deg); } }
  @keyframes spinR   { to { transform: rotate(-360deg); } }
  @keyframes float   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-18px)} }
  @keyframes pulse   { 0%,100%{opacity:.4;transform:scale(1)} 50%{opacity:.8;transform:scale(1.08)} }
  @keyframes fadeUp  { from{opacity:0;transform:translateY(32px)} to{opacity:1;transform:translateY(0)} }
  @keyframes fadeIn  { from{opacity:0} to{opacity:1} }
  @keyframes slideIn { from{opacity:0;transform:translateX(-24px)} to{opacity:1;transform:translateX(0)} }
  @keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
  @keyframes ripple  { to{transform:scale(4);opacity:0} }
  @keyframes bounce  { 0%,100%{transform:translateY(0)} 40%{transform:translateY(-10px)} 60%{transform:translateY(-5px)} }
  @keyframes glow    { 0%,100%{box-shadow:0 0 20px rgba(196,71,42,.3)} 50%{box-shadow:0 0 50px rgba(196,71,42,.7)} }
  @keyframes cartPop { 0%{transform:scale(1)} 40%{transform:scale(1.4)} 100%{transform:scale(1)} }
  @keyframes slideUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
  @keyframes lineGrow{ from{width:0} to{width:100%} }

  .nav-link {
    font-family: 'DM Mono', monospace; font-size: 12px; color: ${C.paper};
    text-decoration: none; letter-spacing: 1.5px; text-transform: uppercase;
    position: relative; padding: 4px 0; transition: color .2s; opacity: .7;
  }
  .nav-link:hover { opacity: 1; color: ${C.gold}; }
  .nav-link::after {
    content:''; position:absolute; bottom:-2px; left:0; height:1px;
    background:${C.gold}; width:0; transition:width .3s ease;
  }
  .nav-link:hover::after { width:100%; }
  .nav-link.active { opacity:1; color:${C.gold}; }
  .nav-link.active::after { width:100%; }

  .btn-primary {
    padding: 14px 32px; background: ${C.rust}; color: ${C.white};
    border: none; font-family: 'DM Mono', monospace; font-size: 11px;
    letter-spacing: 2.5px; text-transform: uppercase; cursor: none;
    position: relative; overflow: hidden; transition: background .25s, transform .15s;
  }
  .btn-primary:hover { background: #a83520; transform: translateY(-2px); }
  .btn-primary:active { transform: translateY(0); }

  .btn-ghost {
    padding: 14px 32px; background: transparent; color: ${C.paper};
    border: 1px solid rgba(245,240,232,.25); font-family: 'DM Mono', monospace;
    font-size: 11px; letter-spacing: 2.5px; text-transform: uppercase;
    cursor: none; transition: all .25s;
  }
  .btn-ghost:hover { background: rgba(245,240,232,.08); border-color: rgba(245,240,232,.5); }

  .product-card {
    background: ${C.white}; border: 1px solid rgba(10,10,15,.07);
    transition: transform .35s cubic-bezier(.34,1.56,.64,1), box-shadow .35s ease, border-color .25s;
    overflow: hidden;
  }
  .product-card:hover { transform: translateY(-8px); box-shadow: 0 28px 60px rgba(0,0,0,.12); }

  .tool-card {
    padding: 40px 36px; border: 1px solid rgba(245,240,232,.07);
    background: rgba(245,240,232,.03); transition: all .3s ease; cursor: none;
  }
  .tool-card:hover { background: ${C.rust}; border-color: ${C.rust}; transform: translateY(-4px); }
  .tool-card:hover .tool-icon { color: ${C.white}; transform: scale(1.2) rotate(-10deg); }
  .tool-card:hover .tool-name { color: ${C.white}; }
  .tool-card:hover .tool-desc { color: rgba(255,255,255,.75); }
  .tool-card:hover .tool-cta  { color: ${C.white}; }
  .tool-icon { font-size: 32px; color: ${C.gold}; transition: all .3s ease; display:block; margin-bottom:20px; }
  .tool-name { font-family:'Playfair Display',Georgia,serif; font-size:20px; color:${C.paper}; font-weight:600; margin-bottom:8px; }
  .tool-desc { font-family:Georgia,serif; font-size:14px; color:${C.mist}; line-height:1.6; }
  .tool-cta  { margin-top:24px; font-family:'DM Mono',monospace; font-size:11px; letter-spacing:2px; color:${C.rust}; }

  .section-reveal { opacity:0; transform:translateY(40px); transition: opacity .7s ease, transform .7s ease; }
  .section-reveal.visible { opacity:1; transform:translateY(0); }

  .palette-row { display:flex; cursor:none; outline:3px solid transparent; outline-offset:4px; transition:outline .2s; }
  .palette-row:hover, .palette-row.selected { outline-color:${C.rust}; }

  .stat-num { font-family:'Playfair Display',Georgia,serif; font-size:30px; color:${C.gold}; font-weight:700; }
  .stat-label { font-family:'DM Mono',monospace; font-size:10px; color:${C.mist}; letter-spacing:2px; margin-top:4px; }

  .marquee-track { display:flex; animation: marquee 22s linear infinite; white-space:nowrap; }
  .marquee-track:hover { animation-play-state:paused; }
`;

/* ── DATA ─────────────────────────────────────────────── */
const PRODUCTS = [
  { id:1, name:"Obsidian Chair",    price:1240, tag:"FURNITURE", bg:"#1a1a1a", accent:C.rust  },
  { id:2, name:"Linen Cloud Sofa",  price:3800, tag:"SEATING",   bg:"#D4C4A8", accent:C.sage  },
  { id:3, name:"Arc Floor Lamp",    price:680,  tag:"LIGHTING",  bg:"#2E3A4E", accent:C.gold  },
  { id:4, name:"Travertine Table",  price:2100, tag:"TABLES",    bg:"#C8BC9E", accent:C.rust  },
  { id:5, name:"Wool Throw No.7",   price:290,  tag:"TEXTILES",  bg:"#8B7355", accent:C.sage  },
  { id:6, name:"Ceramic Vessel",    price:180,  tag:"OBJECTS",   bg:"#E8DDD0", accent:C.gold  },
];

const TOOLS = [
  { icon:"◎", name:"Colour Wheel",     desc:"Extract palettes from any image or URL." },
  { icon:"◑", name:"Contrast Checker", desc:"WCAG AA/AAA accessibility scoring." },
  { icon:"▣", name:"Gradient Studio",  desc:"Visual CSS mesh-gradient builder." },
  { icon:"Aa", name:"Type Pairer",     desc:"AI-powered font combination matcher." },
  { icon:"⊞", name:"Grid Composer",   desc:"Golden ratio & layout calculator." },
  { icon:"◻", name:"Shadow Forge",    desc:"Multi-layer box-shadow editor." },
];

const PALETTES = [
  ["#1A1A2E","#16213E","#0F3460","#E94560"],
  ["#F5E6D3","#E8C9A0","#C4854A","#8B4513"],
  ["#2D5016","#4A7C59","#88B04B","#F2EFE4"],
  ["#0D0D0D","#1A1A1A","#C4472A","#D4A847"],
];

/* ── HOOKS ─────────────────────────────────────────────── */
function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const h = () => setY(window.scrollY);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return y;
}

function useReveal(ref) {
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && e.target.classList.add("visible"),
      { threshold: 0.12 }
    );
    ref.current.querySelectorAll(".section-reveal").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

/* ── CURSOR ─────────────────────────────────────────────── */
function Cursor() {
  const dot  = useRef(null);
  const ring = useRef(null);
  const pos  = useRef({ x: -200, y: -200 });
  const ring_pos = useRef({ x: -200, y: -200 });
  const hov  = useRef(false);
  useEffect(() => {
    let raf;
    const move = (e) => { pos.current = { x: e.clientX, y: e.clientY }; };
    const over  = (e) => { hov.current = !!e.target.closest("button,a,[data-h]"); };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    const tick = () => {
      ring_pos.current.x += (pos.current.x - ring_pos.current.x) * 0.12;
      ring_pos.current.y += (pos.current.y - ring_pos.current.y) * 0.12;
      if (dot.current) {
        dot.current.style.left = pos.current.x + "px";
        dot.current.style.top  = pos.current.y + "px";
      }
      if (ring.current) {
        ring.current.style.left = ring_pos.current.x + "px";
        ring.current.style.top  = ring_pos.current.y + "px";
        ring.current.style.width  = hov.current ? "48px" : "28px";
        ring.current.style.height = hov.current ? "48px" : "28px";
        ring.current.style.background = hov.current ? "rgba(196,71,42,.15)" : "transparent";
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("mousemove", move); window.removeEventListener("mouseover", over); };
  }, []);
  return <>
    <div ref={dot} style={{ position:"fixed",zIndex:9999,pointerEvents:"none",
      width:8,height:8,borderRadius:"50%",background:C.rust,
      transform:"translate(-50%,-50%)",transition:"none" }} />
    <div ref={ring} style={{ position:"fixed",zIndex:9998,pointerEvents:"none",
      borderRadius:"50%",border:`1.5px solid ${C.rust}`,
      transform:"translate(-50%,-50%)",transition:"width .25s,height .25s,background .25s" }} />
  </>;
}

/* ── NAV ─────────────────────────────────────────────────── */
const SECTIONS = ["hero","shop","tools","palette","footer"];

function Nav({ cart, onCartClick }) {
  const scroll = useScrollY();
  const [active, setActive] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const frosted = scroll > 60;

  useEffect(() => {
    const handler = () => {
      for (const id of [...SECTIONS].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) { setActive(id); break; }
      }
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const goto = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav style={{
      position:"fixed",top:0,left:0,right:0,zIndex:500,
      padding:"0 48px", height:68,
      display:"flex",justifyContent:"space-between",alignItems:"center",
      background: frosted ? "rgba(10,10,15,.88)" : "transparent",
      backdropFilter: frosted ? "blur(18px)" : "none",
      borderBottom: frosted ? "1px solid rgba(245,240,232,.07)" : "none",
      transition:"background .4s,backdrop-filter .4s,border .4s",
    }}>
      {/* Logo */}
      <div data-h onClick={() => goto("hero")} style={{
        fontFamily:"'Playfair Display',Georgia,serif", fontSize:22, fontWeight:700,
        color:C.paper, letterSpacing:"-0.5px", cursor:"none",
        animation: "fadeIn .8s ease both",
      }}>FORMA</div>

      {/* Links */}
      <div style={{ display:"flex", gap:36, animation:"fadeIn 1s .2s ease both" }}>
        {[["Shop","shop"],["Designers","tools"],["Tools","tools"],["Palette","palette"],["Contact","footer"]].map(([label,id],i) => (
          <a key={label} className={`nav-link${active===id?" active":""}`}
            onClick={e=>{e.preventDefault();goto(id);}}
            href="#" style={{ animationDelay:`${i*.07}s` }}>
            {label}
          </a>
        ))}
      </div>

      {/* Right */}
      <div style={{ display:"flex", alignItems:"center", gap:20, animation:"fadeIn 1s .4s ease both" }}>
        <span style={{ fontFamily:"'DM Mono',monospace", fontSize:11, color:C.mist, letterSpacing:"1px", opacity:.6 }}>⌕ Search</span>
        <button data-h onClick={onCartClick} style={{
          width:42,height:42,borderRadius:"50%",background:C.rust,
          border:"none",display:"flex",alignItems:"center",justifyContent:"center",
          position:"relative", animation: cart > 0 ? "cartPop .4s ease" : "none",
        }}>
          <span style={{ fontSize:17 }}>🛍</span>
          {cart > 0 && (
            <span style={{
              position:"absolute",top:-5,right:-5,
              width:20,height:20,borderRadius:"50%",
              background:C.ink,color:C.white,
              fontSize:10,fontFamily:"'DM Mono',monospace",
              display:"flex",alignItems:"center",justifyContent:"center",
              animation:"bounce .5s ease",
            }}>{cart}</span>
          )}
        </button>
      </div>
    </nav>
  );
}

/* ── HERO ─────────────────────────────────────────────────── */
function Hero({ onShop }) {
  const words = ["DESIGN.", "CRAFT.", "CURATE.", "INSPIRE.", "SHIP."];
  const [wi, setWi] = useState(0);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    setShown(true);
    const t = setInterval(() => setWi(x => (x+1) % words.length), 3200);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="hero" style={{
      minHeight:"100vh", background:C.ink,
      display:"flex",flexDirection:"column",justifyContent:"flex-end",
      padding:"0 48px 80px", position:"relative", overflow:"hidden",
    }}>
      {/* Grain */}
      <div style={{ position:"absolute",inset:0,zIndex:1,
        backgroundImage:`url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.045'/%3E%3C/svg%3E")`,
        opacity:.5,pointerEvents:"none" }} />

      {/* Orbits */}
      <div style={{ position:"absolute",top:"12%",right:"7%",zIndex:2,
        width:360,height:360,borderRadius:"50%",
        border:`1px solid rgba(212,168,71,.18)`,
        animation:"spin 50s linear infinite" }} />
      <div style={{ position:"absolute",top:"18%",right:"12%",zIndex:2,
        width:220,height:220,borderRadius:"50%",
        border:`1px solid rgba(196,71,42,.25)`,
        animation:"spinR 30s linear infinite" }} />
      <div style={{ position:"absolute",top:"26%",right:"20%",zIndex:2,
        width:70,height:70,borderRadius:"50%",
        background:C.rust, opacity:.75,
        animation:"float 6s ease-in-out infinite, pulse 4s ease-in-out infinite" }} />
      <div style={{ position:"absolute",top:"10%",right:"30%",zIndex:2,
        width:12,height:12,borderRadius:"50%",
        background:C.gold, animation:"pulse 3s ease-in-out infinite" }} />
      <div style={{ position:"absolute",top:"50%",right:"5%",zIndex:2,
        width:6,height:6,borderRadius:"50%",
        background:C.sage, animation:"pulse 5s 1s ease-in-out infinite" }} />

      {/* Tag */}
      <div style={{ position:"absolute",top:100,left:48,zIndex:3,
        animation: shown ? "slideIn .8s .3s ease both" : "none",
        opacity: shown ? 1 : 0 }}>
        <span style={{ fontFamily:"'DM Mono',monospace",fontSize:11,color:C.gold,letterSpacing:"3px" }}>
          — WHERE COMMERCE MEETS CRAFT
        </span>
      </div>

      {/* Main copy */}
      <div style={{ position:"relative",zIndex:3 }}>
        <div style={{
          fontFamily:"'Playfair Display',Georgia,serif",
          fontSize:"clamp(60px,9vw,128px)", fontWeight:700,
          color:C.paper, lineHeight:.92, letterSpacing:"-2px",
          animation: shown ? "fadeUp .9s .5s ease both" : "none",
          opacity: shown ? 1 : 0,
        }}>BUILT TO</div>

        <div style={{
          fontFamily:"'Playfair Display',Georgia,serif",
          fontSize:"clamp(60px,9vw,128px)", fontWeight:700,
          color:C.rust, lineHeight:.92, letterSpacing:"-2px",
          minHeight:"1.1em",
          animation: shown ? "fadeUp .9s .65s ease both" : "none",
          opacity: shown ? 1 : 0,
          transition:"color .3s",
        }}>{words[wi]}</div>

        <div style={{
          marginTop:52,display:"flex",alignItems:"flex-start",gap:56,flexWrap:"wrap",
          animation: shown ? "fadeUp .9s .85s ease both" : "none",
          opacity: shown ? 1 : 0,
        }}>
          <p style={{ fontFamily:"Georgia,serif",fontSize:16,color:C.mist,
            maxWidth:360,lineHeight:1.8,margin:0 }}>
            A complete platform for ecommerce brands and independent designers —
            selling tools, design utilities, and curated objects, all in one place.
          </p>
          <div style={{ display:"flex",gap:14,flexWrap:"wrap" }}>
            <button data-h className="btn-primary" onClick={onShop}>Explore Shop</button>
            <button data-h className="btn-ghost"
              onClick={() => document.getElementById("tools")?.scrollIntoView({behavior:"smooth"})}>
              Design Tools
            </button>
          </div>
        </div>

        {/* Stats */}
        <div style={{
          display:"flex",gap:64,marginTop:64,flexWrap:"wrap",
          animation: shown ? "fadeUp .9s 1.05s ease both" : "none",
          opacity: shown ? 1 : 0,
        }}>
          {[["12,400+","Products"],["840","Designers"],["99ms","Avg Load"],["4.9★","Rating"]].map(([n,l]) => (
            <div key={l}>
              <div className="stat-num">{n}</div>
              <div className="stat-label">{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{ position:"absolute",bottom:32,left:"50%",transform:"translateX(-50%)",zIndex:3,
        display:"flex",flexDirection:"column",alignItems:"center",gap:8,
        animation:"pulse 2s 2s infinite" }}>
        <span style={{ fontFamily:"'DM Mono',monospace",fontSize:10,color:C.mist,letterSpacing:"2px",opacity:.5 }}>SCROLL</span>
        <div style={{ width:1,height:40,background:`linear-gradient(${C.rust},transparent)` }} />
      </div>
    </section>
  );
}

/* ── MARQUEE ─────────────────────────────────────────────── */
function Marquee() {
  const items = ["FURNITURE","LIGHTING","TEXTILES","OBJECTS","DESIGN TOOLS","PALETTES","TYPOGRAPHY","ECOMMERCE"];
  const doubled = [...items,...items];
  return (
    <div style={{ background:C.rust,overflow:"hidden",padding:"14px 0",borderTop:`1px solid rgba(0,0,0,.1)` }}>
      <div className="marquee-track">
        {doubled.map((t,i) => (
          <span key={i} style={{ fontFamily:"'DM Mono',monospace",fontSize:11,
            letterSpacing:"4px",color:C.white,marginRight:64 }}>
            {t} <span style={{ opacity:.4,marginRight:64 }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── PRODUCT CARD ─────────────────────────────────────────── */
function ProductCard({ p, onAdd }) {
  const [hov, setHov] = useState(false);
  const [added, setAdded] = useState(false);
  const handleAdd = (e) => {
    setAdded(true);
    onAdd(p);
    setTimeout(() => setAdded(false), 1200);
  };
  return (
    <div className="product-card section-reveal"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{ borderColor: hov ? p.accent : "rgba(10,10,15,.07)" }}>
      {/* Visual */}
      <div style={{ height:230,background:p.bg,position:"relative",overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"center" }}>
        <div style={{ position:"absolute",top:-30,right:-30,width:120,height:120,
          borderRadius:"50%",background:p.accent,opacity:.18,
          animation:"float 5s ease-in-out infinite" }} />
        <div style={{ position:"absolute",bottom:-20,left:-20,width:80,height:80,
          borderRadius:"50%",border:`2px solid ${p.accent}`,opacity:.2 }} />
        <span style={{ fontFamily:"'Playfair Display',Georgia,serif",
          fontSize:72,fontWeight:700,opacity:.12,
          color: p.bg === "#1a1a1a" || p.bg === "#2E3A4E" ? C.white : C.ink }}>
          {p.name[0]}
        </span>
        <div style={{ position:"absolute",top:12,left:12,
          fontFamily:"'DM Mono',monospace",fontSize:10,letterSpacing:"2px",
          background:p.accent,color:C.white,padding:"5px 12px" }}>
          {p.tag}
        </div>
        {/* Hover overlay */}
        <div style={{ position:"absolute",inset:0,
          background:`linear-gradient(135deg,${p.accent}22,${p.accent}44)`,
          opacity: hov ? 1 : 0, transition:"opacity .3s" }} />
      </div>
      {/* Info */}
      <div style={{ padding:"20px 24px 24px" }}>
        <div style={{ fontFamily:"'Playfair Display',Georgia,serif",
          fontSize:18,color:C.ink,fontWeight:600,marginBottom:6,transition:"color .2s",
          color: hov ? C.rust : C.ink }}>
          {p.name}
        </div>
        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center" }}>
          <span style={{ fontFamily:"'DM Mono',monospace",fontSize:16,color:C.slate,fontWeight:500 }}>
            ${p.price.toLocaleString()}
          </span>
          <button data-h onClick={handleAdd}
            style={{ padding:"9px 20px",
              background: added ? C.sage : (hov ? p.accent : C.ink),
              color:C.white,border:"none",
              fontFamily:"'DM Mono',monospace",fontSize:10,letterSpacing:"1.5px",
              transition:"background .25s,transform .15s",
              transform: added ? "scale(1.05)" : "scale(1)" }}>
            {added ? "✓ ADDED" : "+ ADD"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── SHOP ─────────────────────────────────────────────────── */
function Shop({ onAdd }) {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <section id="shop" ref={ref} style={{ background:C.cream, padding:"100px 48px" }}>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:64 }}>
        <div className="section-reveal">
          <span style={{ fontFamily:"'DM Mono',monospace",fontSize:11,color:C.rust,letterSpacing:"3px" }}>— CURATED COLLECTION</span>
          <h2 style={{ fontFamily:"'Playfair Display',Georgia,serif",
            fontSize:"clamp(38px,5vw,72px)",fontWeight:700,
            color:C.ink,margin:"12px 0 0",lineHeight:1 }}>
            Objects Worth<br/><em style={{ color:C.rust }}>Owning.</em>
          </h2>
        </div>
        <a data-h href="#" className="section-reveal"
          style={{ fontFamily:"'DM Mono',monospace",fontSize:12,letterSpacing:"2px",
            color:C.ink,textDecoration:"none",
            borderBottom:`2px solid ${C.rust}`,paddingBottom:4 }}>
          VIEW ALL →
        </a>
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:24 }}>
        {PRODUCTS.map(p => <ProductCard key={p.id} p={p} onAdd={onAdd} />)}
      </div>
    </section>
  );
}

/* ── TOOLS ─────────────────────────────────────────────────── */
function Tools() {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <section id="tools" ref={ref} style={{ background:C.ink, padding:"100px 48px" }}>
      <div className="section-reveal" style={{ marginBottom:64 }}>
        <span style={{ fontFamily:"'DM Mono',monospace",fontSize:11,color:C.gold,letterSpacing:"3px" }}>— DESIGNER TOOLKIT</span>
        <h2 style={{ fontFamily:"'Playfair Display',Georgia,serif",
          fontSize:"clamp(38px,5vw,72px)",fontWeight:700,
          color:C.paper,margin:"12px 0 0",lineHeight:1 }}>
          Tools for<br/><em style={{ color:C.gold }}>Precision.</em>
        </h2>
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:2 }}>
        {TOOLS.map((t,i) => (
          <div key={t.name} className={`tool-card section-reveal`}
            style={{ transitionDelay:`${i*.07}s` }}>
            <span className="tool-icon">{t.icon}</span>
            <div className="tool-name">{t.name}</div>
            <div className="tool-desc">{t.desc}</div>
            <div className="tool-cta">OPEN TOOL →</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── PALETTE ─────────────────────────────────────────────────── */
function PaletteSection() {
  const ref = useRef(null);
  useReveal(ref);
  const [sel, setSel] = useState(0);
  const [copied, setCopied] = useState(false);
  const cssText = `:root {\n${PALETTES[sel].map((c,i) => `  --color-${i+1}: ${c};`).join("\n")}\n}`;
  const doCopy = () => {
    navigator.clipboard?.writeText(cssText).catch(()=>{});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <section id="palette" ref={ref} style={{ background:C.paper, padding:"100px 48px" }}>
      <div style={{ display:"flex",gap:80,alignItems:"flex-start",flexWrap:"wrap" }}>
        <div style={{ flex:"1 1 320px" }} className="section-reveal">
          <span style={{ fontFamily:"'DM Mono',monospace",fontSize:11,color:C.rust,letterSpacing:"3px" }}>— COLOUR SYSTEM</span>
          <h2 style={{ fontFamily:"'Playfair Display',Georgia,serif",
            fontSize:"clamp(36px,4vw,60px)",fontWeight:700,
            color:C.ink,margin:"12px 0 24px",lineHeight:1.1 }}>
            Build Your<br/>Brand Palette
          </h2>
          <p style={{ fontFamily:"Georgia,serif",fontSize:16,color:C.slate,lineHeight:1.8,maxWidth:360 }}>
            Extract perfect colour harmonies from images, generate CSS variables instantly,
            and export to Figma, Sketch, or your codebase.
          </p>
          <div style={{ marginTop:40,display:"flex",flexDirection:"column",gap:14 }}>
            {PALETTES.map((pal,i) => (
              <div key={i} className={`palette-row${sel===i?" selected":""}`}
                onClick={() => setSel(i)} data-h>
                {pal.map(c => <div key={c} style={{ flex:1,height:52,background:c }} />)}
              </div>
            ))}
          </div>
        </div>

        <div style={{ flex:"1 1 320px" }} className="section-reveal" style={{ transitionDelay:".15s" }}>
          <div style={{ background:C.white,border:`1px solid rgba(10,10,15,.08)`,padding:36 }}>
            <div style={{ fontFamily:"'DM Mono',monospace",fontSize:10,letterSpacing:"2.5px",color:C.mist,marginBottom:20 }}>
              CSS EXPORT — CLICK TO COPY
            </div>
            <pre onClick={doCopy} data-h style={{
              fontFamily:"'DM Mono',monospace",fontSize:13,
              color: copied ? C.sage : C.ink,
              background:C.cream,padding:24,lineHeight:2,
              overflowX:"auto",transition:"color .3s",
            }}>{cssText}</pre>
            {/* Swatches */}
            <div style={{ display:"flex",gap:12,marginTop:20 }}>
              {PALETTES[sel].map(c => (
                <div key={c} style={{ flex:1,textAlign:"center" }}>
                  <div style={{ height:56,background:c,marginBottom:8,
                    transition:"background .4s ease" }} />
                  <div style={{ fontFamily:"'DM Mono',monospace",fontSize:10,color:C.slate }}>{c}</div>
                </div>
              ))}
            </div>
            <button data-h className="btn-primary" onClick={doCopy}
              style={{ marginTop:24,width:"100%",
                background: copied ? C.sage : C.ink,
                animation: copied ? "glow .4s ease" : "none" }}>
              {copied ? "✓ COPIED TO CLIPBOARD" : "EXPORT PALETTE →"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── CART DRAWER ─────────────────────────────────────────────── */
function CartDrawer({ items, onClose, onRemove }) {
  const total = items.reduce((s,i) => s + i.price, 0);
  return (
    <div style={{ position:"fixed",inset:0,zIndex:800 }}>
      <div onClick={onClose} style={{ position:"absolute",inset:0,background:"rgba(0,0,0,.5)" }} />
      <div style={{
        position:"absolute",right:0,top:0,bottom:0,width:400,
        background:C.paper,
        animation:"slideIn .35s ease",
        display:"flex",flexDirection:"column",
        boxShadow:"-20px 0 60px rgba(0,0,0,.15)",
      }}>
        <div style={{ padding:"32px 32px 24px",borderBottom:`1px solid rgba(10,10,15,.08)`,
          display:"flex",justifyContent:"space-between",alignItems:"center" }}>
          <span style={{ fontFamily:"'Playfair Display',Georgia,serif",fontSize:22,color:C.ink,fontWeight:700 }}>Your Cart</span>
          <button data-h onClick={onClose}
            style={{ background:"none",border:"none",fontSize:20,color:C.ink,opacity:.5 }}>✕</button>
        </div>
        <div style={{ flex:1,overflowY:"auto",padding:"24px 32px" }}>
          {items.length === 0
            ? <p style={{ fontFamily:"Georgia,serif",color:C.mist,fontSize:15 }}>Your cart is empty.</p>
            : items.map((item,i) => (
              <div key={i} style={{ display:"flex",justifyContent:"space-between",alignItems:"center",
                padding:"16px 0",borderBottom:`1px solid rgba(10,10,15,.06)`,
                animation:`fadeUp .3s ${i*.05}s ease both` }}>
                <div>
                  <div style={{ fontFamily:"'Playfair Display',Georgia,serif",fontSize:16,color:C.ink }}>{item.name}</div>
                  <div style={{ fontFamily:"'DM Mono',monospace",fontSize:12,color:C.mist,marginTop:4 }}>${item.price.toLocaleString()}</div>
                </div>
                <button data-h onClick={() => onRemove(i)}
                  style={{ background:"none",border:"none",color:C.rust,fontSize:14,fontFamily:"'DM Mono',monospace" }}>
                  REMOVE
                </button>
              </div>
            ))
          }
        </div>
        {items.length > 0 && (
          <div style={{ padding:"24px 32px",borderTop:`1px solid rgba(10,10,15,.08)` }}>
            <div style={{ display:"flex",justifyContent:"space-between",marginBottom:20 }}>
              <span style={{ fontFamily:"Georgia,serif",fontSize:15,color:C.slate }}>Total</span>
              <span style={{ fontFamily:"'DM Mono',monospace",fontSize:18,color:C.ink,fontWeight:700 }}>
                ${total.toLocaleString()}
              </span>
            </div>
            <button data-h className="btn-primary" style={{ width:"100%",animation:"glow 2s infinite" }}>
              CHECKOUT
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── FOOTER ─────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer id="footer" style={{ background:C.ink, padding:"80px 48px 48px",
      borderTop:`1px solid rgba(245,240,232,.06)` }}>
      <div style={{ display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",gap:48,marginBottom:64 }}>
        <div>
          <div style={{ fontFamily:"'Playfair Display',Georgia,serif",fontSize:28,color:C.paper,fontWeight:700,marginBottom:16 }}>FORMA</div>
          <p style={{ fontFamily:"Georgia,serif",fontSize:14,color:C.mist,lineHeight:1.8,maxWidth:280 }}>
            The complete platform for designers and ecommerce brands who demand precision, beauty, and performance.
          </p>
          <div style={{ display:"flex",gap:12,marginTop:24 }}>
            {["Ig","Tw","Li","Pt"].map(s => (
              <div key={s} data-h style={{ width:36,height:36,border:`1px solid rgba(245,240,232,.15)`,
                display:"flex",alignItems:"center",justifyContent:"center",
                fontFamily:"'DM Mono',monospace",fontSize:11,color:C.mist,
                transition:"all .2s",cursor:"none" }}
                onMouseEnter={e=>{ e.currentTarget.style.background=C.rust; e.currentTarget.style.borderColor=C.rust; e.currentTarget.style.color=C.white; }}
                onMouseLeave={e=>{ e.currentTarget.style.background="transparent"; e.currentTarget.style.borderColor="rgba(245,240,232,.15)"; e.currentTarget.style.color=C.mist; }}>
                {s}
              </div>
            ))}
          </div>
        </div>
        {[
          ["Shop",["New Arrivals","Furniture","Lighting","Textiles","Objects"]],
          ["Tools",["Colour Wheel","Type Pairer","Grid System","Shadow Forge","Gradient Studio"]],
          ["Company",["About","Designers","Journal","Press","Careers"]],
        ].map(([title,links]) => (
          <div key={title}>
            <div style={{ fontFamily:"'DM Mono',monospace",fontSize:11,letterSpacing:"2px",color:C.gold,marginBottom:20 }}>{title.toUpperCase()}</div>
            {links.map(l => (
              <a key={l} href="#" data-h style={{ display:"block",fontFamily:"Georgia,serif",fontSize:14,
                color:C.mist,textDecoration:"none",marginBottom:12,opacity:.7,
                transition:"opacity .2s,color .2s" }}
                onMouseEnter={e=>{ e.currentTarget.style.opacity=1; e.currentTarget.style.color=C.gold; }}
                onMouseLeave={e=>{ e.currentTarget.style.opacity=.7; e.currentTarget.style.color=C.mist; }}>
                {l}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div style={{ borderTop:`1px solid rgba(245,240,232,.06)`,paddingTop:32,
        display:"flex",justifyContent:"space-between",alignItems:"center" }}>
        <span style={{ fontFamily:"'DM Mono',monospace",fontSize:11,color:C.mist,opacity:.4 }}>© 2026 FORMA. ALL RIGHTS RESERVED.</span>
        <span style={{ fontFamily:"'DM Mono',monospace",fontSize:11,color:C.mist,opacity:.4 }}>BUILT IN REACT · HARDCODED JSX</span>
      </div>
    </footer>
  );
}

/* ── APP ─────────────────────────────────────────────────────── */
export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const addToCart = (p) => setCartItems(items => [...items, p]);
  const removeFromCart = (i) => setCartItems(items => items.filter((_,idx) => idx !== i));

  return (
    <>
      <style>{css}</style>
      <Cursor />
      <Nav cart={cartItems.length} onCartClick={() => setDrawerOpen(true)} />
      <Hero onShop={() => document.getElementById("shop")?.scrollIntoView({ behavior:"smooth" })} />
      <Marquee />
      <Shop onAdd={addToCart} />
      <Tools />
      <PaletteSection />
      <Footer />
      {drawerOpen && (
        <CartDrawer
          items={cartItems}
          onClose={() => setDrawerOpen(false)}
          onRemove={removeFromCart}
        />
      )}
    </>
  );
}
