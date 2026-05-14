function TrazabilidadView() {
  const [filter, setFilter] = useState("todo");
  const [hoverIdx, setHoverIdx] = useState(null);
  const events = SEED.trazabilidad;
  const buckets = Array.from({ length: 48 }, (_, i) => Math.round(Math.max(0, Math.sin(i / 4) * 5 + (i % 7) + (i > 32 && i < 42 ? 8 : 0))));
  const maxB = Math.max(...buckets);
  const groupByDay = events.reduce((acc, e) => { (acc[e.fecha] = acc[e.fecha] || []).push(e); return acc; }, {});

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <div style={{ display: "flex", gap: 6 }}>
          {[{ id: "todo", label: "Todo" }, { id: "inspecciones", label: "Inspecciones" }, { id: "hallazgos", label: "Hallazgos" }, { id: "reportes", label: "Reportes" }, { id: "sistema", label: "Sistema" }].map(f => (
            <button key={f.id} className={`btn sm${filter === f.id ? " primary" : ""}`} onClick={() => setFilter(f.id)}>{f.label}</button>
          ))}
        </div>
        <button className="btn sm"><Icons.Download className="ic ic-sm" /> Exportar log</button>
      </div>

      <div className="card" style={{ padding: 18, marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 11, color: "var(--muted)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>Ventana de tiempo · arrastra para navegar</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span className="display" style={{ fontSize: 20, fontWeight: 500 }}>12 may, 00:00</span>
              <Icons.ArrowRight className="ic ic-sm" style={{ color: "var(--muted)" }}/>
              <span className="display" style={{ fontSize: 20, fontWeight: 500 }}>13 may, 23:59</span>
            </div>
          </div>
          <div style={{ display: "flex", gap: 4 }}>
            {["1h", "24h", "7d", "30d"].map(p => (
              <button key={p} className="btn sm" style={{ background: p === "24h" ? "var(--ink)" : "var(--surface)", color: p === "24h" ? "var(--bg)" : "var(--ink)", border: `1px solid ${p === "24h" ? "var(--ink)" : "var(--border)"}`, minWidth: 40, justifyContent: "center" }}>{p}</button>
            ))}
          </div>
        </div>
        <div style={{ position: "relative", paddingBottom: 18 }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 2, height: 72 }}>
            {buckets.map((v, i) => (
              <div key={i} onMouseEnter={() => setHoverIdx(i)} onMouseLeave={() => setHoverIdx(null)}
                style={{ flex: 1, height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", cursor: "pointer" }}>
                <div style={{ height: `${(v / maxB) * 100}%`, minHeight: v > 0 ? 4 : 2, background: hoverIdx === i ? "var(--lime-deep)" : i >= 24 ? "var(--lime-deep)" : "var(--border-2)", borderRadius: 2, transition: "all 100ms" }} />
              </div>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontSize: 10.5, color: "var(--muted)", fontFamily: "var(--font-mono)" }}>
            <span>00:00 · 12 may</span><span>12:00</span><span>00:00 · 13 may</span><span>12:00</span><span>ahora</span>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
        {[{ l: "Eventos totales", v: 248, d: "+18%" }, { l: "Inspecciones", v: 36, d: "+4" }, { l: "Hallazgos creados", v: 12, d: "-3" }, { l: "Usuarios activos", v: 18, d: "+2" }].map(s => (
          <div key={s.l} style={{ padding: 14, border: "1px solid var(--border)", borderRadius: 12, background: "var(--surface)" }}>
            <div style={{ fontSize: 11, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>{s.l}</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
              <span className="display" style={{ fontSize: 24, fontWeight: 500 }}>{s.v}</span>
              <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>{s.d}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-head"><h3>Eventos · 13 may 2026</h3><Chip tone="lime" dot>en vivo</Chip></div>
        <div className="card-body" style={{ padding: 22 }}>
          {Object.entries(groupByDay).map(([day, items]) => (
            <div key={day} style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 11, color: "var(--muted)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>{day}</div>
              <div className="timeline">
                {items.map((e, i) => (
                  <div key={i} className="tl-item">
                    <div className={`tl-dot ${e.dot === "ink" ? "" : e.dot}`} />
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 14, padding: 12, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10 }}>
                      <div style={{ minWidth: 50 }}><div className="mono" style={{ fontSize: 12, fontWeight: 500 }}>{e.t}</div></div>
                      <Avatar name={e.actor} size="sm" />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, marginBottom: 4 }}>
                          <span style={{ fontWeight: 500 }}>{e.actor}</span>
                          <span style={{ color: "var(--muted)" }}> {e.accion} </span>
                          <span className="mono" style={{ fontSize: 12, padding: "1px 5px", background: "var(--bg-2)", borderRadius: 4 }}>{e.target}</span>
                        </div>
                        <div style={{ fontSize: 12, color: "var(--muted)" }}>{e.detalle}</div>
                      </div>
                      <button className="btn sm ghost" style={{ color: "var(--muted)" }}><Icons.ArrowRight className="ic ic-sm" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

window.TrazabilidadView = TrazabilidadView;
