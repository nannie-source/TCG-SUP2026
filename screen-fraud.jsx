// FraudScreen.jsx — fraud check / pause / edit docs (full page with timeline)

const FraudScreen = ({ request, mode = "fraud", onBack, onNavigate }) => {
  const [tab, setTab] = React.useState(mode === "pause" ? "pause" : "fraud");
  const [reason, setReason] = React.useState("");
  const [pauseReason, setPauseReason] = React.useState("");
  const [pauseUntil, setPauseUntil] = React.useState("");
  const [files, setFiles] = React.useState([]);

  const fraudTimeline = [
    { time: "23/03/2569 13:38", actor: "ระบบ AI", event: "ตรวจจับเอกสารงบการเงินที่ลายเซ็นต์ไม่ตรงกับฐานข้อมูล", tone: "warn", ico: "ai" },
    { time: "23/03/2569 13:40", actor: "ระบบ", event: "เพิ่มสัญลักษณ์ Watch List อัตโนมัติ", tone: "warn", ico: "flag" },
    { time: "23/03/2569 14:10", actor: "เด็จ หอมหวล", event: "เปิดใบคำขอเพื่อพิจารณา", tone: "info", ico: "user" },
    { time: "23/03/2569 16:45", actor: "เด็จ หอมหวล", event: "บันทึกข้อสังเกต: ขอตรวจสอบเพิ่ม", tone: "info", ico: "edit" },
  ];

  return (
    <div className="page fade-in">
      <div className="page__head">
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <button className="icon-btn" onClick={onBack}><I.arrowLeft /></button>
          <div className="page__title">
            <h1 style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <I.flag style={{ color: "var(--err-500)" }} />
              ตรวจสอบ Fraud / ระงับการออก E-LG
            </h1>
            <div className="sub">คำขอ {request?.id} · {request?.customer}</div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="tabs">
          <button className={"tab" + (tab === "fraud" ? " active" : "")} onClick={() => setTab("fraud")}>
            <I.flag size={14} /> สงสัย Fraud
          </button>
          <button className={"tab" + (tab === "pause" ? " active" : "")} onClick={() => setTab("pause")}>
            <I.pause size={14} /> ระงับ / ชะลอ E-LG
          </button>
          <button className={"tab" + (tab === "docs" ? " active" : "")} onClick={() => setTab("docs")}>
            <I.paperclip size={14} /> แนบเอกสารเพิ่ม <span className="count">{files.length}</span>
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 0 }}>
          {/* Form side */}
          <div style={{ padding: 24, borderRight: "1px solid var(--ink-200)", minHeight: 600 }}>
            {tab === "fraud" && <FraudForm reason={reason} setReason={setReason} request={request} />}
            {tab === "pause" && <PauseForm pauseReason={pauseReason} setPauseReason={setPauseReason} pauseUntil={pauseUntil} setPauseUntil={setPauseUntil} />}
            {tab === "docs" && <DocsForm files={files} setFiles={setFiles} />}
          </div>

          {/* Timeline side */}
          <div style={{ padding: 24, background: "var(--ink-50)" }}>
            <div style={{ fontSize: 12, color: "var(--ink-500)", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 14 }}>
              ไทม์ไลน์การตรวจสอบ
            </div>
            <div className="col" style={{ gap: 0, position: "relative" }}>
              {fraudTimeline.map((t, i) => (
                <div key={i} style={{ display: "flex", gap: 12, paddingBottom: 18, position: "relative" }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: "50%",
                    background: t.tone === "warn" ? "var(--warn-500)" : "var(--info-500)",
                    color: "white", display: "grid", placeItems: "center", flexShrink: 0, zIndex: 1,
                  }}>
                    {t.ico === "ai" ? <I.sparkles size={13} /> :
                     t.ico === "flag" ? <I.flag size={13} /> :
                     t.ico === "user" ? <I.user size={13} /> : <I.edit size={13} />}
                  </div>
                  {i < fraudTimeline.length - 1 && (
                    <div style={{ position: "absolute", left: 14, top: 28, width: 2, bottom: 0, background: "var(--ink-200)" }} />
                  )}
                  <div style={{ flex: 1, paddingTop: 2 }}>
                    <div style={{ fontWeight: 600, fontSize: 13.5 }}>{t.event}</div>
                    <div style={{ fontSize: 11.5, color: "var(--ink-500)", marginTop: 2 }}>{t.actor} · {t.time}</div>
                  </div>
                </div>
              ))}
              <div style={{ display: "flex", gap: 12, position: "relative" }}>
                <div style={{
                  width: 28, height: 28, borderRadius: "50%",
                  border: "2px dashed var(--ink-300)", background: "white",
                  display: "grid", placeItems: "center", flexShrink: 0,
                }}>
                  <I.clock size={13} style={{ color: "var(--ink-400)" }} />
                </div>
                <div style={{ flex: 1, paddingTop: 2 }}>
                  <div style={{ fontWeight: 600, fontSize: 13.5, color: "var(--ink-500)" }}>รอการดำเนินการของคุณ</div>
                </div>
              </div>
            </div>

            {/* AI Risk score */}
            <div className="ai-card" style={{ marginTop: 24 }}>
              <div className="row" style={{ marginBottom: 8 }}>
                <span className="ai-pill"><span className="dot"></span> AI Fraud Score</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 64, height: 64, borderRadius: "50%",
                  background: "conic-gradient(var(--err-500) 0% 64%, var(--ink-200) 64% 100%)",
                  display: "grid", placeItems: "center",
                }}>
                  <div style={{
                    width: 50, height: 50, borderRadius: "50%", background: "white",
                    display: "grid", placeItems: "center",
                    fontSize: 16, fontWeight: 800, color: "var(--err-700)",
                  }}>64</div>
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: "var(--err-700)" }}>ความเสี่ยงสูง</div>
                  <div style={{ fontSize: 11.5, color: "var(--ink-600)", lineHeight: 1.5, marginTop: 4 }}>
                    AI ตรวจพบ 3 จุดที่ควรตรวจสอบ
                  </div>
                </div>
              </div>
              <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 5 }}>
                <RiskItem label="ลายเซ็นต์ไม่ตรง" v={78} />
                <RiskItem label="ตัวเลขในงบมีการแก้ไข" v={62} />
                <RiskItem label="IP Address ผิดปกติ" v={45} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const RiskItem = ({ label, v }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
    <div style={{ flex: 1, fontSize: 11.5, color: "var(--ink-700)" }}>{label}</div>
    <div style={{ width: 80, height: 6, background: "var(--ink-200)", borderRadius: 999, overflow: "hidden" }}>
      <div style={{ width: v + "%", height: "100%", background: v > 60 ? "var(--err-500)" : "var(--warn-500)", borderRadius: 999 }} />
    </div>
    <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--err-700)", width: 28, textAlign: "right" }}>{v}%</div>
  </div>
);

const FraudForm = ({ reason, setReason, request }) => {
  const [categories, setCategories] = React.useState([]);
  const cats = [
    "เอกสารปลอม / แก้ไขด้วยมือ",
    "ลายเซ็นต์ไม่ตรงกับฐานข้อมูล",
    "ข้อมูลผู้กู้ไม่ตรงกับ NCB",
    "ที่อยู่ไม่ตรงกับทะเบียนราษฎร์",
    "พบประวัติฉ้อโกงในอดีต",
    "พฤติกรรมการขอวงเงินผิดปกติ",
  ];
  const toggle = (c) => setCategories(p => p.includes(c) ? p.filter(x => x !== c) : [...p, c]);
  return (
    <div className="col" style={{ gap: 16 }}>
      <div>
        <h3 style={{ margin: 0, fontSize: 16 }}>รายงานข้อสงสัยเรื่อง Fraud</h3>
        <div className="muted" style={{ marginTop: 4, fontSize: 13 }}>
          ระบบจะระงับการออก E-LG อัตโนมัติ และแจ้งทีม Compliance ให้ตรวจสอบเพิ่มเติม
        </div>
      </div>

      <div className="field">
        <label>หมวดความผิดปกติที่พบ (เลือกได้หลายข้อ)</label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 4 }}>
          {cats.map(c => {
            const on = categories.includes(c);
            return (
              <button key={c} onClick={() => toggle(c)}
                style={{
                  padding: "7px 12px",
                  border: on ? "1.5px solid var(--err-500)" : "1px solid var(--ink-200)",
                  background: on ? "var(--err-50)" : "white",
                  color: on ? "var(--err-700)" : "var(--ink-700)",
                  borderRadius: 999, fontSize: 12.5, fontWeight: 600, cursor: "pointer",
                  display: "flex", alignItems: "center", gap: 5,
                }}
              >
                {on && <I.check size={12} />} {c}
              </button>
            );
          })}
        </div>
      </div>

      <div className="field">
        <label>คำอธิบายเพิ่มเติม *</label>
        <textarea rows={5} placeholder="อธิบายข้อสงสัย/หลักฐานที่พบ..." value={reason} onChange={(e) => setReason(e.target.value)} />
      </div>

      <div className="field">
        <label>ระดับความรุนแรง</label>
        <div style={{ display: "flex", gap: 8 }}>
          <SeverityChip tone="warn" label="ต่ำ — ตรวจสอบเพิ่ม" />
          <SeverityChip tone="warn" active label="ปานกลาง — ระงับชั่วคราว" />
          <SeverityChip tone="err" label="สูง — แจ้ง Compliance ด่วน" />
        </div>
      </div>

      <div className="field">
        <label>แนบหลักฐาน</label>
        <Dropzone />
      </div>

      <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
        <button className="btn btn--ghost">บันทึกฉบับร่าง</button>
        <button className="btn btn--danger" style={{ marginLeft: "auto" }}>
          <I.flag size={14} /> ส่งรายงาน Fraud และระงับ E-LG
        </button>
      </div>
    </div>
  );
};

const SeverityChip = ({ tone, label, active }) => {
  const tones = {
    warn: { bd: "var(--warn-500)", bg: "var(--warn-50)", c: "var(--warn-700)" },
    err:  { bd: "var(--err-500)",  bg: "var(--err-50)",  c: "var(--err-700)"  },
  };
  const t = tones[tone];
  return (
    <button style={{
      padding: "8px 14px",
      border: active ? `1.5px solid ${t.bd}` : "1px solid var(--ink-200)",
      background: active ? t.bg : "white",
      color: active ? t.c : "var(--ink-700)",
      borderRadius: 8, fontSize: 12.5, fontWeight: 600, cursor: "pointer", flex: 1,
    }}>
      {label}
    </button>
  );
};

const PauseForm = ({ pauseReason, setPauseReason, pauseUntil, setPauseUntil }) => {
  const reasons = [
    "รอเอกสารเพิ่มจากธนาคาร",
    "รอผลตรวจ NCB",
    "รอผลตรวจ Credit Bureau ฝั่งกลุ่มกิจการ",
    "ลูกค้าขอชะลอ",
    "อื่น ๆ",
  ];
  return (
    <div className="col" style={{ gap: 16 }}>
      <div>
        <h3 style={{ margin: 0, fontSize: 16 }}>ระงับ / ชะลอการออก E-LG</h3>
        <div className="muted" style={{ marginTop: 4, fontSize: 13 }}>
          คำขอจะหยุดอยู่ในสถานะ Pause และไม่นับใน SLA จนกว่าจะปลดระงับ
        </div>
      </div>

      <div className="field">
        <label>เหตุผลการระงับ</label>
        <select value={pauseReason} onChange={(e) => setPauseReason(e.target.value)}>
          <option value="">-- เลือกเหตุผล --</option>
          {reasons.map(r => <option key={r} value={r}>{r}</option>)}
        </select>
      </div>

      <div className="field">
        <label>กำหนดทบทวนอีกครั้ง (วันที่)</label>
        <input type="text" placeholder="เช่น 30/03/2569" value={pauseUntil} onChange={(e) => setPauseUntil(e.target.value)} />
      </div>

      <div className="field">
        <label>หมายเหตุ</label>
        <textarea rows={4} placeholder="รายละเอียดเพิ่มเติมเกี่ยวกับการชะลอ..." />
      </div>

      <div className="field">
        <label>แจ้งเตือน</label>
        <div className="col" style={{ gap: 6 }}>
          {["แจ้งทีมธนาคารผู้ส่งคำขอ", "แจ้งผู้วิเคราะห์ที่รับผิดชอบ", "แจ้งหัวหน้าแผนก", "ตั้งเตือนทบทวนใน 3 วัน"].map(l => (
            <label key={l} style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 13, cursor: "pointer" }}>
              <input type="checkbox" defaultChecked={l.includes("แจ้งทีม") || l.includes("ตั้งเตือน")} />
              {l}
            </label>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
        <button className="btn btn--ghost">ยกเลิก</button>
        <button className="btn btn--gold" style={{ marginLeft: "auto" }}>
          <I.pause size={14} /> ระงับการออก E-LG
        </button>
      </div>
    </div>
  );
};

const DocsForm = ({ files, setFiles }) => {
  const sample = [
    { name: "หลักฐานเพิ่มเติม-การโอนเงิน.pdf", size: "1.2 MB" },
    { name: "ภาพถ่ายโรงงาน.jpg", size: "3.4 MB" },
  ];
  return (
    <div className="col" style={{ gap: 16 }}>
      <div>
        <h3 style={{ margin: 0, fontSize: 16 }}>แนบเอกสารเพิ่มเติม</h3>
        <div className="muted" style={{ marginTop: 4, fontSize: 13 }}>
          ระบบจะตรวจสอบเอกสารด้วย AI อัตโนมัติ (OCR + ตรวจสอบความถูกต้อง)
        </div>
      </div>

      <Dropzone onUpload={() => setFiles(sample)} />

      {files.length > 0 && (
        <div className="col" style={{ gap: 8 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "var(--ink-700)" }}>เอกสารที่แนบ ({files.length})</div>
          {files.map((f, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", border: "1px solid var(--ink-200)", borderRadius: 8 }}>
              <div style={{ width: 32, height: 32, borderRadius: 6, background: "var(--tcg-blue-50)", color: "var(--tcg-blue-700)", display: "grid", placeItems: "center" }}>
                <I.file size={15} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{f.name}</div>
                <div style={{ fontSize: 11, color: "var(--ink-500)" }}>{f.size} · กำลังประมวลผลด้วย AI...</div>
              </div>
              <span className="ai-pill"><I.sparkles size={11} /> Scanning</span>
              <button className="icon-btn" style={{ width: 30, height: 30 }}><I.x size={13} /></button>
            </div>
          ))}
        </div>
      )}

      <div className="field">
        <label>หมายเหตุสำหรับเอกสารชุดนี้</label>
        <textarea rows={4} placeholder="ระบุที่มาและจุดประสงค์ของเอกสาร..." />
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button className="btn btn--ghost">ล้าง</button>
        <button className="btn btn--primary" style={{ marginLeft: "auto" }}>
          <I.upload size={14} /> แนบเข้าระบบ
        </button>
      </div>
    </div>
  );
};

const Dropzone = ({ onUpload }) => (
  <div style={{
    border: "2px dashed var(--ink-300)", borderRadius: 12, padding: 28,
    textAlign: "center", background: "var(--ink-50)", cursor: "pointer",
  }} onClick={onUpload}>
    <div style={{ width: 48, height: 48, borderRadius: 12, background: "white", margin: "0 auto 10px", display: "grid", placeItems: "center", color: "var(--tcg-blue-700)" }}>
      <I.upload size={22} />
    </div>
    <div style={{ fontSize: 13.5, fontWeight: 600 }}>คลิกหรือลากไฟล์มาที่นี่</div>
    <div style={{ fontSize: 12, color: "var(--ink-500)", marginTop: 4 }}>
      รองรับ PDF, JPG, PNG · ขนาดไม่เกิน 20 MB
    </div>
  </div>
);

window.FraudScreen = FraudScreen;
