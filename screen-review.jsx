// ReviewScreen.jsx — main 4-section review with left sidebar + right content (all 4 visible/scrollable)

const sections = [
  { id: "performance", label: "ผลประกอบการ / รายได้", ico: I.trending, badge: null, badgeTone: null },
  { id: "twelve", label: "วิเคราะห์ 12 ประการ", ico: I.checkCircle, badge: "10/12", badgeTone: "warn" },
  { id: "sgl", label: "ตรวจสอบ SGL", ico: I.layers, badge: "3", badgeTone: "info" },
  { id: "aml", label: "ตรวจสอบความเสี่ยง AML", ico: I.shield, badge: "1", badgeTone: "warn" },
];

const ReviewScreen = ({ request, onBack, onNavigate }) => {
  const [activeSection, setActiveSection] = React.useState("performance");
  const [decision, setDecision] = React.useState(null);
  const [comment, setComment] = React.useState("");
  const sectionRefs = React.useRef({});
  const containerRef = React.useRef(null);

  // Scroll spy
  React.useEffect(() => {
    const handler = () => {
      const top = containerRef.current?.getBoundingClientRect().top || 0;
      let cur = sections[0].id;
      for (const s of sections) {
        const el = sectionRefs.current[s.id];
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top - top < 120) cur = s.id;
      }
      setActiveSection(cur);
    };
    window.addEventListener("scroll", handler, true);
    return () => window.removeEventListener("scroll", handler, true);
  }, []);

  const scrollTo = (id) => {
    const el = sectionRefs.current[id];
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="fade-in">
      <ReviewHeader
        request={request}
        onBack={onBack}
        onPause={() => onNavigate?.("fraud", { request, mode: "pause" })}
        onFraud={() => onNavigate?.("fraud", { request, mode: "fraud" })}
      />

      <div style={{ display: "grid", gridTemplateColumns: "260px 1fr 320px", gap: 0, alignItems: "start" }}>
        {/* Left: section nav */}
        <div style={{ position: "sticky", top: 224, padding: "20px 0 20px 28px", height: "calc(100vh - 224px)", overflow: "auto" }}>
          <div style={{ fontSize: 11, color: "var(--ink-500)", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.6, padding: "0 12px 8px" }}>
            หัวข้อพิจารณา
          </div>
          <div className="col" style={{ gap: 2 }}>
            {sections.map((s, i) => {
              const active = activeSection === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => scrollTo(s.id)}
                  style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: "10px 12px",
                    border: "none", background: active ? "var(--tcg-blue-50)" : "transparent",
                    borderRadius: 8, textAlign: "left", cursor: "pointer",
                    color: active ? "var(--tcg-blue-800)" : "var(--ink-700)",
                    fontWeight: active ? 700 : 500, fontSize: 13.5,
                    position: "relative",
                  }}
                >
                  <span style={{
                    width: 22, height: 22, borderRadius: 6,
                    background: active ? "var(--tcg-blue-700)" : "var(--ink-100)",
                    color: active ? "white" : "var(--ink-600)",
                    display: "grid", placeItems: "center",
                    fontSize: 11, fontWeight: 700, flexShrink: 0,
                  }}>{i + 1}</span>
                  <span style={{ flex: 1 }}>{s.label}</span>
                  {s.badge && (
                    <span className={"badge " + (s.badgeTone === "warn" ? "badge--warn" : "badge--info")} style={{ fontSize: 10.5 }}>
                      {s.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Doc shortcut */}
          <div style={{ marginTop: 24, padding: "0 12px" }}>
            <div style={{ fontSize: 11, color: "var(--ink-500)", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 8 }}>
              เอกสารสำคัญ
            </div>
            <div className="col" style={{ gap: 4 }}>
              {DOCUMENTS.slice(0, 5).map((d) => (
                <button
                  key={d.id}
                  onClick={() => onNavigate?.("docs", { request, doc: d })}
                  style={{
                    display: "flex", alignItems: "center", gap: 8, padding: "8px 10px",
                    border: "none", background: "transparent", borderRadius: 6,
                    textAlign: "left", cursor: "pointer", fontSize: 12.5, color: "var(--ink-700)",
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = "var(--ink-100)"}
                  onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                >
                  <I.file size={13} />
                  <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {d.name}
                  </span>
                  {d.status === "ai-flag" && <I.sparkles size={12} style={{ color: "#6e3df0", flexShrink: 0 }} />}
                </button>
              ))}
              <button
                onClick={() => onNavigate?.("docs", { request })}
                style={{
                  display: "flex", alignItems: "center", gap: 8, padding: "8px 10px",
                  border: "none", background: "transparent", borderRadius: 6,
                  textAlign: "left", cursor: "pointer", fontSize: 12, color: "var(--tcg-blue-700)", fontWeight: 600,
                }}
              >
                ดูทั้งหมด ({DOCUMENTS.length}) <I.arrowRight size={11} />
              </button>
            </div>
          </div>
        </div>

        {/* Center: sections content */}
        <div ref={containerRef} style={{ padding: "20px 28px 100px" }}>
          <Section id="performance" title="1. ผลประกอบการ / รายได้" sectionRefs={sectionRefs}>
            <TabPerformance />
          </Section>
          <Section id="twelve" title="2. วิเคราะห์ 12 ประการ" sectionRefs={sectionRefs}>
            <Twelve />
          </Section>
          <Section id="sgl" title="3. ตรวจสอบ SGL — วงเงินค้ำประกันเดิม" sectionRefs={sectionRefs}>
            <SGLCheck />
          </Section>
          <Section id="aml" title="4. ตรวจสอบความเสี่ยง AML" sectionRefs={sectionRefs}>
            <AMLCheck />
          </Section>
        </div>

        {/* Right: decision panel (sticky) */}
        <DecisionPanel
          decision={decision}
          setDecision={setDecision}
          comment={comment}
          setComment={setComment}
          request={request}
          onNavigate={onNavigate}
        />
      </div>
    </div>
  );
};

const Section = ({ id, title, children, sectionRefs }) => (
  <div ref={(el) => { sectionRefs.current[id] = el; }} style={{ paddingTop: 20, marginBottom: 12 }}>
    <h2 style={{ margin: "0 0 14px", fontSize: 17, fontWeight: 700, letterSpacing: -0.2 }}>{title}</h2>
    {children}
  </div>
);

const DecisionPanel = ({ decision, setDecision, comment, setComment, request, onNavigate }) => {
  return (
    <div style={{ position: "sticky", top: 224, padding: "20px 28px 20px 0", height: "calc(100vh - 224px)", overflow: "auto" }}>
      {/* AI Recommendation */}
      <div className="ai-card" style={{ marginBottom: 14 }}>
        <div className="row" style={{ marginBottom: 8 }}>
          <span className="ai-pill"><span className="dot"></span> AI แนะนำ</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <div style={{
            width: 56, height: 56, borderRadius: "50%",
            background: "conic-gradient(var(--ok-500) 0% 78%, var(--ink-200) 78% 100%)",
            display: "grid", placeItems: "center",
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: "50%", background: "white",
              display: "grid", placeItems: "center",
              fontSize: 14, fontWeight: 800, color: "var(--ok-700)", fontFamily: "var(--font-mono)",
            }}>78</div>
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: "var(--ok-700)" }}>เสนอให้อนุมัติ</div>
            <div style={{ fontSize: 11.5, color: "var(--ink-600)" }}>Grade B+ · ความเชื่อมั่น 78%</div>
          </div>
        </div>
        <div style={{ fontSize: 12, color: "var(--ink-700)", lineHeight: 1.6 }}>
          ผ่านเกณฑ์การวิเคราะห์ 10/12 ข้อ จุดสังเกต DSCR กับประวัติเครดิตอยู่ในระดับที่จัดการได้
        </div>
      </div>

      {/* Decision */}
      <div className="card" style={{ marginBottom: 14 }}>
        <div className="card__head">
          <h3>การตัดสินใจ</h3>
        </div>
        <div className="card__body">
          <div className="col" style={{ gap: 8 }}>
            <DecisionOpt active={decision === "approve"} onClick={() => setDecision("approve")}
              tone="ok" ico={<I.checkCircle />} label="อนุมัติ" sub="ออก E-LG ทันที" />
            <DecisionOpt active={decision === "reject"} onClick={() => setDecision("reject")}
              tone="err" ico={<I.xCircle />} label="ไม่อนุมัติ" sub="แจ้งเหตุผล" />
            <DecisionOpt active={decision === "return"} onClick={() => setDecision("return")}
              tone="warn" ico={<I.refresh />} label="ส่งกลับแก้ไข" sub="ขอเอกสารเพิ่ม" />
            <DecisionOpt active={decision === "pause"} onClick={() => onNavigate?.("fraud", { request, mode: "pause" })}
              tone="info" ico={<I.pause />} label="ชะลอ / ระงับ" sub="พักก่อนตัดสินใจ" />
          </div>

          <div className="field" style={{ marginTop: 14 }}>
            <label>ความเห็น / เงื่อนไข</label>
            <textarea
              rows={4}
              placeholder="พิมพ์ความเห็น..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
          </div>

          <button className="btn btn--gold btn--lg" style={{ width: "100%", justifyContent: "center", marginTop: 10 }} disabled={!decision}>
            ยืนยันการตัดสินใจ <I.send size={14} />
          </button>
        </div>
      </div>

      {/* Timeline */}
      <div className="card">
        <div className="card__head">
          <h3><I.history size={14} /> ไทม์ไลน์</h3>
        </div>
        <div style={{ padding: "8px 16px 14px", maxHeight: 280, overflow: "auto" }}>
          {TIMELINE.map((t, i) => (
            <div key={i} style={{ display: "flex", gap: 10, padding: "8px 0", position: "relative" }}>
              <div style={{
                width: 22, height: 22, borderRadius: "50%",
                background: t.tone === "ok" ? "var(--ok-50)" : t.tone === "warn" ? "var(--warn-50)" : "var(--info-50)",
                color: t.tone === "ok" ? "var(--ok-700)" : t.tone === "warn" ? "var(--warn-700)" : "var(--info-700)",
                display: "grid", placeItems: "center", flexShrink: 0, marginTop: 2,
              }}>
                {t.icon === "ai" ? <I.sparkles size={11} /> :
                 t.icon === "shield" ? <I.shield size={11} /> :
                 t.icon === "chart" ? <I.chart size={11} /> :
                 t.icon === "user" ? <I.user size={11} /> :
                 t.icon === "edit" ? <I.edit size={11} /> :
                 t.icon === "clock" ? <I.clock size={11} /> :
                 <I.inbox size={11} />}
              </div>
              {i < TIMELINE.length - 1 && (
                <div style={{ position: "absolute", left: 11, top: 26, width: 1, bottom: -2, background: "var(--ink-200)" }} />
              )}
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12.5, fontWeight: 600 }}>{t.event}</div>
                <div style={{ fontSize: 11, color: "var(--ink-500)" }}>{t.actor} · {t.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const DecisionOpt = ({ active, onClick, tone, ico, label, sub }) => {
  const tones = {
    ok: { bd: "var(--ok-500)", bg: "var(--ok-50)", c: "var(--ok-700)" },
    err: { bd: "var(--err-500)", bg: "var(--err-50)", c: "var(--err-700)" },
    warn: { bd: "var(--warn-500)", bg: "var(--warn-50)", c: "var(--warn-700)" },
    info: { bd: "var(--info-500)", bg: "var(--info-50)", c: "var(--info-700)" },
  };
  const t = tones[tone];
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex", alignItems: "center", gap: 10,
        padding: "10px 12px",
        border: active ? `2px solid ${t.bd}` : "1px solid var(--ink-200)",
        background: active ? t.bg : "white",
        borderRadius: 10, textAlign: "left", cursor: "pointer",
        width: "100%",
      }}
    >
      <span style={{ color: active ? t.c : "var(--ink-500)" }}>{ico}</span>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 600, fontSize: 13, color: active ? t.c : "var(--ink-900)" }}>{label}</div>
        <div style={{ fontSize: 11, color: "var(--ink-500)" }}>{sub}</div>
      </div>
      {active && <I.check size={14} style={{ color: t.c }} />}
    </button>
  );
};

window.ReviewScreen = ReviewScreen;
