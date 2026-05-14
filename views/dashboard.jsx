function StatTile({ label, value, delta, deltaDir, spark, accent }) {
  return (
    <div className="stat">
      <div className="stat-label">{label}</div>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8 }}>
        <div className="stat-value">{value}</div>
        {delta && (
          <div className={`stat-delta ${deltaDir}`}>
            {deltaDir === "up" ? <Icons.ArrowUp className="ic ic-sm" /> : <Icons.ArrowDown className="ic ic-sm" />}
            {delta}
          </div>
        )}
      </div>
      {spark && <div className="stat-sparkline"><Sparkline data={spark} w={120} h={40} color={accent || "var(--lime-deep)"} /></div>}
    </div>
  );
}

function DashboardView({ onNavigate }) {
  const s = SEED.stats;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        <StatTile label="Inspecciones · 30d" value={s.inspecciones.value} delta={s.inspecciones.delta} deltaDir="up" spark={s.inspecciones.spark} />
        <StatTile label="Hallazgos abiertos" value={s.hallazgos.value} delta={s.hallazgos.delta} deltaDir="down" spark={s.hallazgos.spark} accent="var(--red)" />
        <StatTile label="Cumplimiento" value={s.cumplimiento.value} delta={s.cumplimiento.delta} deltaDir="up" spark={s.cumplimiento.spark} />
        <StatTile label="Equipo activo" value={s.equipo.value} delta={s.equipo.delta} deltaDir="up" spark={s.equipo.spark} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 14 }}>
        <div className="card">
          <div className="card-head">
            <h3>Cumplimiento · últimos 30 días</h3>
            <div style={{ display: "flex", gap: 6 }}>
              <Chip tone="lime" dot>↑ 4 pts vs mes previo</Chip>
              <button className="btn sm ghost"><Icons.More className="ic ic-sm" /></button>
            </div>
          </div>
          <div className="card-body" style={{ padding: "8px 18px 18px" }}>
            <AreaChart data={SEED.serieCumplimiento.map((d, i) => ({ ...d, label: i % 5 === 0 ? `${i + 1}` : "" }))} w={800} h={200} />
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <h3>Necesita tu atención</h3>
            <Chip tone="red" dot>3 críticos</Chip>
          </div>
          <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: 10, padding: 12 }}>
            {[
              { sev: "critica", titulo: "Fisura horizontal C-12", proyecto: "Edificio Quindío", t: "hace 12 min" },
              { sev: "alta", titulo: "Andamio sin línea de vida nivel 4", proyecto: "Centro Logístico Pacífico", t: "hace 1 h" },
              { sev: "alta", titulo: "Almacenamiento químicos sin rotulado", proyecto: "Refinería Cartagena", t: "ayer" },
            ].map((h, i) => (
              <div key={i} onClick={() => onNavigate("hallazgos")} style={{
                display: "flex", gap: 12, padding: 10, borderRadius: 10,
                border: "1px solid var(--border)", cursor: "pointer",
                background: "var(--surface-2)", transition: "background 120ms",
              }}
              onMouseEnter={e => e.currentTarget.style.background = "var(--bg-2)"}
              onMouseLeave={e => e.currentTarget.style.background = "var(--surface-2)"}>
                <div style={{ width: 4, alignSelf: "stretch", borderRadius: 4, background: h.sev === "critica" ? "var(--red)" : "var(--amber)" }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 500, marginBottom: 3 }}>{h.titulo}</div>
                  <div style={{ fontSize: 11.5, color: "var(--muted)" }}>{h.proyecto} · {h.t}</div>
                </div>
                <Icons.ChevronRight className="ic ic-sm" style={{ alignSelf: "center", color: "var(--muted)" }} />
              </div>
            ))}
            <button className="btn ghost" style={{ alignSelf: "flex-start", color: "var(--muted)" }} onClick={() => onNavigate("hallazgos")}>
              Ver todos los hallazgos <Icons.ArrowRight className="ic ic-sm" />
            </button>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 14 }}>
        <div className="card">
          <div className="card-head">
            <h3>Proyectos activos</h3>
            <button className="btn sm ghost">Ver todos <Icons.ArrowRight className="ic ic-sm" /></button>
          </div>
          <div style={{ padding: "4px 0" }}>
            <table className="dt">
              <thead>
                <tr>
                  <th>Proyecto</th><th>Ubicación</th>
                  <th style={{ textAlign: "right" }}>Inspecciones</th>
                  <th>Cumplimiento</th><th>Equipo</th>
                </tr>
              </thead>
              <tbody>
                {SEED.proyectos.map(p => (
                  <tr key={p.nombre}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 30, height: 30, borderRadius: 7, background: "var(--bg-2)", display: "grid", placeItems: "center" }}>
                          <Icons.Layers className="ic ic-sm" style={{ color: "var(--muted)" }}/>
                        </div>
                        <div style={{ fontWeight: 500 }}>{p.nombre}</div>
                      </div>
                    </td>
                    <td className="muted">{p.lugar}</td>
                    <td style={{ textAlign: "right" }} className="mono">{p.insp}</td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 80, height: 5, background: "var(--bg-2)", borderRadius: 3, overflow: "hidden" }}>
                          <div style={{ width: `${p.cumpl}%`, height: "100%", background: p.cumpl >= 90 ? "var(--lime-deep)" : p.cumpl >= 85 ? "var(--amber)" : "var(--red)" }} />
                        </div>
                        <span className="mono" style={{ fontSize: 12 }}>{p.cumpl}%</span>
                      </div>
                    </td>
                    <td><AvatarStack names={["Marco Ruiz", "Inés Patiño", "Diego López", "Andrea Torres"]} max={3} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <h3>En campo ahora</h3>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11, color: "var(--muted)" }}>
              <span className="pulse-dot" style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--lime)", display: "inline-block" }}/>
              en vivo
            </span>
          </div>
          <div className="card-body" style={{ padding: 14 }}>
            {SEED.equipo.filter(e => e.estado === "en_campo").map((m, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: i < 2 ? "1px solid var(--border)" : "none" }}>
                <Avatar name={m.name} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{m.name}</div>
                  <div style={{ fontSize: 11.5, color: "var(--muted)", display: "flex", alignItems: "center", gap: 4 }}>
                    <Icons.Location className="ic" style={{ width: 11, height: 11 }} />{m.proyecto}
                  </div>
                </div>
                <Chip tone="lime" dot>activo</Chip>
              </div>
            ))}
            <button className="btn ghost" style={{ marginTop: 8, color: "var(--muted)" }}>
              <Icons.Map className="ic ic-sm" /> Ver mapa de equipo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

window.DashboardView = DashboardView;
