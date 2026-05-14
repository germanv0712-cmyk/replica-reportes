function InspeccionesView({ onOpen }) {
  const [tab, setTab] = useState("todas");
  const [view, setView] = useState("list");
  const tabs = [
    { id: "todas", label: "Todas", count: SEED.inspecciones.length },
    { id: "en_curso", label: "En curso", count: SEED.inspecciones.filter(i => i.estado === "en_curso").length },
    { id: "revision", label: "En revisión", count: SEED.inspecciones.filter(i => i.estado === "revision").length },
    { id: "completada", label: "Completadas", count: SEED.inspecciones.filter(i => i.estado === "completada").length },
    { id: "atrasada", label: "Atrasadas", count: SEED.inspecciones.filter(i => i.estado === "atrasada").length },
  ];
  const items = tab === "todas" ? SEED.inspecciones : SEED.inspecciones.filter(i => i.estado === tab);

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
        <div className="tabs" style={{ marginBottom: 0, border: "none" }}>
          {tabs.map(t => (
            <button key={t.id} className={`tab${tab === t.id ? " active" : ""}`} onClick={() => setTab(t.id)}>
              {t.label}
              <span style={{ marginLeft: 6, color: "var(--muted)", fontFamily: "var(--font-mono)", fontSize: 11 }}>{t.count}</span>
            </button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 2, padding: 2, background: "var(--bg-2)", borderRadius: 8 }}>
          <button className="btn sm ghost" style={{ background: view === "list" ? "var(--surface)" : "transparent", boxShadow: view === "list" ? "var(--sh-sm)" : "none" }} onClick={() => setView("list")}>
            <Icons.Form className="ic ic-sm" />
          </button>
          <button className="btn sm ghost" style={{ background: view === "map" ? "var(--surface)" : "transparent", boxShadow: view === "map" ? "var(--sh-sm)" : "none" }} onClick={() => setView("map")}>
            <Icons.Map className="ic ic-sm" />
          </button>
        </div>
      </div>
      <div style={{ borderTop: "1px solid var(--border)", marginBottom: 20 }} />

      {view === "list" ? (
        <div className="card">
          <table className="dt">
            <thead>
              <tr>
                <th style={{ width: 90 }}>ID</th>
                <th>Inspección</th>
                <th>Asignado</th>
                <th>Progreso</th>
                <th>Hallazgos</th>
                <th>Fecha</th>
                <th style={{ width: 40 }}></th>
              </tr>
            </thead>
            <tbody>
              {items.map(i => (
                <tr key={i.id} style={{ cursor: "pointer" }} onClick={() => onOpen(i.id)}>
                  <td className="mono" style={{ fontSize: 11.5, color: "var(--muted)" }}>{i.id}</td>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <ProgressRing value={i.progreso} size={28} stroke={2.5} />
                      <div>
                        <div style={{ fontWeight: 500, marginBottom: 2 }}>{i.title}</div>
                        <div style={{ fontSize: 11.5, color: "var(--muted)", display: "flex", alignItems: "center", gap: 6 }}>
                          <span>{i.proyecto}</span><span>·</span>
                          <Icons.Location className="ic" style={{ width: 11, height: 11 }} />{i.ubic}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <Avatar name={i.asignado} size="sm" />
                      <span style={{ fontSize: 12.5 }}>{i.asignado}</span>
                    </div>
                  </td>
                  <td><Chip tone={estadoTone[i.estado]} dot>{estadoLabel[i.estado]}</Chip></td>
                  <td>
                    {i.hallazgos > 0 ? (
                      <div style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                        <Icons.Flag className="ic ic-sm" style={{ color: i.hallazgos >= 3 ? "var(--red)" : "var(--amber)" }}/>
                        <span className="mono" style={{ fontSize: 12 }}>{i.hallazgos}</span>
                      </div>
                    ) : <span className="muted mono" style={{ fontSize: 12 }}>0</span>}
                  </td>
                  <td className="muted" style={{ fontSize: 12 }}>{i.fecha}</td>
                  <td><Icons.ChevronRight className="ic ic-sm" style={{ color: "var(--muted)" }}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <MapView items={items} onOpen={onOpen} />
      )}
    </div>
  );
}

function MapView({ items, onOpen }) {
  const pins = [
    { x: 28, y: 38, item: items[0] }, { x: 62, y: 24, item: items[1] },
    { x: 78, y: 58, item: items[2] }, { x: 18, y: 72, item: items[3] },
    { x: 50, y: 80, item: items[4] }, { x: 88, y: 30, item: items[5] },
  ].filter(p => p.item);

  return (
    <div className="card" style={{ overflow: "hidden", position: "relative", height: 560 }}>
      <div style={{
        position: "absolute", inset: 0,
        background: `radial-gradient(ellipse at 30% 40%, rgba(212,244,88,0.06), transparent 50%),
          radial-gradient(ellipse at 70% 70%, rgba(62,99,221,0.05), transparent 50%), var(--surface-2)`,
      }}>
        <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--border)" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          <path d="M 0 320 Q 200 280 400 360 T 800 340" fill="none" stroke="var(--border-2)" strokeWidth="2" />
          <path d="M 200 0 Q 230 200 250 400 T 280 700" fill="none" stroke="var(--border-2)" strokeWidth="2" />
          <path d="M 600 0 Q 580 250 620 500" fill="none" stroke="var(--border-2)" strokeWidth="2" />
        </svg>
        {pins.map((p, i) => (
          <button key={i} onClick={() => onOpen(p.item.id)} style={{
            position: "absolute", left: `${p.x}%`, top: `${p.y}%`,
            transform: "translate(-50%, -100%)",
            display: "flex", flexDirection: "column", alignItems: "center", gap: 4, cursor: "pointer",
          }}>
            <div style={{
              padding: "4px 10px", borderRadius: 100,
              background: p.item.estado === "en_curso" ? "var(--lime)" : p.item.estado === "atrasada" ? "var(--red)" : "var(--ink)",
              color: p.item.estado === "en_curso" ? "var(--lime-deep)" : "white",
              fontSize: 11, fontWeight: 500, whiteSpace: "nowrap", boxShadow: "var(--sh-md)",
            }}>{p.item.id}</div>
            <div style={{
              width: 0, height: 0,
              borderLeft: "5px solid transparent", borderRight: "5px solid transparent",
              borderTop: `7px solid ${p.item.estado === "en_curso" ? "var(--lime)" : p.item.estado === "atrasada" ? "var(--red)" : "var(--ink)"}`,
            }}/>
          </button>
        ))}
      </div>
      <div style={{ position: "absolute", bottom: 16, left: 16, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: "10px 14px", boxShadow: "var(--sh-md)", fontSize: 12 }}>
        <div style={{ fontWeight: 500, marginBottom: 4 }}>Filtros activos</div>
        <div style={{ display: "flex", gap: 6 }}>
          <Chip tone="lime" dot>En curso · 1</Chip>
          <Chip tone="red" dot>Atrasada · 1</Chip>
        </div>
      </div>
    </div>
  );
}

window.InspeccionesView = InspeccionesView;
