// ReviewHeader.jsx — top header for review screen with summary + actions

const ReviewHeader = ({ request, onBack, onApprove, onReject, onPause, onFraud }) => {
  if (!request) return null;
  return (
    <div style={{ background: "white", borderBottom: "1px solid var(--ink-200)", padding: "16px 28px", position: "sticky", top: 60, zIndex: 15 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 12 }}>
        <button className="icon-btn" onClick={onBack} title="กลับ"><I.arrowLeft /></button>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1, flexWrap: "wrap" }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>คำขอเลขที่ {request.id}</h2>
          <span className="badge badge--solid-blue">{request.tier}</span>
          <RiskBadge level={request.risk} />
          <span className="badge badge--warn badge--dot">อยู่ระหว่างพิจารณา</span>
        </div>
        <SLAPill sla={request.sla} />
      </div>

      {/* Summary strip */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1.5fr 1.2fr 1fr 1fr 1fr", gap: 18, alignItems: "center", padding: "10px 4px 0", borderTop: "1px dashed var(--ink-200)" }}>
        <SumCell label="ลูกค้า" value={request.customer} sub={request.citizenId} />
        <SumCell label="ผลิตภัณฑ์ · ธนาคาร" value={request.product} sub={request.bank} />
        <SumCell label="ประเภทธุรกิจ" value={request.industry} sub={"ISIC " + request.isicCode} />
        <SumCell label="วงเงินขอ" value={(request.amount / 1_000_000).toFixed(2) + "M ฿"} sub={request.tier} mono accent />
        <SumCell label="วันที่ส่งคำขอ" value={request.submittedAt} sub={request.received} />
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
          <button className="btn btn--ghost btn--sm" onClick={onPause} title="ระงับ/ชะลอ">
            <I.pause size={13} /> ชะลอ
          </button>
          <button className="btn btn--ghost btn--sm" style={{ color: "var(--err-700)", borderColor: "var(--err-50)", background: "var(--err-50)" }} onClick={onFraud}>
            <I.flag size={13} /> Fraud
          </button>
        </div>
      </div>

      {/* AI alert if present */}
      {request.aiAlert && (
        <div className="ai-card" style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 10, padding: "10px 14px" }}>
          <span className="ai-pill"><span className="dot"></span> AI</span>
          <div style={{ fontSize: 13 }}>
            <strong>AI พบความผิดปกติ:</strong> {request.aiAlert}
          </div>
          <div style={{ marginLeft: "auto" }}>
            <button className="btn btn--ghost btn--sm">ตรวจสอบ <I.arrowRight size={12} /></button>
          </div>
        </div>
      )}
    </div>
  );
};

const SumCell = ({ label, value, sub, mono, accent }) => (
  <div>
    <div style={{ fontSize: 11, color: "var(--ink-500)", textTransform: "uppercase", letterSpacing: 0.4, fontWeight: 600 }}>{label}</div>
    <div style={{
      fontSize: 14, fontWeight: 600, marginTop: 3,
      fontFamily: mono ? "var(--font-mono)" : "inherit",
      color: accent ? "var(--tcg-blue-800)" : "var(--ink-900)",
    }}>{value}</div>
    {sub && <div style={{ fontSize: 11.5, color: "var(--ink-500)", marginTop: 1 }}>{sub}</div>}
  </div>
);

window.ReviewHeader = ReviewHeader;
