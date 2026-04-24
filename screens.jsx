// screens.jsx — Dashboard, New Launch, Results

// ───────────────────────────────────────
// Dashboard
// ───────────────────────────────────────
function DashboardScreen({ dark, onNew, launches, onOpen }) {
  const metrics = [
    { label: "Active campaigns", value: "7", sub: "2 launching this week" },
    { label: "Packs generated", value: "34", sub: "This month" },
    { label: "Avg. time to launch", value: "11m", sub: "From intake → live" },
  ];
  return (
    <div style={{ padding: "24px 28px 32px", maxWidth: 1000, margin: "0 auto" }}>
      {/* Hero row */}
      <div style={{
        display: "flex", alignItems: "flex-end", justifyContent: "space-between",
        gap: 20,
        marginBottom: 22,
      }}>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontSize: 12, color: dark ? "rgba(255,255,255,0.55)" : "rgba(20,34,58,0.55)", marginBottom: 6 }}>Friday, 24 April 2026</div>
          <div style={{ fontSize: 26, fontWeight: 600, letterSpacing: "-0.02em", color: dark ? "#fff" : "#14223a", whiteSpace: "nowrap" }}>Good afternoon, Ava.</div>
          <div style={{ fontSize: 14, color: dark ? "rgba(255,255,255,0.6)" : "rgba(20,34,58,0.6)", marginTop: 4 }}>Three listings go live this weekend.</div>
        </div>
        <Button primary onClick={onNew} dark={dark} icon={<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 2v8M2 6h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>}>
          New launch
        </Button>
      </div>

      {/* Metrics */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 22 }}>
        {metrics.map((m) => (
          <Card key={m.label} dark={dark} pad={16}>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase", color: dark ? "rgba(255,255,255,0.55)" : "rgba(20,34,58,0.55)" }}>{m.label}</div>
            <div style={{ fontSize: 28, fontWeight: 600, letterSpacing: "-0.02em", color: dark ? "#fff" : "#14223a", marginTop: 6 }}>{m.value}</div>
            <div style={{ fontSize: 12, color: dark ? "rgba(255,255,255,0.5)" : "rgba(20,34,58,0.55)", marginTop: 2 }}>{m.sub}</div>
          </Card>
        ))}
      </div>

      {/* Recent launches */}
      <SectionHeading dark={dark}>Recent launches</SectionHeading>
      <Card dark={dark} pad={0}>
        <div style={{
          display: "grid", gridTemplateColumns: "1.6fr 0.8fr 0.5fr 0.8fr 0.6fr 60px",
          padding: "10px 16px",
          fontSize: 11, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase",
          color: dark ? "rgba(255,255,255,0.5)" : "rgba(20,34,58,0.5)",
          borderBottom: dark ? "0.5px solid rgba(255,255,255,0.08)" : "0.5px solid rgba(10,20,40,0.06)",
        }}>
          <div>Property</div>
          <div>Type</div>
          <div>Beds</div>
          <div>Status</div>
          <div>Updated</div>
          <div></div>
        </div>
        {launches.map((l, i) => (
          <div key={l.id}
            onClick={() => onOpen && onOpen(l.id)}
            style={{
              display: "grid", gridTemplateColumns: "1.6fr 0.8fr 0.5fr 0.8fr 0.6fr 60px",
              alignItems: "center",
              padding: "12px 16px",
              fontSize: 13,
              borderBottom: i < launches.length - 1 ? (dark ? "0.5px solid rgba(255,255,255,0.05)" : "0.5px solid rgba(10,20,40,0.04)") : "none",
              color: dark ? "#e6ecf3" : "#14223a",
              cursor: "default",
            }}
          >
            <div style={{ fontWeight: 500 }}>{l.address}</div>
            <div style={{ color: dark ? "rgba(255,255,255,0.65)" : "rgba(20,34,58,0.65)" }}>{l.type}</div>
            <div style={{ color: dark ? "rgba(255,255,255,0.65)" : "rgba(20,34,58,0.65)" }}>{l.beds}</div>
            <div>
              <Pill tone={l.status === "Live" ? "live" : l.status === "Sold" ? "sold" : "offer"} dark={dark}>{l.status}</Pill>
            </div>
            <div style={{ color: dark ? "rgba(255,255,255,0.55)" : "rgba(20,34,58,0.55)", fontSize: 12 }}>{l.date}</div>
            <div style={{ textAlign: "right", color: dark ? "rgba(255,255,255,0.4)" : "rgba(20,34,58,0.4)" }}>›</div>
          </div>
        ))}
      </Card>

      {/* Brand status strip */}
      <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <Card dark={dark}>
          <SectionHeading dark={dark} style={{ marginBottom: 6 }}>Brand preset</SectionHeading>
          <div style={{ fontSize: 14, fontWeight: 500, color: dark ? "#fff" : "#14223a" }}>Clarence Valley Realty</div>
          <div style={{ fontSize: 12, color: dark ? "rgba(255,255,255,0.55)" : "rgba(20,34,58,0.6)", marginTop: 3 }}>Tone: warm-professional · CTA: “Inspect this Saturday”</div>
          <div style={{ marginTop: 12, display: "flex", gap: 6, flexWrap: "wrap" }}>
            <Pill dark={dark}>No "nestled"</Pill>
            <Pill dark={dark}>No "rare opportunity"</Pill>
            <Pill dark={dark}>No "must-see"</Pill>
          </div>
        </Card>
        <Card dark={dark}>
          <SectionHeading dark={dark} style={{ marginBottom: 6 }}>This week</SectionHeading>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              { when: "Sat 10:00", what: "Open — 47 Bligh St, Grafton" },
              { when: "Sat 11:30", what: "Open — 12 Seaview Tce, Yamba" },
              { when: "Mon 17:00", what: "Vendor preview — 8/44 Fitzroy St" },
            ].map((e) => (
              <div key={e.when} style={{ display: "flex", gap: 10, alignItems: "baseline", fontSize: 13 }}>
                <div style={{ width: 70, color: dark ? "rgba(255,255,255,0.55)" : "rgba(20,34,58,0.55)", fontVariantNumeric: "tabular-nums" }}>{e.when}</div>
                <div style={{ color: dark ? "#fff" : "#14223a" }}>{e.what}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ───────────────────────────────────────
// Campaign angle card
// ───────────────────────────────────────
const ANGLE_GLYPHS = {
  family: <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><circle cx="6" cy="7" r="2" stroke="currentColor" strokeWidth="1.3"/><circle cx="14" cy="7" r="2" stroke="currentColor" strokeWidth="1.3"/><path d="M3 15c0-2 1.5-3.5 3-3.5s3 1.5 3 3.5M11 15c0-2 1.5-3.5 3-3.5s3 1.5 3 3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  investor: <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M3 15l4-4 3 3 7-7M13 7h4v4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  firsthome: <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M3 9l7-5 7 5v7H3V9z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/><path d="M8 16v-4h4v4" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>,
  prestige: <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M3 8l3 7h8l3-7-4 2-3-5-3 5-4-2z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>,
  development: <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M3 16V6h5v10M8 16V3h5v13M13 16V9h4v7" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>,
  acreage: <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M2 15l4-6 3 4 3-3 6 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/><circle cx="15" cy="5" r="2" stroke="currentColor" strokeWidth="1.3"/></svg>,
  coastal: <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M2 10c2-2 3-2 5 0s3 2 5 0 3-2 5 0M2 14c2-2 3-2 5 0s3 2 5 0 3-2 5 0" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  renovator: <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M4 15h12M6 15l2-7h4l2 7M9 5l1-2h0l1 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  downsizer: <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M4 16h12V8L10 4 4 8v8z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>,
  entry: <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M5 17V7l5-3 5 3v10M8 17v-5h4v5" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>,
  lowmaint: <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="6" stroke="currentColor" strokeWidth="1.3"/><path d="M10 6v4l2.5 2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
};

function AngleCard({ angle, selected, onSelect, dark }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onClick={onSelect}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        padding: "12px 13px",
        borderRadius: 9,
        background: selected
          ? (dark ? "rgba(0,122,255,0.18)" : "rgba(0,122,255,0.09)")
          : dark ? (hover ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.04)") : (hover ? "#fff" : "rgba(255,255,255,0.75)"),
        border: "0.5px solid " + (selected ? "#007aff" : (dark ? "rgba(255,255,255,0.1)" : "rgba(10,20,40,0.1)")),
        boxShadow: selected ? "0 0 0 2.5px rgba(0,122,255,0.15)" : "none",
        cursor: "default",
        transition: "all 120ms",
        display: "flex", flexDirection: "column", gap: 8,
      }}
    >
      <div style={{ color: selected ? "#007aff" : (dark ? "rgba(255,255,255,0.8)" : "rgba(20,34,58,0.75)") }}>
        {ANGLE_GLYPHS[angle.id] || ANGLE_GLYPHS.family}
      </div>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: dark ? "#fff" : "#14223a", letterSpacing: "-0.005em" }}>{angle.label}</div>
        <div style={{ fontSize: 11.5, color: dark ? "rgba(255,255,255,0.55)" : "rgba(20,34,58,0.6)", marginTop: 2, lineHeight: 1.35 }}>{angle.line}</div>
      </div>
    </div>
  );
}

// ───────────────────────────────────────
// New Launch (intake)
// ───────────────────────────────────────
function NewLaunchScreen({ dark, onGenerate, onCancel, seedKey = "grafton" }) {
  const seed = (MOCK_PROPERTIES[seedKey] && MOCK_PROPERTIES[seedKey].data) || SAMPLE_PROPERTY;
  const [p, setP] = React.useState({ ...seed });
  const [angle, setAngle] = React.useState(seed.campaignAngle || "family");
  const [activeSeed, setActiveSeed] = React.useState(seedKey);
  const set = (k, v) => setP(prev => ({ ...prev, [k]: v }));
  const loadSample = (id) => {
    const s = MOCK_PROPERTIES[id];
    if (!s) return;
    setActiveSeed(id);
    setP({ ...s.data });
    setAngle(s.data.campaignAngle || "family");
  };

  return (
    <div style={{ padding: "24px 28px 36px", maxWidth: 960, margin: "0 auto" }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 16, marginBottom: 18 }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", color: dark ? "rgba(255,255,255,0.5)" : "rgba(20,34,58,0.55)" }}>New launch</div>
          <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.015em", color: dark ? "#fff" : "#14223a", marginTop: 3 }}>Property intake</div>
          <div style={{ fontSize: 13, color: dark ? "rgba(255,255,255,0.6)" : "rgba(20,34,58,0.6)", marginTop: 3 }}>Enter the listing details and pick a campaign angle — Launch Agent will generate the full pack.</div>
        </div>
        <div style={{
          display: "flex", alignItems: "center", gap: 4, flexShrink: 0,
          padding: 3, borderRadius: 9,
          background: dark ? "rgba(255,255,255,0.06)" : "rgba(10,20,40,0.05)",
          border: "0.5px solid " + (dark ? "rgba(255,255,255,0.08)" : "rgba(10,20,40,0.06)"),
        }}>
          <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase", color: dark ? "rgba(255,255,255,0.55)" : "rgba(20,34,58,0.55)", padding: "0 8px" }}>Sample</span>
          {Object.values(MOCK_PROPERTIES).map(m => (
            <div
              key={m.id}
              onClick={() => loadSample(m.id)}
              title={m.sub}
              style={{
                padding: "6px 11px", borderRadius: 7,
                fontSize: 12, fontWeight: activeSeed === m.id ? 600 : 500,
                background: activeSeed === m.id ? (dark ? "rgba(255,255,255,0.12)" : "#fff") : "transparent",
                color: activeSeed === m.id ? (dark ? "#fff" : "#14223a") : (dark ? "rgba(255,255,255,0.65)" : "rgba(20,34,58,0.65)"),
                boxShadow: activeSeed === m.id ? "0 1px 2px rgba(0,0,0,0.08)" : "none",
                cursor: "default",
                whiteSpace: "nowrap",
                transition: "all 120ms",
              }}
            >{m.label.split(',')[0]}</div>
          ))}
        </div>
      </div>

      {/* Address block */}
      <Card dark={dark} style={{ marginBottom: 14 }}>
        <SectionHeading dark={dark}>Address</SectionHeading>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1.3fr 0.8fr 0.9fr", gap: 10 }}>
          <Field dark={dark} label="Street address" value={p.address} onChange={(v) => set("address", v)} />
          <Field dark={dark} label="Suburb" value={p.suburb} onChange={(v) => set("suburb", v)} />
          <Field dark={dark} label="State" value={p.state} onChange={(v) => set("state", v)} />
          <Field dark={dark} label="Postcode" value={p.postcode} onChange={(v) => set("postcode", v)} />
        </div>
      </Card>

      {/* Property details */}
      <Card dark={dark} style={{ marginBottom: 14 }}>
        <SectionHeading dark={dark}>Property details</SectionHeading>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 10 }}>
          <Field dark={dark} label="Type" value={p.propertyType} onChange={(v) => set("propertyType", v)} />
          <Field dark={dark} label="Bedrooms" value={String(p.bedrooms)} onChange={(v) => set("bedrooms", v)} />
          <Field dark={dark} label="Bathrooms" value={String(p.bathrooms)} onChange={(v) => set("bathrooms", v)} />
          <Field dark={dark} label="Car spaces" value={String(p.carSpaces)} onChange={(v) => set("carSpaces", v)} />
          <Field dark={dark} label="Land size" value={p.landSize} onChange={(v) => set("landSize", v)} />
          <Field dark={dark} label="Sale method" value={p.saleMethod} onChange={(v) => set("saleMethod", v)} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <Field dark={dark} label="Price guide" value={p.priceGuide} onChange={(v) => set("priceGuide", v)} />
          <Field dark={dark} label="Inspection details" value={p.inspection} onChange={(v) => set("inspection", v)} />
        </div>
      </Card>

      {/* Context */}
      <Card dark={dark} style={{ marginBottom: 14 }}>
        <SectionHeading dark={dark}>Context & notes</SectionHeading>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Field dark={dark} multiline label="Key features" value={p.keyFeatures} onChange={(v) => set("keyFeatures", v)} />
          <Field dark={dark} multiline label="Agent notes" value={p.agentNotes} onChange={(v) => set("agentNotes", v)} />
          <Field dark={dark} label="Target buyer" value={p.targetBuyer} onChange={(v) => set("targetBuyer", v)} />
        </div>
      </Card>

      {/* Angle */}
      <Card dark={dark} style={{ marginBottom: 18 }}>
        <SectionHeading dark={dark}>Campaign angle</SectionHeading>
        <div style={{ fontSize: 12.5, color: dark ? "rgba(255,255,255,0.6)" : "rgba(20,34,58,0.6)", marginBottom: 12, marginTop: -4 }}>
          Strategy comes before the copy. Pick the buyer angle that best matches this listing.
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
          {CAMPAIGN_ANGLES.map(a => (
            <AngleCard key={a.id} angle={a} selected={angle === a.id} onSelect={() => setAngle(a.id)} dark={dark} />
          ))}
        </div>
      </Card>

      {/* Footer actions */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "12px 14px",
        borderRadius: 10,
        background: dark ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.7)",
        border: "0.5px solid " + (dark ? "rgba(255,255,255,0.08)" : "rgba(10,20,40,0.08)"),
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}>
        <div style={{ fontSize: 12, color: dark ? "rgba(255,255,255,0.6)" : "rgba(20,34,58,0.6)" }}>
          Will generate: listing copy · social pack · email pack · SMS · video scripts · agent pack
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Button dark={dark} onClick={onCancel}>Cancel</Button>
          <Button primary dark={dark} onClick={() => onGenerate(p, angle)} icon={
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l2.5 2.5L10 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
          }>
            Generate launch pack
          </Button>
        </div>
      </div>
    </div>
  );
}

// ───────────────────────────────────────
// Generating overlay
// ───────────────────────────────────────
function GeneratingOverlay({ dark, steps, done }) {
  return (
    <div style={{
      position: "absolute", inset: 0, zIndex: 50,
      display: "flex", alignItems: "center", justifyContent: "center",
      background: dark ? "rgba(10,16,26,0.65)" : "rgba(230,240,248,0.65)",
      backdropFilter: "blur(30px) saturate(180%)",
      WebkitBackdropFilter: "blur(30px) saturate(180%)",
    }}>
      <div style={{
        width: 420, padding: 24, borderRadius: 14,
        background: dark ? "rgba(24,34,50,0.85)" : "rgba(255,255,255,0.92)",
        border: "0.5px solid " + (dark ? "rgba(255,255,255,0.1)" : "rgba(10,20,40,0.1)"),
        boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: "linear-gradient(135deg, #007aff 0%, #0a5fd4 100%)",
            display: "flex", alignItems: "center", justifyContent: "center",
            animation: "la-pulse 1.4s ease-in-out infinite",
          }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 13.5L8 2.5l5 11-5-2.5-5 2.5z" fill="#fff"/>
            </svg>
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: dark ? "#fff" : "#14223a" }}>Generating launch pack</div>
            <div style={{ fontSize: 12, color: dark ? "rgba(255,255,255,0.55)" : "rgba(20,34,58,0.55)" }}>Claude · {Math.round(done / steps.length * 100)}%</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {steps.map((s, i) => {
            const state = i < done ? "done" : i === done ? "active" : "pending";
            return (
              <div key={s} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13 }}>
                <div style={{ width: 16, height: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {state === "done" && (
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6.5" fill="#28c840"/><path d="M4 7l2 2 4-4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  )}
                  {state === "active" && (
                    <div style={{
                      width: 12, height: 12, borderRadius: "50%",
                      border: "1.5px solid " + (dark ? "rgba(255,255,255,0.2)" : "rgba(10,20,40,0.15)"),
                      borderTopColor: "#007aff",
                      animation: "la-spin 0.8s linear infinite",
                    }} />
                  )}
                  {state === "pending" && (
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: dark ? "rgba(255,255,255,0.15)" : "rgba(10,20,40,0.12)" }} />
                  )}
                </div>
                <span style={{
                  color: state === "pending"
                    ? (dark ? "rgba(255,255,255,0.4)" : "rgba(20,34,58,0.4)")
                    : (dark ? "#fff" : "#14223a"),
                  fontWeight: state === "active" ? 500 : 400,
                }}>{s}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ───────────────────────────────────────
// Results — tabbed output view
// ───────────────────────────────────────
const RESULT_TABS = [
  { id: "listing", label: "Listing copy" },
  { id: "social",  label: "Social pack" },
  { id: "email",   label: "Email pack" },
  { id: "sms",     label: "SMS pack" },
  { id: "video",   label: "Video pack" },
  { id: "agent",   label: "Agent pack" },
];

function OutputBlock({ title, text, dark, mono }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
        <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: "0.03em", textTransform: "uppercase", color: dark ? "rgba(255,255,255,0.55)" : "rgba(20,34,58,0.55)" }}>{title}</div>
        <CopyButton text={text} dark={dark} />
      </div>
      <div style={{
        padding: "10px 12px", borderRadius: 8,
        background: dark ? "rgba(255,255,255,0.04)" : "rgba(10,20,40,0.025)",
        border: "0.5px solid " + (dark ? "rgba(255,255,255,0.07)" : "rgba(10,20,40,0.05)"),
        fontSize: 13, lineHeight: 1.55,
        color: dark ? "rgba(255,255,255,0.88)" : "rgba(20,34,58,0.88)",
        whiteSpace: "pre-wrap",
        fontFamily: mono ? "ui-monospace, SFMono-Regular, Menlo, monospace" : "inherit",
      }}>{text}</div>
    </div>
  );
}

function ListingTab({ pack, dark }) {
  const L = pack.listing;
  return (
    <div>
      <OutputBlock title="Headline" text={L.headline} dark={dark} />
      <OutputBlock title="Short summary" text={L.shortSummary} dark={dark} />
      <OutputBlock title="Full REA / Domain description" text={L.listingDescription} dark={dark} />
      <div style={{ marginBottom: 14 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
          <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: "0.03em", textTransform: "uppercase", color: dark ? "rgba(255,255,255,0.55)" : "rgba(20,34,58,0.55)" }}>Feature bullets</div>
          <CopyButton text={L.featureBullets.map(b => "• " + b).join("\n")} dark={dark} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
          {L.featureBullets.map((b, i) => (
            <div key={i} style={{
              padding: "8px 10px", borderRadius: 7,
              background: dark ? "rgba(255,255,255,0.04)" : "rgba(10,20,40,0.025)",
              fontSize: 12.5, color: dark ? "rgba(255,255,255,0.85)" : "rgba(20,34,58,0.85)",
              display: "flex", gap: 7,
            }}>
              <span style={{ color: "#007aff" }}>◆</span>
              <span>{b}</span>
            </div>
          ))}
        </div>
      </div>
      <OutputBlock title="Buyer hook" text={L.buyerHook} dark={dark} />
      <div>
        <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: "0.03em", textTransform: "uppercase", color: dark ? "rgba(255,255,255,0.55)" : "rgba(20,34,58,0.55)", marginBottom: 6 }}>SEO keywords</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {L.keywords.map(k => <Pill key={k} tone="accent" dark={dark}>{k}</Pill>)}
        </div>
      </div>
    </div>
  );
}

function SocialTab({ pack, dark }) {
  const S = pack.social;
  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: "0.03em", textTransform: "uppercase", color: dark ? "rgba(255,255,255,0.55)" : "rgba(20,34,58,0.55)", marginBottom: 8 }}>Instagram captions</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {S.instagram.map((c, i) => (
            <div key={i} style={{
              padding: "10px 12px", borderRadius: 8,
              background: dark ? "rgba(255,255,255,0.04)" : "rgba(10,20,40,0.025)",
              display: "flex", justifyContent: "space-between", gap: 10, fontSize: 13, lineHeight: 1.5,
              color: dark ? "rgba(255,255,255,0.88)" : "rgba(20,34,58,0.88)",
            }}>
              <span>{c}</span>
              <CopyButton text={c} dark={dark} />
            </div>
          ))}
        </div>
      </div>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: "0.03em", textTransform: "uppercase", color: dark ? "rgba(255,255,255,0.55)" : "rgba(20,34,58,0.55)", marginBottom: 8 }}>Facebook captions</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {S.facebook.map((c, i) => (
            <div key={i} style={{
              padding: "10px 12px", borderRadius: 8,
              background: dark ? "rgba(255,255,255,0.04)" : "rgba(10,20,40,0.025)",
              display: "flex", justifyContent: "space-between", gap: 10, fontSize: 13, lineHeight: 1.5,
              color: dark ? "rgba(255,255,255,0.88)" : "rgba(20,34,58,0.88)",
            }}>
              <span>{c}</span>
              <CopyButton text={c} dark={dark} />
            </div>
          ))}
        </div>
      </div>
      <OutputBlock title="Teaser" text={S.teaser} dark={dark} />
      <OutputBlock title="Just listed" text={S.justListed} dark={dark} />
      <OutputBlock title="Open home reminder" text={S.openHome} dark={dark} />
    </div>
  );
}

function EmailTab({ pack, dark }) {
  const E = pack.email;
  return (
    <div>
      <OutputBlock title={"Buyer database · subject: " + E.buyerSubject} text={E.buyerBody} dark={dark} />
      <OutputBlock title={"Vendor preview · subject: " + E.vendorSubject} text={E.vendorBody} dark={dark} />
      <OutputBlock title={"Internal team · subject: " + E.teamSubject} text={"Team — 47 Bligh Street, Grafton is now live.\n\n4 bed / 2 bath / 2 car · 765sqm · $695K–$745K\nOpen Sat 10:00am. Brochure uploaded to shared drive.\n\n— Ava"} dark={dark} />
      <OutputBlock title="Open home reminder" text={E.openHomeReminder} dark={dark} />
    </div>
  );
}

function SmsTab({ pack, dark }) {
  const S = pack.sms;
  return (
    <div>
      <OutputBlock title="Buyer SMS" text={S.buyer} dark={dark} mono />
      <OutputBlock title="Open home reminder SMS" text={S.openHome} dark={dark} mono />
      <OutputBlock title="Price update SMS" text={S.priceUpdate} dark={dark} mono />
    </div>
  );
}

function VideoTab({ pack, dark }) {
  const V = pack.video;
  return (
    <div>
      <OutputBlock title="15-second Reel script" text={V.reel15} dark={dark} />
      <OutputBlock title="30-second Reel script" text={V.reel30} dark={dark} />
      <OutputBlock title="Agent voiceover" text={V.voiceover} dark={dark} />
      <OutputBlock title="Walk-through structure" text={V.walkthrough} dark={dark} mono />
      <div>
        <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: "0.03em", textTransform: "uppercase", color: dark ? "rgba(255,255,255,0.55)" : "rgba(20,34,58,0.55)", marginBottom: 8 }}>Suggested shot list</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
          {V.shotList.map((s, i) => (
            <div key={i} style={{
              padding: "8px 10px", borderRadius: 7,
              background: dark ? "rgba(255,255,255,0.04)" : "rgba(10,20,40,0.025)",
              fontSize: 12.5, color: dark ? "rgba(255,255,255,0.85)" : "rgba(20,34,58,0.85)",
              display: "flex", gap: 7,
            }}>
              <span style={{ color: "#007aff", fontVariantNumeric: "tabular-nums", minWidth: 18 }}>{String(i+1).padStart(2,'0')}</span>
              <span>{s}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AgentTab({ pack, dark }) {
  const A = pack.agent;
  return (
    <div>
      <OutputBlock title="30-second elevator pitch" text={A.elevator} dark={dark} />
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: "0.03em", textTransform: "uppercase", color: dark ? "rgba(255,255,255,0.55)" : "rgba(20,34,58,0.55)", marginBottom: 8 }}>Open home talking points</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {A.talkingPoints.map((t, i) => (
            <div key={i} style={{
              padding: "8px 10px", borderRadius: 7,
              background: dark ? "rgba(255,255,255,0.04)" : "rgba(10,20,40,0.025)",
              fontSize: 13, color: dark ? "rgba(255,255,255,0.88)" : "rgba(20,34,58,0.88)",
            }}>{t}</div>
          ))}
        </div>
      </div>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: "0.03em", textTransform: "uppercase", color: dark ? "rgba(255,255,255,0.55)" : "rgba(20,34,58,0.55)", marginBottom: 8 }}>Buyer FAQ</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {A.faq.map((f, i) => (
            <div key={i} style={{
              padding: "10px 12px", borderRadius: 8,
              background: dark ? "rgba(255,255,255,0.04)" : "rgba(10,20,40,0.025)",
            }}>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: dark ? "#fff" : "#14223a", marginBottom: 3 }}>Q. {f.q}</div>
              <div style={{ fontSize: 12.5, color: dark ? "rgba(255,255,255,0.75)" : "rgba(20,34,58,0.72)", lineHeight: 1.5 }}>{f.a}</div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: "0.03em", textTransform: "uppercase", color: dark ? "rgba(255,255,255,0.55)" : "rgba(20,34,58,0.55)", marginBottom: 8 }}>Objection handling</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {A.objections.map((o, i) => (
            <div key={i} style={{
              padding: "10px 12px", borderRadius: 8,
              background: dark ? "rgba(255,120,80,0.08)" : "rgba(255,120,80,0.06)",
              border: "0.5px solid " + (dark ? "rgba(255,140,100,0.2)" : "rgba(255,120,80,0.18)"),
            }}>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: dark ? "#ffb89a" : "#c25a1e", marginBottom: 3 }}>“{o.o}”</div>
              <div style={{ fontSize: 12.5, color: dark ? "rgba(255,255,255,0.8)" : "rgba(20,34,58,0.78)", lineHeight: 1.5 }}>{o.r}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ResultsScreen({ dark, pack, property, angleId, onNew, onRegenerate }) {
  const [tab, setTab] = React.useState("listing");
  const angle = CAMPAIGN_ANGLES.find(a => a.id === angleId) || CAMPAIGN_ANGLES[0];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Header */}
      <div style={{ padding: "22px 28px 0", maxWidth: 1000, margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 20, marginBottom: 16 }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <Pill tone="live" dark={dark}>● Live</Pill>
              <Pill tone="accent" dark={dark}>{angle.label}</Pill>
              <span style={{ fontSize: 12, color: dark ? "rgba(255,255,255,0.5)" : "rgba(20,34,58,0.5)" }}>Generated just now · Claude 3.5 Sonnet</span>
            </div>
            <div style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.02em", color: dark ? "#fff" : "#14223a" }}>
              {property.address}, {property.suburb}
            </div>
            <div style={{ fontSize: 13, color: dark ? "rgba(255,255,255,0.6)" : "rgba(20,34,58,0.6)", marginTop: 2 }}>
              {property.bedrooms} bed · {property.bathrooms} bath · {property.carSpaces} car · {property.landSize} · {property.priceGuide}
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
            <Button dark={dark} onClick={onRegenerate}>Regenerate</Button>
            <Button dark={dark}>Export PDF</Button>
            <Button primary dark={dark} onClick={onNew}>New launch</Button>
          </div>
        </div>

        {/* Tabs — segmented control */}
        <div style={{
          display: "inline-flex",
          padding: 3,
          borderRadius: 9,
          background: dark ? "rgba(255,255,255,0.06)" : "rgba(10,20,40,0.05)",
          border: "0.5px solid " + (dark ? "rgba(255,255,255,0.08)" : "rgba(10,20,40,0.06)"),
        }}>
          {RESULT_TABS.map(t => (
            <div
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                padding: "6px 13px", borderRadius: 7,
                fontSize: 12.5, fontWeight: tab === t.id ? 600 : 500,
                background: tab === t.id ? (dark ? "rgba(255,255,255,0.12)" : "#fff") : "transparent",
                color: tab === t.id ? (dark ? "#fff" : "#14223a") : (dark ? "rgba(255,255,255,0.65)" : "rgba(20,34,58,0.65)"),
                boxShadow: tab === t.id ? "0 1px 2px rgba(0,0,0,0.08)" : "none",
                cursor: "default",
                transition: "all 120ms",
                whiteSpace: "nowrap",
              }}
            >{t.label}</div>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div style={{ flex: 1, overflow: "auto", padding: "18px 28px 32px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <Card dark={dark} pad={20}>
            {tab === "listing" && <ListingTab pack={pack} dark={dark} />}
            {tab === "social"  && <SocialTab  pack={pack} dark={dark} />}
            {tab === "email"   && <EmailTab   pack={pack} dark={dark} />}
            {tab === "sms"     && <SmsTab     pack={pack} dark={dark} />}
            {tab === "video"   && <VideoTab   pack={pack} dark={dark} />}
            {tab === "agent"   && <AgentTab   pack={pack} dark={dark} />}
          </Card>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  DashboardScreen, NewLaunchScreen, ResultsScreen, GeneratingOverlay,
});
