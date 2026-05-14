function Heatmap() {
  const days = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
  const hours = Array.from({ length: 12 }, (_, i) => 7 + i);
  const value = (d, h) => {
    const isWeekend = d >= 5;
    const peak = (h === 9 || h === 14) ? 1 : 0.6;
    const dayMul = isWeekend ? 0.2 : (1 - Math.abs(d - 2) * 0.08);
    return Math.max(0, Math.min(1, peak * dayMul * (0.6 + ((d * 7 + h) % 5) * 0.1)));
  };
  return (
    <div style={{ display: "grid", gridTemplateColumns: "32px repeat(12, 1fr)", gap: 4, fontFamily: "var(--font-mono)", fontSize: 10 }}>
      <div />
      {hours.map(h => <div key={h} style={{ textAlign: "center", color: "var(--muted)" }}>{h}h</div>)}
      {days.map((d, di) => (
        <React.Fragment key={d}>
          <div style={{ color: "var(--muted)", display: "flex", alignItems: "center" }}>{d}</div>
          {hours.map((h, hi) => {
            const v = value(di, h);
            const a = v * 0.95 + 0.05;
            const bg = v === 0 ? "var(--bg-2)" : `rgba(45, 56, 30, ${a})`;
            return (
              <div key={`${di}-${hi}`} style={{ aspectRatio: "1", background: bg, borderRadius: 4, position: "relative" }} title={`${d} ${h}h — ${Math.round(v*40)} inspecciones`}>
                {v > 0.7 && <span style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", color: "var(--lime)", fontSize: 9, fontWeight: 600 }}>{Math.round(v*40)}</span>}
              </div>
            );
          })}
        </React.Fragment>
      ))}
    </div>
  );
}

function AnalyticsDashboard() {
  const hallazgosPorTipo = [
    { label: "HSE", value: 42, highlight: true }, { label: "Estr", value: 28 },
    { label: "Eléc", value: 18 }, { label: "Calid", value: 22 },
    { label: "Admin", value: 8 }, { label: "Soldd", value: 14 }, { label: "Mecán", value: 11 },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 16 }}>
        <div className="card">
          <div className="card-head">
            <h3>Hallazgos por categoría</h3>
            <div style={{ display: "flex", gap: 6 }}><Chip tone="outline">Últimos 30 días</Chip><button className="btn sm ghost"><Icons.More className="ic ic-sm" /></button></div>
          </div>
          <div className="card-body"><BarChart data={hallazgosPorTipo} w={700} h={220} accent="var(--lime)" /></div>
        </div>
        <div className="card">
          <div className="card-head"><h3>Tiempo promedio de cierre</h3><Chip tone="lime" dot>↓ 1.2 días</Chip></div>
          <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
              <span className="display" style={{ fontSize: 44, fontWeight: 500, letterSpacing: "-0.025em", lineHeight: 1 }}>3.4</span>
              <span style={{ color: "var(--muted)", fontSize: 14 }}>días</span>
            </div>
            {[{ l: "Crítica", v: 1.1, max: 5, c: "var(--red)" }, { l: "Alta", v: 2.4, max: 5, c: "var(--red)" }, { l: "Media", v: 4.2, max: 5, c: "var(--amber)" }, { l: "Baja", v: 5.8, max: 8, c: "var(--blue)" }].map(r => (
              <div key={r.l}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}><span>{r.l}</span><span className="mono">{r.v}d</span></div>
                <div style={{ height: 5, background: "var(--bg-2)", borderRadius: 3, overflow: "hidden" }}>
                  <div style={{ width: `${(r.v / r.max) * 100}%`, height: "100%", background: r.c, borderRadius: 3 }}/>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div className="card">
          <div className="card-head"><h3>Inspecciones por proyecto</h3></div>
          <div className="card-body">
            {SEED.proyectos.map(p => (
              <div key={p.nombre} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px dashed var(--border)" }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--lime-deep)" }}/>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 4 }}>{p.nombre}</div>
                  <div style={{ height: 5, background: "var(--bg-2)", borderRadius: 3 }}>
                    <div style={{ width: `${(p.insp / 130) * 100}%`, height: "100%", background: "var(--lime-deep)", borderRadius: 3 }}/>
                  </div>
                </div>
                <span className="mono" style={{ fontSize: 12, width: 40, textAlign: "right" }}>{p.insp}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <div className="card-head"><h3>Top inspectores · 30 días</h3><button className="btn sm ghost">Ver todos</button></div>
          <div className="card-body">
            {SEED.equipo.slice(0,5).sort((a,b) => b.insp - a.insp).map((m, i) => (
              <div key={m.name} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px dashed var(--border)" }}>
                <span className="mono" style={{ width: 22, color: "var(--muted)", fontSize: 11 }}>0{i+1}</span>
                <Avatar name={m.name} size="sm" />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{m.name}</div>
                  <div style={{ fontSize: 11.5, color: "var(--muted)" }}>{m.rol}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div className="mono" style={{ fontSize: 13, fontWeight: 500 }}>{m.insp}</div>
                  <div style={{ fontSize: 10, color: "var(--muted)" }}>insp</div>
                </div>
                <Sparkline data={[3,5,4,6,7,6,8]} w={56} h={20}/>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="card">
        <div className="card-head"><h3>Actividad por día y hora</h3><Chip tone="outline">Últimas 4 semanas</Chip></div>
        <div className="card-body" style={{ paddingTop: 22 }}><Heatmap /></div>
      </div>
    </div>
  );
}

function ExportsList() {
  const reports = [
    { id: "RPT-088", titulo: "Reporte semanal de cumplimiento", tipo: "PDF", tam: "2.4 MB", autor: "Lucía Vega", fecha: "Hoy · 08:20", paginas: 24 },
    { id: "RPT-087", titulo: "Hallazgos críticos · mayo", tipo: "PDF", tam: "1.1 MB", autor: "Lucía Vega", fecha: "Ayer · 18:00", paginas: 12 },
    { id: "RPT-086", titulo: "Inspecciones por proyecto", tipo: "XLSX", tam: "640 KB", autor: "Sistema", fecha: "Ayer · 06:00", paginas: 4 },
    { id: "RPT-085", titulo: "Auditoría eléctrica · Casanare", tipo: "PDF", tam: "8.2 MB", autor: "Diego López", fecha: "Lun 11 · 17:30", paginas: 56 },
    { id: "RPT-084", titulo: "Trazabilidad de hallazgo H-3416", tipo: "PDF", tam: "3.8 MB", autor: "Felipe Mejía", fecha: "Vie 8 · 14:12", paginas: 18 },
  ];
  return (
    <div className="card">
      <table className="dt">
        <thead><tr><th style={{ width: 90 }}>ID</th><th>Reporte</th><th>Tipo</th><th>Tamaño</th><th>Páginas</th><th>Generado por</th><th>Fecha</th><th></th></tr></thead>
        <tbody>
          {reports.map(r => (
            <tr key={r.id}>
              <td className="mono" style={{ fontSize: 11.5, color: "var(--muted)" }}>{r.id}</td>
              <td style={{ fontWeight: 500 }}>{r.titulo}</td>
              <td><Chip tone={r.tipo === "PDF" ? "red" : "green"}>{r.tipo}</Chip></td>
              <td className="mono" style={{ fontSize: 12 }}>{r.tam}</td>
              <td className="mono" style={{ fontSize: 12 }}>{r.paginas}</td>
              <td><div style={{ display: "flex", alignItems: "center", gap: 8 }}><Avatar name={r.autor} size="sm" /><span style={{ fontSize: 12.5 }}>{r.autor}</span></div></td>
              <td className="muted" style={{ fontSize: 12 }}>{r.fecha}</td>
              <td><div style={{ display: "flex", gap: 4 }}><button className="btn sm ghost"><Icons.Eye className="ic ic-sm" /></button><button className="btn sm ghost"><Icons.Download className="ic ic-sm" /></button></div></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ScheduledReports() {
  return (
    <div className="card">
      <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          { titulo: "Reporte semanal de cumplimiento", freq: "Cada lunes · 08:00", dest: 6, prox: "Lun 18 may · 08:00" },
          { titulo: "Hallazgos críticos abiertos", freq: "Diario · 18:00", dest: 4, prox: "Hoy · 18:00" },
          { titulo: "Inspecciones por proyecto", freq: "Cada quincena", dest: 12, prox: "Sab 24 may · 06:00" },
        ].map((r, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, padding: 16, border: "1px solid var(--border)", borderRadius: 12, background: "var(--surface)" }}>
            <div style={{ width: 44, height: 44, borderRadius: 10, background: "var(--lime-soft)", display: "grid", placeItems: "center", color: "var(--lime-deep)" }}>
              <Icons.Calendar className="ic ic-lg" />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 500, fontSize: 14, marginBottom: 4 }}>{r.titulo}</div>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>{r.freq} · {r.dest} destinatarios</div>
            </div>
            <div style={{ textAlign: "right", fontSize: 11.5 }}>
              <div style={{ color: "var(--muted)" }}>Próximo envío</div>
              <div className="mono" style={{ fontWeight: 500 }}>{r.prox}</div>
            </div>
            <button className="btn sm">Editar</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReportesView() {
  const [tab, setTab] = useState("dashboard");
  return (
    <div>
      <div className="tabs">
        {[{ id: "dashboard", label: "Vista analítica" }, { id: "exports", label: "Reportes generados" }, { id: "scheduled", label: "Programados" }].map(t => (
          <button key={t.id} className={`tab${tab === t.id ? " active" : ""}`} onClick={() => setTab(t.id)}>{t.label}</button>
        ))}
      </div>
      {tab === "dashboard" && <AnalyticsDashboard />}
      {tab === "exports" && <ExportsList />}
      {tab === "scheduled" && <ScheduledReports />}
    </div>
  );
}

window.ReportesView = ReportesView;
