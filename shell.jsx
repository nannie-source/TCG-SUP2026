// Shell.jsx — sidebar, topbar, breadcrumbs

const Sidebar = ({ active, onNavigate, inboxCount = 12 }) => {
  const items = [
    { id: "dashboard", label: "หน้าหลัก", ico: I.dashboard },
    { id: "inbox", label: "Inbox ผู้อนุมัติ", ico: I.inbox, badge: inboxCount, group: "งานพิจารณา" },
    { id: "review", label: "พิจารณาคำขอ", ico: I.fileSearch },
    { id: "fraud", label: "ตรวจสอบ Fraud", ico: I.shield },
    { id: "queries", label: "ค้นหาคำขอ", ico: I.search, group: "ข้อมูล" },
    { id: "customers", label: "ข้อมูลลูกค้า", ico: I.user },
    { id: "lg", label: "หนังสือค้ำประกัน", ico: I.file },
    { id: "reports", label: "รายงาน", ico: I.chart, group: "อื่น ๆ" },
    { id: "settings", label: "ตั้งค่า", ico: I.briefcase },
  ];

  let lastGroup = null;

  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <img src="assets/tcg-logo.svg" alt="TCG" />
        <div className="name">
          <div className="t1">TCG Core Business</div>
          <div className="t2">ระบบพิจารณาคำค้ำประกัน</div>
        </div>
      </div>

      <div className="sidebar__user">
        <div className="avatar">วร</div>
        <div className="meta">
          <div className="nm">วิรัตน์ เจริญพัฒน์</div>
          <div className="rl">ผู้อนุมัติ · ระดับ 30M</div>
        </div>
      </div>

      <nav className="sidebar__nav">
        {items.map((it) => {
          const showGroup = it.group && it.group !== lastGroup;
          if (it.group) lastGroup = it.group;
          return (
            <React.Fragment key={it.id}>
              {showGroup && <div className="nav-section">{it.group}</div>}
              <button
                className={"nav-item" + (active === it.id ? " active" : "")}
                onClick={() => onNavigate?.(it.id)}
              >
                <it.ico />
                <span>{it.label}</span>
                {it.badge && <span className="badge">{it.badge}</span>}
              </button>
            </React.Fragment>
          );
        })}
      </nav>
    </aside>
  );
};

const Topbar = ({ crumbs = [] }) => {
  return (
    <div className="topbar">
      <div className="crumbs">
        {crumbs.map((c, i) => (
          <React.Fragment key={i}>
            <span className={i === crumbs.length - 1 ? "here" : ""}>{c}</span>
            {i < crumbs.length - 1 && <span className="sep">/</span>}
          </React.Fragment>
        ))}
      </div>
      <div className="topbar__spacer" />
      <div className="topbar__search">
        <I.search className="ico" />
        <input placeholder="ค้นหาเลขที่คำขอ, ชื่อลูกค้า, เลขประจำตัว..." />
      </div>
      <button className="icon-btn" title="แจ้งเตือน">
        <I.bell />
        <span className="dot" />
      </button>
      <button className="icon-btn" title="ช่วยเหลือ"><I.help /></button>
    </div>
  );
};

window.Sidebar = Sidebar;
window.Topbar = Topbar;
