// ui.jsx — Reusable bits: buttons, cards, pills, fields

function Button({ children, primary, onClick, disabled, dark, icon, style = {} }) {
  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);
  const base = {
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6,
    height: 30, padding: "0 13px", borderRadius: 7,
    fontSize: 13, fontWeight: 500, letterSpacing: "-0.005em",
    border: "0.5px solid", cursor: disabled ? "default" : "default",
    transition: "transform 80ms, background 120ms, box-shadow 120ms",
    transform: active ? "scale(0.98)" : "scale(1)",
    userSelect: "none",
    opacity: disabled ? 0.5 : 1,
    whiteSpace: "nowrap",
    flexShrink: 0,
  };
  if (primary) {
    Object.assign(base, {
      background: hover && !disabled
        ? "linear-gradient(180deg, #1f8aff 0%, #0a66dc 100%)"
        : "linear-gradient(180deg, #2a90ff 0%, #0a6fe4 100%)",
      color: "#fff",
      borderColor: "rgba(0,0,0,0.15)",
      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.3), 0 1px 2px rgba(0,0,0,0.15)",
    });
  } else {
    Object.assign(base, {
      background: dark ? (hover ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.08)") : (hover ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.75)"),
      color: dark ? "#fff" : "#14223a",
      borderColor: dark ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.12)",
      boxShadow: dark ? "inset 0 0.5px 0 rgba(255,255,255,0.08)" : "inset 0 0.5px 0 rgba(255,255,255,0.5), 0 1px 1px rgba(0,0,0,0.04)",
    });
  }
  return (
    <button
      onClick={disabled ? undefined : onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setActive(false); }}
      onMouseDown={() => setActive(true)}
      onMouseUp={() => setActive(false)}
      style={{ ...base, ...style }}
    >
      {icon && <span style={{ display: "flex", alignItems: "center" }}>{icon}</span>}
      {children}
    </button>
  );
}

function Card({ children, dark, style = {}, pad = 18 }) {
  return (
    <div style={{
      background: dark ? "rgba(24,34,50,0.75)" : "#ffffff",
      border: dark ? "0.5px solid rgba(255,255,255,0.08)" : "0.5px solid rgba(10,20,40,0.08)",
      borderRadius: 10,
      padding: pad,
      boxShadow: dark ? "0 1px 0 rgba(255,255,255,0.03) inset" : "0 1px 2px rgba(10,20,40,0.04), 0 0.5px 0 rgba(255,255,255,0.8) inset",
      ...style,
    }}>{children}</div>
  );
}

function Field({ label, value, onChange, placeholder, multiline, dark, grow, width }) {
  const [focus, setFocus] = React.useState(false);
  const El = multiline ? "textarea" : "input";
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 5, flex: grow ? 1 : "initial", width }}>
      <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.03em", textTransform: "uppercase", color: dark ? "rgba(255,255,255,0.55)" : "rgba(20,34,58,0.55)" }}>{label}</span>
      <El
        value={value ?? ""}
        onChange={(e) => onChange && onChange(e.target.value)}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        placeholder={placeholder}
        rows={multiline ? 3 : undefined}
        style={{
          font: "inherit", fontSize: 13,
          color: dark ? "#fff" : "#14223a",
          background: dark ? "rgba(255,255,255,0.05)" : "#fff",
          border: "0.5px solid " + (focus ? "#007aff" : (dark ? "rgba(255,255,255,0.12)" : "rgba(10,20,40,0.14)")),
          boxShadow: focus ? "0 0 0 3px rgba(0,122,255,0.18)" : "none",
          borderRadius: 7,
          padding: multiline ? "8px 10px" : "0 10px",
          height: multiline ? "auto" : 30,
          outline: "none",
          resize: multiline ? "vertical" : "none",
          fontFamily: "inherit",
          transition: "border-color 120ms, box-shadow 120ms",
        }}
      />
    </label>
  );
}

function Pill({ children, tone = "neutral", dark }) {
  const tones = {
    live:      { bg: dark ? "rgba(40,200,64,0.2)" : "rgba(40,200,64,0.15)", fg: dark ? "#7be58c" : "#1f8a36" },
    sold:      { bg: dark ? "rgba(120,120,130,0.22)" : "rgba(120,120,130,0.15)", fg: dark ? "#c4c8d2" : "#4a5162" },
    offer:     { bg: dark ? "rgba(255,170,0,0.2)" : "rgba(255,170,0,0.18)", fg: dark ? "#f2c26a" : "#b36a00" },
    neutral:   { bg: dark ? "rgba(255,255,255,0.1)" : "rgba(10,20,40,0.06)", fg: dark ? "#e6ecf3" : "#14223a" },
    accent:    { bg: "rgba(0,122,255,0.14)", fg: "#007aff" },
  };
  const t = tones[tone];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: "2px 8px", borderRadius: 999,
      fontSize: 11, fontWeight: 500,
      background: t.bg, color: t.fg,
    }}>{children}</span>
  );
}

function SectionHeading({ children, dark, style = {} }) {
  return (
    <div style={{
      fontSize: 11, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase",
      color: dark ? "rgba(255,255,255,0.55)" : "rgba(20,34,58,0.55)",
      marginBottom: 10,
      ...style,
    }}>{children}</div>
  );
}

// Copy-to-clipboard button
function CopyButton({ text, dark }) {
  const [copied, setCopied] = React.useState(false);
  return (
    <button
      onClick={() => {
        try { navigator.clipboard && navigator.clipboard.writeText(text); } catch(e){}
        setCopied(true);
        setTimeout(() => setCopied(false), 1200);
      }}
      style={{
        display: "inline-flex", alignItems: "center", gap: 5,
        height: 24, padding: "0 9px", borderRadius: 6,
        background: copied ? "rgba(40,200,64,0.15)" : (dark ? "rgba(255,255,255,0.08)" : "rgba(10,20,40,0.05)"),
        color: copied ? (dark ? "#7be58c" : "#1f8a36") : (dark ? "rgba(255,255,255,0.78)" : "rgba(20,34,58,0.72)"),
        border: "0.5px solid " + (dark ? "rgba(255,255,255,0.1)" : "rgba(10,20,40,0.08)"),
        fontSize: 11, fontWeight: 500,
        cursor: "default",
      }}
    >
      {copied ? (
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1.5 5l2 2 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
      ) : (
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><rect x="3.5" y="3.5" width="7" height="7" rx="1.2" stroke="currentColor" strokeWidth="1.2"/><path d="M2 8.5V2.5A1 1 0 0 1 3 1.5h6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
      )}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

Object.assign(window, { Button, Card, Field, Pill, SectionHeading, CopyButton });
