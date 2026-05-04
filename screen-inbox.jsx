// InboxScreen.jsx — Approver inbox with tier tabs

const tierTabs = [
  { id: "all", label: "ทั้งหมด", filter: () => true },
  { id: "20M", label: "วงเงิน ≤ 20M", filter: (r) => r.tier === "20M" },
  { id: "30M", label: "วงเงิน 20–30M", filter: (r) => r.tier === "30M" },
  { id: "40M", label: "วงเงิน > 30M", filter: (r) => r.tier === "40M+" },
];

const RiskBadge = ({ level }) => {
  const map = {
    low: { cls: "badge--ok", label: "ต่ำ" },
    medium: { cls: "badge--warn", label: "ปานกลาง" },
    high: { cls: "badge--err", label: "สูง" },
  };
  const m = map[level] || map.medium;
  return <span className={"badge badge--dot " + m.cls}>{m.label}</span>;
};

const SLAPill = ({ sla }) => {
  const r = sla.remaining;
  let tone = "ok-50", color = "var(--ok-700)";
  if (r < 0.25) { tone = "err-50"; color = "var(--err-700)"; }
  else if (r < 0.5) { tone = "warn-50"; color = "var(--warn-700)"; }
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 600, color }}>
      <I.clock size={13} />
      เหลือ {sla.dueIn}
    </div>
  );
};

const InboxScreen = ({ onOpenRequest }) => {
  const [tier, setTier] = React.useState("all");
  const [view, setView] = React.useState("table"); // table | cards
  const [search, setSearch] = React.useState("");

  const filtered = REQUESTS
    .filter(tierTabs.find(t => t.id === tier).filter)
    .filter(r => !search || r.customer.includes(search) || r.id.includes(search));

  const counts = tierTabs.reduce((acc, t) => {
    acc[t.id] = REQUESTS.filter(t.filter).length;
    return acc;
  }, {});

  // Summary stats
  const myQueue = REQUESTS.length;
  const urgent = REQUESTS.filter(r => r.sla.remaining < 0.25).length;
  const totalAmount = REQUESTS.reduce((s, r) => s + r.amount, 0);

  return (
    <div className="page fade-in">
      <div className="page__head">
        <div className="page__title">
          <h1>Inbox ผู้อนุมัติ</h1>
          <div className="sub">รายการคำขอที่รอการพิจารณาตามลำดับอำนาจวงเงินของคุณ</div>
        </div>
        <div className="row">
          <button className="btn btn--ghost"><I.refresh size={14} /> รีเฟรช</button>
          <button className="btn btn--ghost"><I.filter size={14} /> ตัวกรอง</button>
          <button className="btn btn--primary"><I.download size={14} /> Export</button>
        </div>
      </div>

      {/* Summary */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 18 }}>
        <SummaryCard
          color="blue"
          ico={<I.inbox />}
          label="คำขอในคิวของฉัน"
          value={myQueue}
          unit="คำขอ"
          sub="รวมจาก 5 ธนาคาร"
        />
        <SummaryCard
          color="err"
          ico={<I.alert />}
          label="ใกล้เกิน SLA"
          value={urgent}
          unit="คำขอ"
          sub="ต้องดำเนินการภายใน 4 ชม."
        />
        <SummaryCard
          color="gold"
          ico={<I.banknote />}
          label="วงเงินรวม"
          value={(totalAmount / 1_000_000).toFixed(1)}
          unit="ล้าน ฿"
          sub="ต้องตัดสินใจวันนี้"
        />
        <SummaryCard
          color="ok"
          ico={<I.activity />}
          label="ผลงานวันนี้"
          value={14}
          unit="/ 20 เป้าหมาย"
          sub="อนุมัติ 11 · ส่งกลับ 3"
        />
      </div>

      <div className="card">
        {/* Tier Tabs */}
        <div style={{ borderBottom: "1px solid var(--ink-200)" }}>
          <div className="tabs">
            {tierTabs.map(t => (
              <button
                key={t.id}
                className={"tab" + (tier === t.id ? " active" : "")}
                onClick={() => setTier(t.id)}
              >
                {t.label}
                <span className="count">{counts[t.id]}</span>
              </button>
            ))}
            <div style={{ flex: 1 }} />
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 14px" }}>
              <div className="topbar__search" style={{ width: 240 }}>
                <I.search className="ico" />
                <input
                  placeholder="ค้นในคิว..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div style={{ display: "flex", border: "1px solid var(--ink-200)", borderRadius: 8, overflow: "hidden" }}>
                <button
                  className="icon-btn"
                  style={{ borderRadius: 0, border: "none", background: view === "table" ? "var(--ink-100)" : "white" }}
                  onClick={() => setView("table")}
                  title="ตาราง"
                ><I.list /></button>
                <button
                  className="icon-btn"
                  style={{ borderRadius: 0, border: "none", borderLeft: "1px solid var(--ink-200)", background: view === "cards" ? "var(--ink-100)" : "white" }}
                  onClick={() => setView("cards")}
                  title="การ์ด"
                ><I.grid /></button>
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        {view === "table" ? (
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: 30 }}></th>
                <th>เลขที่ / ลูกค้า</th>
                <th>ผลิตภัณฑ์ · ธนาคาร</th>
                <th>วงเงินขอ</th>
                <th>ระดับความเสี่ยง</th>
                <th>เครื่องหมาย</th>
                <th>เวลาคงเหลือ (SLA)</th>
                <th>ผู้วิเคราะห์</th>
                <th style={{ width: 100 }}></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id} onClick={() => onOpenRequest?.(r)}>
                  <td>
                    {r.aiAlert ? (
                      <div style={{ width: 26, height: 26, borderRadius: 6, background: "linear-gradient(135deg, #6e3df0, #2c7ed4)", display: "grid", placeItems: "center", color: "white" }} title={r.aiAlert}>
                        <I.sparkles size={14} />
                      </div>
                    ) : (
                      <div style={{ width: 26, height: 26 }} />
                    )}
                  </td>
                  <td>
                    <div style={{ fontWeight: 600, color: "var(--ink-900)" }}>{r.id}</div>
                    <div style={{ color: "var(--ink-600)", fontSize: 12, marginTop: 2 }}>{r.customer}</div>
                  </td>
                  <td>
                    <div style={{ fontSize: 12.5 }}>{r.product}</div>
                    <div style={{ color: "var(--ink-500)", fontSize: 12, marginTop: 2 }}>{r.bank}</div>
                  </td>
                  <td>
                    <div style={{ fontFamily: "var(--font-mono)", fontWeight: 600, fontSize: 13 }}>
                      {(r.amount / 1_000_000).toLocaleString('th-TH', { maximumFractionDigits: 2 })}M
                    </div>
                    <div style={{ color: "var(--ink-500)", fontSize: 11, marginTop: 2 }}>{r.tier}</div>
                  </td>
                  <td><RiskBadge level={r.risk} /></td>
                  <td>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                      {r.flags.map((f, i) => {
                        const cls = f.includes("Fraud") || f.includes("ระงับ") || f.includes("watch")
                          ? "badge--err"
                          : f.includes("ผ่าน") ? "badge--ok" : "badge--info";
                        return <span key={i} className={"badge " + cls} style={{ fontSize: 10.5 }}>{f}</span>;
                      })}
                    </div>
                  </td>
                  <td><SLAPill sla={r.sla} /></td>
                  <td style={{ fontSize: 12.5 }}>{r.analyst}</td>
                  <td onClick={(e) => e.stopPropagation()}>
                    <button className="btn btn--gold btn--sm" onClick={() => onOpenRequest?.(r)}>
                      พิจารณา <I.arrowRight size={12} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14, padding: 16 }}>
            {filtered.map((r) => (
              <div key={r.id} className="card" style={{ cursor: "pointer", boxShadow: "var(--sh-sm)" }} onClick={() => onOpenRequest?.(r)}>
                <div className="card__body">
                  <div className="row row--between" style={{ alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontWeight: 700 }}>{r.id}</div>
                      <div style={{ color: "var(--ink-600)", fontSize: 12 }}>{r.customer}</div>
                    </div>
                    <RiskBadge level={r.risk} />
                  </div>
                  <div className="divider"></div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontSize: 12 }}>
                    <div>
                      <div className="muted">วงเงิน</div>
                      <div style={{ fontWeight: 700, fontFamily: "var(--font-mono)" }}>
                        {(r.amount / 1_000_000).toFixed(2)}M
                      </div>
                    </div>
                    <div>
                      <div className="muted">SLA</div>
                      <SLAPill sla={r.sla} />
                    </div>
                    <div>
                      <div className="muted">ธนาคาร</div>
                      <div>{r.bank}</div>
                    </div>
                    <div>
                      <div className="muted">ผลิตภัณฑ์</div>
                      <div>{r.product}</div>
                    </div>
                  </div>
                </div>
                <div className="card__foot row row--between">
                  <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                    {r.flags.slice(0, 2).map((f, i) => (
                      <span key={i} className="badge" style={{ fontSize: 10.5 }}>{f}</span>
                    ))}
                  </div>
                  <button className="btn btn--gold btn--sm">พิจารณา <I.arrowRight size={12} /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const SummaryCard = ({ color, ico, label, value, unit, sub }) => {
  const colors = {
    blue:  { bg: "var(--tcg-blue-50)",  fg: "var(--tcg-blue-800)" },
    err:   { bg: "var(--err-50)",       fg: "var(--err-700)" },
    gold:  { bg: "var(--tcg-gold-50)",  fg: "var(--warn-700)" },
    ok:    { bg: "var(--ok-50)",        fg: "var(--ok-700)" },
  };
  const c = colors[color];
  return (
    <div className="card" style={{ padding: 16 }}>
      <div className="row" style={{ marginBottom: 8 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: c.bg, color: c.fg, display: "grid", placeItems: "center" }}>
          {ico}
        </div>
        <div style={{ fontSize: 12.5, color: "var(--ink-600)", fontWeight: 600 }}>{label}</div>
      </div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 8 }}>
        <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.4 }}>{value}</div>
        <div style={{ fontSize: 13, color: "var(--ink-500)" }}>{unit}</div>
      </div>
      <div style={{ fontSize: 12, color: "var(--ink-500)", marginTop: 2 }}>{sub}</div>
    </div>
  );
};

window.InboxScreen = InboxScreen;
window.RiskBadge = RiskBadge;
window.SLAPill = SLAPill;
