// DocsScreen.jsx — document viewer with AI assist for unclear scans

const DocsScreen = ({ request, doc, onBack }) => {
  const [selected, setSelected] = React.useState(doc || DOCUMENTS[4]);
  const [page, setPage] = React.useState(1);
  const [aiMode, setAiMode] = React.useState(true);
  const cats = [...new Set(DOCUMENTS.map(d => d.category))];

  return (
    <div className="fade-in" style={{ display: "grid", gridTemplateColumns: "300px 1fr 320px", height: "calc(100vh - 60px)" }}>
      {/* Left: doc list */}
      <div style={{ borderRight: "1px solid var(--ink-200)", background: "white", overflow: "auto" }}>
        <div style={{ padding: "16px 18px", borderBottom: "1px solid var(--ink-200)", display: "flex", alignItems: "center", gap: 10 }}>
          <button className="icon-btn" onClick={onBack}><I.arrowLeft /></button>
          <div>
            <div style={{ fontSize: 11, color: "var(--ink-500)" }}>คำขอ {request?.id}</div>
            <div style={{ fontSize: 13, fontWeight: 700 }}>เอกสารทั้งหมด ({DOCUMENTS.length})</div>
          </div>
        </div>
        {cats.map(cat => (
          <div key={cat}>
            <div style={{ padding: "10px 18px 4px", fontSize: 11, color: "var(--ink-500)", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5 }}>
              {cat}
            </div>
            {DOCUMENTS.filter(d => d.category === cat).map(d => (
              <button key={d.id}
                onClick={() => setSelected(d)}
                style={{
                  display: "flex", alignItems: "center", gap: 10, width: "100%",
                  padding: "10px 18px", border: "none",
                  background: selected.id === d.id ? "var(--tcg-blue-50)" : "white",
                  borderLeft: selected.id === d.id ? "3px solid var(--tcg-blue-700)" : "3px solid transparent",
                  textAlign: "left", cursor: "pointer",
                }}
              >
                <I.file size={14} style={{ color: "var(--ink-500)", flexShrink: 0 }} />
                <div style={{ flex: 1, overflow: "hidden" }}>
                  <div style={{ fontSize: 12.5, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{d.name}</div>
                  <div style={{ fontSize: 11, color: "var(--ink-500)" }}>{d.pages} หน้า · {d.size}</div>
                </div>
                {d.status === "ai-flag" && <I.sparkles size={12} style={{ color: "#6e3df0", flexShrink: 0 }} />}
                {d.status === "verified" && <I.checkCircle size={12} style={{ color: "var(--ok-500)", flexShrink: 0 }} />}
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* Center: viewer */}
      <div style={{ background: "var(--ink-100)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ padding: "12px 18px", borderBottom: "1px solid var(--ink-200)", background: "white", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 14 }}>{selected.name}</div>
            <div style={{ fontSize: 11.5, color: "var(--ink-500)" }}>{selected.category} · อัปโหลด {selected.uploaded}</div>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <button className="icon-btn" onClick={() => setPage(Math.max(1, page - 1))}><I.chevLeft /></button>
            <div style={{ fontSize: 13, fontFamily: "var(--font-mono)" }}>{page} / {selected.pages}</div>
            <button className="icon-btn" onClick={() => setPage(Math.min(selected.pages, page + 1))}><I.chevRight /></button>
            <div style={{ width: 1, height: 24, background: "var(--ink-200)", margin: "0 4px" }} />
            <button className="icon-btn"><I.zoomIn /></button>
            <button className="icon-btn"><I.download /></button>
            <button className={"btn btn--sm " + (aiMode ? "btn--primary" : "btn--ghost")} onClick={() => setAiMode(!aiMode)}>
              <I.sparkles size={12} /> AI Enhance
            </button>
          </div>
        </div>
        <div style={{ flex: 1, overflow: "auto", padding: 24, display: "grid", placeItems: "center" }}>
          <DocPagePreview doc={selected} page={page} aiMode={aiMode} />
        </div>
      </div>

      {/* Right: AI sidebar */}
      <div style={{ borderLeft: "1px solid var(--ink-200)", background: "white", overflow: "auto", padding: 20 }}>
        <div className="ai-card" style={{ marginBottom: 14 }}>
          <div className="row" style={{ marginBottom: 8 }}>
            <span className="ai-pill"><span className="dot"></span> AI ตีความเอกสาร</span>
          </div>
          <div style={{ fontSize: 12.5, lineHeight: 1.6, color: "var(--ink-700)" }}>
            หน้านี้เป็น <strong>งบดุล (Balance Sheet)</strong> ปี 2567 ของกิจการ AI ประมวลผลตัวเลขด้วย OCR ได้ความเชื่อมั่น <strong>84%</strong>
          </div>
        </div>

        <div style={{ fontSize: 11, color: "var(--ink-500)", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 10 }}>
          ค่าตัวเลขที่ AI อ่านได้
        </div>
        <div className="col" style={{ gap: 8 }}>
          {[
            { lbl: "สินทรัพย์รวม", v: "82,440,000", conf: 96 },
            { lbl: "หนี้สินรวม", v: "48,210,000", conf: 92 },
            { lbl: "ส่วนของผู้ถือหุ้น", v: "34,230,000", conf: 95 },
            { lbl: "รายได้ปี 2567", v: "178,500,000", conf: 89 },
            { lbl: "กำไรสุทธิ", v: "13,100,000", conf: 78 },
            { lbl: "หมายเหตุ 12 (อ่านไม่ชัด)", v: "ไม่สามารถอ่านได้", conf: 32 },
          ].map((r, i) => (
            <div key={i} style={{ padding: 10, border: "1px solid var(--ink-200)", borderRadius: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <div style={{ fontSize: 11.5, color: "var(--ink-600)" }}>{r.lbl}</div>
                <ConfBadge v={r.conf} />
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: 13.5, color: r.conf < 50 ? "var(--err-700)" : "var(--ink-900)" }}>
                {r.v}
              </div>
            </div>
          ))}
        </div>

        <div className="card" style={{ marginTop: 16, padding: 14, background: "var(--info-50)", border: "1px solid #c5dbf5" }}>
          <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 6, color: "var(--info-700)" }}>
            <I.alert size={13} /> ขอเอกสารใหม่จากธนาคาร?
          </div>
          <div style={{ fontSize: 12, color: "var(--ink-700)", marginBottom: 10 }}>
            หน้า 12 อ่านไม่ชัด มีบางตัวเลขที่ AI ไม่สามารถยืนยันได้ ต้องการให้ระบบขอเอกสารฉบับชัดเจนหรือไม่?
          </div>
          <button className="btn btn--primary btn--sm" style={{ width: "100%", justifyContent: "center" }}>
            <I.send size={12} /> ขอเอกสารฉบับใหม่
          </button>
        </div>
      </div>
    </div>
  );
};

const ConfBadge = ({ v }) => {
  const tone = v >= 85 ? "ok" : v >= 60 ? "warn" : "err";
  const map = { ok: "badge--ok", warn: "badge--warn", err: "badge--err" };
  return <span className={"badge " + map[tone]} style={{ fontSize: 10 }}>{v}%</span>;
};

const DocPagePreview = ({ doc, page, aiMode }) => {
  // Simulated balance sheet visual
  return (
    <div style={{
      width: 600, minHeight: 800, background: "white",
      boxShadow: "var(--sh-lg)", padding: "60px 50px",
      filter: aiMode ? "none" : "blur(0.4px) contrast(0.9) brightness(0.97)",
      position: "relative", borderRadius: 4,
    }}>
      <div style={{ textAlign: "center", marginBottom: 30 }}>
        <div style={{ fontSize: 16, fontWeight: 700 }}>บริษัท เซเว่นไรซ์ มิลส์ จำกัด</div>
        <div style={{ fontSize: 13 }}>งบแสดงฐานะทางการเงิน ณ วันที่ 31 ธันวาคม 2567</div>
        <div style={{ fontSize: 11, color: "#666", marginTop: 4 }}>หน้า {page}</div>
      </div>

      <table style={{ width: "100%", fontSize: 12, borderCollapse: "collapse" }}>
        <thead>
          <tr><th colSpan={2} style={{ textAlign: "left", borderBottom: "2px solid #333", padding: "6px 0" }}>สินทรัพย์</th></tr>
        </thead>
        <tbody>
          {[
            ["เงินสดและรายการเทียบเท่าเงินสด", "8,420,000"],
            ["ลูกหนี้การค้า", "12,800,000"],
            ["สินค้าคงเหลือ", "18,200,000"],
            ["สินทรัพย์หมุนเวียนอื่น", "1,830,000"],
            ["ที่ดิน อาคารและอุปกรณ์", "38,640,000"],
            ["สินทรัพย์ไม่หมุนเวียนอื่น", "2,550,000"],
          ].map(([k, v], i) => (
            <tr key={i}>
              <td style={{ padding: "6px 0", borderBottom: "1px dotted #ddd" }}>{k}</td>
              <td style={{ padding: "6px 0", borderBottom: "1px dotted #ddd", textAlign: "right", fontFamily: "var(--font-mono)" }}>{v}</td>
            </tr>
          ))}
          <tr style={{ fontWeight: 700 }}>
            <td style={{ padding: "10px 0", borderTop: "2px solid #333" }}>รวมสินทรัพย์</td>
            <td style={{ padding: "10px 0", borderTop: "2px solid #333", textAlign: "right", fontFamily: "var(--font-mono)" }}>82,440,000</td>
          </tr>
        </tbody>
      </table>

      <table style={{ width: "100%", fontSize: 12, borderCollapse: "collapse", marginTop: 22 }}>
        <thead>
          <tr><th colSpan={2} style={{ textAlign: "left", borderBottom: "2px solid #333", padding: "6px 0" }}>หนี้สินและส่วนของผู้ถือหุ้น</th></tr>
        </thead>
        <tbody>
          {[
            ["เงินกู้ยืมระยะสั้น", "14,200,000"],
            ["เจ้าหนี้การค้า", "8,560,000"],
            ["เงินกู้ยืมระยะยาว", "22,400,000"],
            ["หนี้สินอื่น", "3,050,000"],
            ["ทุนจดทะเบียน", "20,000,000"],
            ["กำไรสะสม", "14,230,000"],
          ].map(([k, v], i) => (
            <tr key={i}>
              <td style={{ padding: "6px 0", borderBottom: "1px dotted #ddd" }}>{k}</td>
              <td style={{ padding: "6px 0", borderBottom: "1px dotted #ddd", textAlign: "right", fontFamily: "var(--font-mono)" }}>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {aiMode && (
        <div style={{
          position: "absolute", top: 280, right: 38, width: 130,
          border: "2px solid #6e3df0", borderRadius: 6, height: 24,
          background: "rgba(110,61,240,0.08)",
          animation: "pulse 1.6s infinite",
        }}>
          <div style={{ position: "absolute", top: -22, left: 0, fontSize: 10, fontWeight: 700, color: "#6e3df0", background: "white", padding: "1px 6px", borderRadius: 3, whiteSpace: "nowrap" }}>
            AI: 84% ความเชื่อมั่น
          </div>
        </div>
      )}
    </div>
  );
};

window.DocsScreen = DocsScreen;
