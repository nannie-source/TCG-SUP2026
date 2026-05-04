// ReviewTabs.jsx — content for each of the 4 sections

// =========== Tab 1: ผลประกอบการ/รายได้ ===========
const TabPerformance = () => {
  const fd = FINANCIAL_DATA;
  const maxRev = Math.max(...fd.revenue.map(d => d.value));

  return (
    <div className="col" style={{ gap: 16 }}>
      {/* AI Summary */}
      <div className="ai-card">
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <span className="ai-pill"><span className="dot"></span> AI สรุป</span>
          <span style={{ fontSize: 12, color: "var(--ink-500)" }}>วิเคราะห์งบ 4 ปีย้อนหลัง</span>
        </div>
        <div style={{ fontSize: 13.5, lineHeight: 1.7 }}>
          กิจการมีรายได้เติบโต <strong style={{ color: "var(--ok-700)" }}>เฉลี่ย 11.2% ต่อปี</strong> 
          {" "}กำไรสุทธิเพิ่มขึ้นอย่างต่อเนื่อง สภาพคล่องดี D/E ratio ลดลงต่อเนื่อง 
          {" "}<strong style={{ color: "var(--warn-700)" }}>จุดสังเกต:</strong> DSCR 1.18x ต่ำกว่าเกณฑ์ 1.25x แต่มีแนวโน้มดีขึ้นจากกระแสเงินสดที่เติบโต
        </div>
      </div>

      {/* Revenue chart */}
      <div className="card">
        <div className="card__head">
          <h3><I.trending size={16} /> รายได้ย้อนหลัง 4 ปี (ล้านบาท)</h3>
          <span className="sub">ที่มา: งบการเงินที่แนบมา · ตรวจทานโดย AI</span>
        </div>
        <div className="card__body">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, alignItems: "end", height: 200 }}>
            {fd.revenue.map((d, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", height: "100%", justifyContent: "flex-end" }}>
                <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6, color: "var(--ink-800)" }}>
                  {d.value}
                </div>
                <div style={{
                  width: "60%",
                  height: `${(d.value / maxRev) * 100}%`,
                  background: i === fd.revenue.length - 1 ? "linear-gradient(180deg, var(--tcg-blue-600), var(--tcg-blue-800))" : "var(--tcg-blue-100)",
                  borderRadius: "6px 6px 0 0",
                  position: "relative",
                }}>
                  {d.growth && (
                    <div style={{
                      position: "absolute", top: -22, left: "50%", transform: "translateX(-50%)",
                      fontSize: 10.5, fontWeight: 700, color: "var(--ok-700)",
                      background: "var(--ok-50)", padding: "1px 6px", borderRadius: 999,
                      whiteSpace: "nowrap",
                    }}>
                      +{d.growth}%
                    </div>
                  )}
                </div>
                <div style={{ fontSize: 12, color: "var(--ink-600)", marginTop: 8, fontWeight: 600 }}>{d.year}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ratios grid */}
      <div className="card">
        <div className="card__head">
          <h3><I.activity size={16} /> อัตราส่วนทางการเงิน</h3>
          <span className="sub">ปี 2568 เทียบ 2567</span>
        </div>
        <div className="card__body" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
          {fd.ratios.map((r, i) => {
            const tone = r.trend === "warn" ? { c: "var(--warn-700)", bg: "var(--warn-50)" }
                      : r.trend === "down" ? { c: "var(--info-700)", bg: "var(--info-50)" }
                      : { c: "var(--ok-700)", bg: "var(--ok-50)" };
            return (
              <div key={i} style={{ padding: 12, border: "1px solid var(--ink-200)", borderRadius: 10, background: "white" }}>
                <div style={{ fontSize: 11.5, color: "var(--ink-600)", fontWeight: 600 }}>{r.name}</div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 4 }}>
                  <div style={{ fontSize: 20, fontWeight: 700, fontFamily: "var(--font-mono)", color: tone.c }}>{r.value}</div>
                </div>
                <div style={{ fontSize: 11, color: "var(--ink-500)", marginTop: 2 }}>{r.note}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// =========== Tab 2: วิเคราะห์ 12 ประการ (Accordion) ===========
const Twelve = () => {
  const [open, setOpen] = React.useState(new Set([4, 9, 11])); // open the warns

  const toggle = (id) => {
    const n = new Set(open);
    n.has(id) ? n.delete(id) : n.add(id);
    setOpen(n);
  };

  const stats = TWELVE_ANALYSIS.reduce((acc, x) => {
    acc[x.status] = (acc[x.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="col" style={{ gap: 14 }}>
      <div className="card" style={{ padding: 14, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ fontWeight: 700, fontSize: 14 }}>สรุปผลการวิเคราะห์</div>
        <div style={{ display: "flex", gap: 12, flex: 1 }}>
          <StatChip ico={<I.checkCircle size={14} />} cls="badge--ok" label="ผ่าน" v={stats.pass || 0} />
          <StatChip ico={<I.alert size={14} />} cls="badge--warn" label="พบจุดสังเกต" v={stats.warn || 0} />
          <StatChip ico={<I.xCircle size={14} />} cls="badge--err" label="ไม่ผ่าน" v={stats.fail || 0} />
          <StatChip ico={<I.clock size={14} />} cls="badge--info" label="รอพิจารณา" v={stats.pending || 0} />
        </div>
        <button className="btn btn--ghost btn--sm" onClick={() => setOpen(new Set(TWELVE_ANALYSIS.map(x => x.id)))}>ขยายทั้งหมด</button>
        <button className="btn btn--ghost btn--sm" onClick={() => setOpen(new Set())}>ย่อทั้งหมด</button>
      </div>

      <div className="card" style={{ overflow: "hidden" }}>
        {TWELVE_ANALYSIS.map((item, i) => {
          const isOpen = open.has(item.id);
          const tone = item.status === "pass" ? { c: "var(--ok-700)", bg: "var(--ok-50)", lbl: "ผ่าน" }
                    : item.status === "warn" ? { c: "var(--warn-700)", bg: "var(--warn-50)", lbl: "จุดสังเกต" }
                    : item.status === "fail" ? { c: "var(--err-700)", bg: "var(--err-50)", lbl: "ไม่ผ่าน" }
                    : { c: "var(--info-700)", bg: "var(--info-50)", lbl: "รอ" };
          return (
            <div key={item.id} style={{ borderBottom: i < TWELVE_ANALYSIS.length - 1 ? "1px solid var(--ink-100)" : "none" }}>
              <button
                onClick={() => toggle(item.id)}
                style={{
                  width: "100%", padding: "13px 18px", display: "flex", alignItems: "center", gap: 14,
                  border: "none", background: isOpen ? "var(--ink-50)" : "white", textAlign: "left", cursor: "pointer",
                }}
              >
                <div style={{
                  width: 28, height: 28, borderRadius: 6, background: tone.bg, color: tone.c,
                  display: "grid", placeItems: "center", flexShrink: 0, fontWeight: 700, fontSize: 12,
                }}>
                  {item.id}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 13.5 }}>{item.title}</div>
                </div>
                <span className={"badge " + (item.status === "pass" ? "badge--ok" : item.status === "warn" ? "badge--warn" : item.status === "fail" ? "badge--err" : "badge--info")}>
                  {tone.lbl}
                </span>
                {item.weight && (
                  <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "var(--ink-500)", minWidth: 60 }}>
                    <I.star size={12} /> น้ำหนัก {item.weight}/10
                  </div>
                )}
                <div style={{ color: "var(--ink-400)", transition: "transform 0.2s", transform: isOpen ? "rotate(90deg)" : "none" }}>
                  <I.chevRight />
                </div>
              </button>
              {isOpen && (
                <div style={{ padding: "0 18px 16px 60px" }} className="fade-in">
                  <div style={{ fontSize: 13, color: "var(--ink-700)", lineHeight: 1.7, padding: 12, background: "white", borderRadius: 8, border: "1px solid var(--ink-200)" }}>
                    {item.note}
                  </div>
                  <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                    <button className="btn btn--ghost btn--sm"><I.edit size={12} /> เพิ่มความเห็น</button>
                    <button className="btn btn--ghost btn--sm"><I.paperclip size={12} /> ขอเอกสารเพิ่ม</button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const StatChip = ({ ico, cls, label, v }) => (
  <div className={"badge " + cls} style={{ padding: "4px 10px", fontSize: 12.5 }}>
    {ico} {label} <strong style={{ marginLeft: 4 }}>{v}</strong>
  </div>
);

// =========== Tab 3: ตรวจสอบ SGL ===========
const SGLCheck = () => {
  const totalActive = SGL_ITEMS.filter(s => s.status === "active").reduce((sum, s) => sum + s.balance, 0);
  const totalLimit = SGL_ITEMS.reduce((sum, s) => sum + s.amount, 0);
  return (
    <div className="col" style={{ gap: 14 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
        <KPICard label="วงเงินค้ำประกันคงเหลือ (Active)" value={(totalActive / 1_000_000).toFixed(2) + "M"} sub="3 รายการ" tone="blue" />
        <KPICard label="วงเงินรวมที่เคยขอ" value={(totalLimit / 1_000_000).toFixed(2) + "M"} sub="ตลอดอายุการเป็นลูกค้า" tone="ink" />
        <KPICard label="อัตราการใช้ (Utilization)" value="76%" sub="ภายในเกณฑ์" tone="ok" />
      </div>

      <div className="card">
        <div className="card__head">
          <h3><I.layers size={16} /> วงเงินค้ำประกันที่มีอยู่ (SGL Inventory)</h3>
          <button className="btn btn--ghost btn--sm"><I.external size={12} /> ดูในระบบ TCG Cyber</button>
        </div>
        <table className="tbl">
          <thead>
            <tr>
              <th>เลขที่ SGL</th>
              <th>วันที่อนุมัติ</th>
              <th>ผลิตภัณฑ์ / ธนาคาร</th>
              <th>วงเงินอนุมัติ</th>
              <th>คงค้าง</th>
              <th>สถานะ</th>
            </tr>
          </thead>
          <tbody>
            {SGL_ITEMS.map((s) => (
              <tr key={s.id}>
                <td style={{ fontFamily: "var(--font-mono)", fontWeight: 600 }}>{s.id}</td>
                <td>{s.date}</td>
                <td>{s.product} · {s.bank}</td>
                <td style={{ fontFamily: "var(--font-mono)" }}>{s.amount.toLocaleString('th-TH')}</td>
                <td style={{ fontFamily: "var(--font-mono)" }}>{s.balance.toLocaleString('th-TH')}</td>
                <td>
                  {s.status === "active"
                    ? <span className="badge badge--info badge--dot">Active</span>
                    : <span className="badge badge--ok badge--dot">ปิดบัญชีแล้ว</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card" style={{ background: "var(--info-50)", border: "1px solid #c5dbf5" }}>
        <div className="card__body" style={{ display: "flex", gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--info-500)", color: "white", display: "grid", placeItems: "center", flexShrink: 0 }}>
            <I.alert />
          </div>
          <div>
            <div style={{ fontWeight: 700, marginBottom: 4 }}>ข้อสังเกต SGL</div>
            <div style={{ fontSize: 13, color: "var(--ink-700)", lineHeight: 1.6 }}>
              ลูกค้ามีวงเงินค้ำประกันเดิมอยู่ 2 รายการที่ยังคงค้าง รวม 12.52 ล้านบาท หากอนุมัติคำขอนี้
              วงเงินรวมจะเป็น <strong>21.02 ล้านบาท</strong> ซึ่งยังอยู่ภายในเกณฑ์ของลูกค้ารายเดียว (≤ 40M)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const KPICard = ({ label, value, sub, tone }) => {
  const map = {
    blue: { bg: "var(--tcg-blue-50)", c: "var(--tcg-blue-800)" },
    ok: { bg: "var(--ok-50)", c: "var(--ok-700)" },
    ink: { bg: "var(--ink-100)", c: "var(--ink-800)" },
  };
  const m = map[tone] || map.ink;
  return (
    <div className="card" style={{ padding: 16 }}>
      <div style={{ fontSize: 12, color: "var(--ink-600)", fontWeight: 600 }}>{label}</div>
      <div style={{
        marginTop: 6, fontSize: 26, fontWeight: 700, fontFamily: "var(--font-mono)",
        color: m.c, letterSpacing: -0.5,
      }}>{value}</div>
      <div style={{ fontSize: 12, color: "var(--ink-500)", marginTop: 2 }}>{sub}</div>
    </div>
  );
};

// =========== Tab 4: ตรวจสอบ AML ===========
const AMLCheck = () => {
  return (
    <div className="col" style={{ gap: 14 }}>
      <div className="card" style={{ padding: 16, display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 56, height: 56, borderRadius: 14, background: "var(--ok-50)", color: "var(--ok-700)", display: "grid", placeItems: "center" }}>
          <I.shield size={28} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 700 }}>สรุปความเสี่ยง AML — ระดับ <span style={{ color: "var(--warn-700)" }}>ปานกลาง</span></div>
          <div style={{ color: "var(--ink-600)", marginTop: 2, fontSize: 13 }}>
            ผ่าน 5/6 รายการ · พบประเด็นที่ต้องตรวจสอบ 1 รายการ (Adverse Media)
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn btn--ghost btn--sm"><I.refresh size={12} /> ตรวจซ้ำ</button>
          <button className="btn btn--primary btn--sm">บันทึกผล</button>
        </div>
      </div>

      <div className="card">
        <div className="card__head">
          <h3><I.shield size={16} /> รายการตรวจสอบ AML / Sanctions</h3>
          <span className="sub">อัปเดตล่าสุด: 23/03/2569 13:36</span>
        </div>
        <div>
          {AML_CHECKS.map((c, i) => {
            const tone = c.status === "pass" ? { c: "var(--ok-700)", bg: "var(--ok-50)", ico: <I.check size={14} />, lbl: "ผ่าน" }
                      : c.status === "warn" ? { c: "var(--warn-700)", bg: "var(--warn-50)", ico: <I.alert size={14} />, lbl: "ตรวจสอบ" }
                      : { c: "var(--err-700)", bg: "var(--err-50)", ico: <I.x size={14} />, lbl: "ไม่ผ่าน" };
            return (
              <div key={c.id} style={{
                padding: "14px 18px", display: "flex", alignItems: "center", gap: 14,
                borderBottom: i < AML_CHECKS.length - 1 ? "1px solid var(--ink-100)" : "none",
              }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: tone.bg, color: tone.c, display: "grid", placeItems: "center" }}>
                  {tone.ico}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 13.5 }}>{c.name}</div>
                  {c.detail && <div style={{ fontSize: 12, color: "var(--warn-700)", marginTop: 2 }}>{c.detail}</div>}
                </div>
                <div style={{ fontSize: 11.5, color: "var(--ink-500)" }}>{c.lastChecked}</div>
                <span className={"badge " + (c.status === "pass" ? "badge--ok" : c.status === "warn" ? "badge--warn" : "badge--err")}>
                  {tone.lbl}
                </span>
                <button className="btn btn--ghost btn--sm">รายละเอียด</button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Adverse Media expansion */}
      <div className="card" style={{ borderColor: "#f5d4a8", background: "var(--warn-50)" }}>
        <div className="card__head" style={{ background: "transparent", borderBottom: "1px solid #f5d4a8" }}>
          <h3 style={{ color: "var(--warn-700)" }}><I.alert size={16} /> Adverse Media — รายละเอียด</h3>
        </div>
        <div className="card__body">
          <div style={{ fontSize: 13, marginBottom: 10 }}>พบบทความ 2 รายการที่กล่าวถึงผู้ขอ:</div>
          <div className="col" style={{ gap: 8 }}>
            <NewsItem date="ม.ค. 2567" source="ประชาชาติธุรกิจ" title="ข้อพิพาทแรงงาน — โรงสีในจังหวัดสุพรรณบุรี" rel="ความเชื่อมั่น 62%" />
            <NewsItem date="พ.ย. 2566" source="กรุงเทพธุรกิจ" title="พบสารเคมีในการผลิตข้าวเกินมาตรฐาน" rel="ความเชื่อมั่น 41% — อาจไม่ใช่บริษัทเดียวกัน" />
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
            <button className="btn btn--ghost btn--sm">ตัดสินว่าเกี่ยวข้อง</button>
            <button className="btn btn--ghost btn--sm">ตัดสินว่าไม่เกี่ยวข้อง</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const NewsItem = ({ date, source, title, rel }) => (
  <div style={{ background: "white", padding: 12, borderRadius: 8, border: "1px solid var(--ink-200)" }}>
    <div style={{ fontSize: 11, color: "var(--ink-500)", display: "flex", gap: 6, marginBottom: 4 }}>
      <span>{date}</span>·<span>{source}</span>
    </div>
    <div style={{ fontWeight: 600, fontSize: 13.5 }}>{title}</div>
    <div style={{ fontSize: 11.5, color: "var(--warn-700)", marginTop: 2 }}>{rel}</div>
  </div>
);

window.TabPerformance = TabPerformance;
window.Twelve = Twelve;
window.SGLCheck = SGLCheck;
window.AMLCheck = AMLCheck;
