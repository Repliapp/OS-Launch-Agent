// shell.jsx — Window chrome + sidebar + background

const FONT = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro", "Helvetica Neue", Helvetica, Arial, sans-serif';
const FONT_TEXT = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro", "Helvetica Neue", Helvetica, Arial, sans-serif';

// ──────────────────────────────────────────────
// Coastal gradient background — lives OUTSIDE the window
// so glass has something to refract.
// ──────────────────────────────────────────────
function CoastalBackground({ dark }) {
  const stops = dark
    ? "linear-gradient(155deg, #0b1a28 0%, #0f2a3b 35%, #143a4e 68%, #1a4760 100%)"
    : "linear-gradient(155deg, #dbeaf3 0%, #c6dbea 30%, #b5d0e2 58%, #e6d9c3 100%)";
  return (
    <div style={{ position: "absolute", inset: 0, background: stops, overflow: "hidden" }}>
      {/* soft light orbs for glass to refract */}
      <div style={{
        position: "absolute", width: 620, height: 620, borderRadius: "50%",
        left: "-8%", top: "-10%",
        background: dark
          ? "radial-gradient(circle, rgba(90,160,220,0.35) 0%, rgba(90,160,220,0) 70%)"
          : "radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 70%)",
        filter: "blur(20px)",
      }} />
      <div style={{
        position: "absolute", width: 540, height: 540, borderRadius: "50%",
        right: "-6%", bottom: "-8%",
        background: dark
          ? "radial-gradient(circle, rgba(210,150,100,0.18) 0%, rgba(210,150,100,0) 70%)"
          : "radial-gradient(circle, rgba(255,215,170,0.75) 0%, rgba(255,215,170,0) 70%)",
        filter: "blur(20px)",
      }} />
      <div style={{
        position: "absolute", width: 360, height: 360, borderRadius: "50%",
        left: "42%", top: "55%",
        background: dark
          ? "radial-gradient(circle, rgba(40,90,130,0.35) 0%, rgba(40,90,130,0) 70%)"
          : "radial-gradient(circle, rgba(170,210,230,0.7) 0%, rgba(170,210,230,0) 70%)",
        filter: "blur(20px)",
      }} />
    </div>
  );
}

// ──────────────────────────────────────────────
// Traffic lights
// ──────────────────────────────────────────────
function TrafficLights() {
  const dot = (bg) => (
    <div style={{
      width: 12, height: 12, borderRadius: "50%", background: bg,
      border: "0.5px solid rgba(0,0,0,0.12)",
    }} />
  );
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      {dot("#ff5f57")}{dot("#febc2e")}{dot("#28c840")}
    </div>
  );
}

// ──────────────────────────────────────────────
// Sidebar item
// ──────────────────────────────────────────────
function SidebarItem({ icon, label, selected, onClick, dark, badge }) {
  const [hover, setHover] = React.useState(false);
  const c = dark ? "rgba(255,255,255,0.86)" : "rgba(20,30,45,0.86)";
  const sub = dark ? "rgba(255,255,255,0.55)" : "rgba(20,30,45,0.55)";
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "flex", alignItems: "center", gap: 9,
        padding: "6px 10px", margin: "0 8px",
        borderRadius: 7, cursor: "default",
        background: selected
          ? (dark ? "rgba(255,255,255,0.12)" : "rgba(0,122,255,0.14)")
          : hover
          ? (dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.04)")
          : "transparent",
        color: selected ? (dark ? "#fff" : "#007aff") : c,
        fontSize: 13, fontWeight: selected ? 600 : 500,
        transition: "background 120ms",
      }}
    >
      <span style={{ width: 16, height: 16, display: "flex", alignItems: "center", justifyContent: "center", opacity: selected ? 1 : 0.72 }}>
        {icon}
      </span>
      <span style={{ flex: 1 }}>{label}</span>
      {badge != null && (
        <span style={{ fontSize: 11, fontVariantNumeric: "tabular-nums", color: sub }}>{badge}</span>
      )}
    </div>
  );
}

function SidebarHeader({ label, dark }) {
  return (
    <div style={{
      padding: "14px 18px 6px",
      fontSize: 10.5, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase",
      color: dark ? "rgba(255,255,255,0.45)" : "rgba(20,30,45,0.42)",
    }}>{label}</div>
  );
}

// ──────────────────────────────────────────────
// Glyphs (SF-style monochrome strokes)
// ──────────────────────────────────────────────
const ICONS = {
  home: <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M2.5 7L8 2.5 13.5 7v6.5a.5.5 0 0 1-.5.5H9.5v-4h-3v4H3a.5.5 0 0 1-.5-.5V7z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>,
  plus: <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  doc:  <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M4 2h5l3 3v9H4V2z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/><path d="M9 2v3h3" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>,
  tag:  <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M2 2v5.5L8.5 14l5.5-5.5L7.5 2H2z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/><circle cx="5" cy="5" r="0.9" fill="currentColor"/></svg>,
  gear: <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.3"/><path d="M8 1.5v2M8 12.5v2M14.5 8h-2M3.5 8h-2M12.6 3.4l-1.4 1.4M4.8 11.2l-1.4 1.4M12.6 12.6l-1.4-1.4M4.8 4.8L3.4 3.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  building: <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 14V4l5-2 5 2v10" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/><path d="M6 14v-3h4v3M6 7h1M9 7h1M6 9.5h1M9 9.5h1" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/></svg>,
  folder: <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M2 4.5A1.5 1.5 0 0 1 3.5 3h2.3l1.4 1.5h5.3A1.5 1.5 0 0 1 14 6v6.5A1.5 1.5 0 0 1 12.5 14h-9A1.5 1.5 0 0 1 2 12.5v-8z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>,
  person: <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="5.5" r="2.4" stroke="currentColor" strokeWidth="1.3"/><path d="M3 13.5c.8-2.4 2.8-3.6 5-3.6s4.2 1.2 5 3.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
};

// ──────────────────────────────────────────────
// Sidebar — subtle glass panel
// ──────────────────────────────────────────────
function Sidebar({ route, setRoute, dark, launchCount }) {
  const glassBg = dark
    ? "rgba(22,32,46,0.55)"
    : "rgba(230,240,248,0.50)";
  return (
    <div style={{
      width: 232, flexShrink: 0, position: "relative",
      display: "flex", flexDirection: "column",
    }}>
      {/* glass fill */}
      <div style={{
        position: "absolute", inset: 0,
        background: glassBg,
        backdropFilter: "blur(42px) saturate(180%)",
        WebkitBackdropFilter: "blur(42px) saturate(180%)",
        borderRight: dark ? "0.5px solid rgba(255,255,255,0.08)" : "0.5px solid rgba(255,255,255,0.5)",
      }} />
      {/* inner highlight */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 1, height: 1,
        background: dark ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.5)",
      }} />

      <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", height: "100%" }}>
        {/* traffic lights strip */}
        <div style={{ height: 40, display: "flex", alignItems: "center", padding: "0 14px" }}>
          <TrafficLights />
        </div>

        {/* Brand */}
        <div style={{ padding: "4px 16px 12px", display: "flex", alignItems: "center", gap: 9 }}>
          <div style={{
            width: 26, height: 26, borderRadius: 7,
            background: "linear-gradient(135deg, #007aff 0%, #0a5fd4 100%)",
            boxShadow: "0 1px 2px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.35)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M3 13.5L8 2.5l5 11-5-2.5-5 2.5z" fill="#fff"/>
            </svg>
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: dark ? "#fff" : "#14223a", letterSpacing: "-0.005em" }}>Launch Agent</div>
            <div style={{ fontSize: 11, color: dark ? "rgba(255,255,255,0.5)" : "rgba(20,34,58,0.55)" }}>Clarence Valley Realty</div>
          </div>
        </div>

        <div style={{ flex: 1, overflow: "auto", paddingBottom: 10 }}>
          <SidebarHeader label="Workspace" dark={dark} />
          <SidebarItem icon={ICONS.home} label="Dashboard" selected={route==='dashboard'} onClick={() => setRoute('dashboard')} dark={dark} />
          <SidebarItem icon={ICONS.plus} label="New launch" selected={route==='new'} onClick={() => setRoute('new')} dark={dark} />
          <SidebarItem icon={ICONS.folder} label="All launches" dark={dark} badge={launchCount} />
          <SidebarItem icon={ICONS.tag}  label="Brand preset" dark={dark} />

          <SidebarHeader label="Recent" dark={dark} />
          <SidebarItem icon={ICONS.doc} label="47 Bligh St, Grafton" selected={route==='results'} onClick={() => setRoute('results')} dark={dark} />
          <SidebarItem icon={ICONS.doc} label="12 Seaview Tce, Yamba" dark={dark} />
          <SidebarItem icon={ICONS.doc} label="22 Riverbank Pde" dark={dark} />

          <SidebarHeader label="Account" dark={dark} />
          <SidebarItem icon={ICONS.person} label="Team" dark={dark} />
          <SidebarItem icon={ICONS.gear} label="Settings" dark={dark} />
        </div>

        {/* AI provider status */}
        <div style={{ padding: "10px 14px", borderTop: dark ? "0.5px solid rgba(255,255,255,0.08)" : "0.5px solid rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize: 10.5, color: dark ? "rgba(255,255,255,0.5)" : "rgba(20,34,58,0.55)", marginBottom: 3, letterSpacing: "0.04em", textTransform: "uppercase", fontWeight: 600 }}>AI Provider</div>
          <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12, color: dark ? "#fff" : "#14223a", fontWeight: 500 }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#28c840", boxShadow: "0 0 0 2px rgba(40,200,64,0.2)" }} />
            Anthropic · Claude
          </div>
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────
// Window frame
// ──────────────────────────────────────────────
function WindowFrame({ dark, children }) {
  return (
    <div style={{
      width: 1280, height: 820, borderRadius: 12, overflow: "hidden",
      background: dark ? "#0f1823" : "#f5f7fb",
      boxShadow: dark
        ? "0 0 0 0.5px rgba(255,255,255,0.08), 0 30px 80px rgba(0,0,0,0.55)"
        : "0 0 0 0.5px rgba(0,0,0,0.1), 0 30px 80px rgba(0,0,0,0.28)",
      display: "flex", position: "relative",
      fontFamily: FONT,
      color: dark ? "#e6ecf3" : "#14223a",
    }}>
      {children}
    </div>
  );
}

// ──────────────────────────────────────────────
// Toolbar — glass strip above content
// ──────────────────────────────────────────────
function Toolbar({ title, subtitle, actions, dark }) {
  return (
    <div style={{
      height: 52, flexShrink: 0,
      display: "flex", alignItems: "center", gap: 12,
      padding: "0 18px",
      borderBottom: dark ? "0.5px solid rgba(255,255,255,0.07)" : "0.5px solid rgba(0,0,0,0.06)",
      background: dark ? "rgba(18,27,40,0.6)" : "rgba(255,255,255,0.55)",
      backdropFilter: "blur(30px) saturate(180%)",
      WebkitBackdropFilter: "blur(30px) saturate(180%)",
      position: "relative", zIndex: 2,
    }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: "-0.01em", color: dark ? "#fff" : "#14223a" }}>{title}</div>
        {subtitle && (
          <div style={{ fontSize: 11, color: dark ? "rgba(255,255,255,0.55)" : "rgba(20,34,58,0.55)", marginTop: 1 }}>{subtitle}</div>
        )}
      </div>
      {actions}
    </div>
  );
}

Object.assign(window, {
  FONT, FONT_TEXT,
  CoastalBackground, TrafficLights, Sidebar, WindowFrame, Toolbar, ICONS,
});
