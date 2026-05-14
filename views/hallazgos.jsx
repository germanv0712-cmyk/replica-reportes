const ESTADOS_KANBAN = [
  { id: "abierto", label: "Abierto", color: "var(--red)", tone: "red" },
  { id: "en_revision", label: "En revisión", color: "var(--amber)", tone: "amber" },
  { id: "remediado", label: "Remediado", color: "var(--blue)", tone: "blue" },
  { id: "verificado", label: "Verificado", color: "var(--green)", tone: "green" },
];
const SEV_COLORS = {
  critica: { bg: "#FDE7E9", fg: "#B22329", border: "#F5C2C7" },
  alta: { bg: "#FDE7E9", fg: "#B22329", border: "#F5C2C7" },
  media: { bg: "#FEEFCB", fg: "#8F5500", border: "#F5D78A" },
  baja: { bg: "#E1E8FF", fg: "#2F4ABF", border: "#C7D3FA" },
};

function SeverityBadge({ sev }) {
  const c = SEV_COLORS[sev] || SEV_COLORS.media;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "1px 7px", borderRadius: 100, fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em", background: c.bg, color: c.fg, border: `1px solid ${c.border}` }}>
      <span style={{ width: 5, height: 5, borderRadius: "50%", background: c.fg }}/>{severidadLabel[sev]}
    </span>
  );
}

function HallazgosView() {
  const [items, setItems] = useState(SEED.hallazgos);
  const [draggedId, setDraggedId] = useState(null);
  const [overCol, setOverCol] = useState(null);
  const [view, setView] = useState("kanban");

  const handleDrop = (estado) => {
    if (draggedId) setItems(arr => arr.map(h => h.id === draggedId ? { ...h, estado } : h));
    setDraggedId(null); setOverCol(null);
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <div style={{ display: "flex", gap: 8 }}>
          <Chip tone="red" dot>{items.filter(i => i.estado === "abierto").length} abiertos</Chip>
          <Chip tone="amber" dot>{items.filter(i => i.estado === "en_revision").length} en revisión</Chip>
          <Chip tone="blue" dot>{items.filter(i => i.estado === "remediado").length} remediados</Chip>
          <Chip tone="green" dot>{items.filter(i => i.estado === "verificado").length} verificados</Chip>
        </div>
        <div style={{ display: "flex", gap: 2, padding: 2, background: "var(--bg-2)", borderRadius: 8 }}>
          {[{ id: "kanban", icon: "Layers", label: "Kanban" }, { id: "lista", icon: "Form", label: "Lista" }].map(t => {
            const Icon = Icons[t.icon];
            return (
              <button key={t.id} className="btn sm ghost" onClick={() => setView(t.id)}
                style={{ background: view === t.id ? "var(--surface)" : "transparent", boxShadow: view === t.id ? "var(--sh-sm)" : "none" }}>
                <Icon className="ic ic-sm" /> {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {view === "kanban" ? (
        <div className="kanban">
          {ESTADOS_KANBAN.map(col => {
            const colItems = items.filter(i => i.estado === col.id);
            return (
              <div key={col.id} className={`kanban-col${overCol === col.id ? " drop-over" : ""}`}
                onDragOver={(e) => { e.preventDefault(); setOverCol(col.id); }}
                onDragLeave={() => setOverCol(c => c === col.id ? null : c)}
                onDrop={() => handleDrop(col.id)}>
                <div className="kanban-col-head">
                  <div className="kanban-col-title">
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: col.color }} />
                    {col.label}
                    <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>{colItems.length}</span>
                  </div>
                  <button className="btn sm ghost"><Icons.Plus className="ic ic-sm" /></button>
                </div>
                {colItems.map(h => (
                  <div key={h.id} className={`kanban-card${draggedId === h.id ? " dragging" : ""}`}
                    draggable onDragStart={() => setDraggedId(h.id)}
                    onDragEnd={() => { setDraggedId(null); setOverCol(null); }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                      <span className="mono" style={{ fontSize: 10.5, color: "var(--muted)" }}>{h.id}</span>
                      <SeverityBadge sev={h.severidad} />
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 8, lineHeight: 1.35 }}>{h.titulo}</div>
                    {h.fotos > 0 && (
                      <div style={{ display: "flex", gap: 3, marginBottom: 10 }}>
                        {Array.from({ length: Math.min(h.fotos, 4) }).map((_, i) => <PhotoSlot key={i} w={36} h={36} tone={i % 2 ? "cool" : "warm"} label="" />)}
                        {h.fotos > 4 && <div style={{ width: 36, height: 36, borderRadius: 8, background: "var(--bg-2)", color: "var(--muted)", display: "grid", placeItems: "center", fontSize: 10, fontWeight: 500 }}>+{h.fotos - 4}</div>}
                      </div>
                    )}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 11, color: "var(--muted)" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}><Avatar name={h.asignado} size="xs" /><span>{h.asignado.split(" ")[0]}</span></div>
                      <span>{h.abierto}</span>
                    </div>
                  </div>
                ))}
                {colItems.length === 0 && (
                  <div style={{ padding: "20px 14px", textAlign: "center", fontSize: 11.5, color: "var(--muted-2)", border: "1.5px dashed var(--border-2)", borderRadius: 10 }}>
                    {overCol === col.id ? "Soltar aquí" : "Sin hallazgos"}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="card">
          <table className="dt">
            <thead><tr><th style={{ width: 90 }}>ID</th><th>Hallazgo</th><th>Severidad</th><th>Estado</th><th>Asignado</th><th>Proyecto</th><th>Antigüedad</th></tr></thead>
            <tbody>
              {items.map(h => (
                <tr key={h.id}>
                  <td className="mono" style={{ fontSize: 11.5, color: "var(--muted)" }}>{h.id}</td>
                  <td style={{ maxWidth: 320 }}>
                    <div style={{ fontWeight: 500, marginBottom: 2 }}>{h.titulo}</div>
                    <div style={{ fontSize: 11.5, color: "var(--muted)" }}><span className="mono">{h.inspeccion}</span> · {h.fotos} fotos</div>
                  </td>
                  <td><SeverityBadge sev={h.severidad} /></td>
                  <td><Chip tone={estadoTone[h.estado]} dot>{estadoLabel[h.estado]}</Chip></td>
                  <td><div style={{ display: "flex", alignItems: "center", gap: 8 }}><Avatar name={h.asignado} size="sm" /><span style={{ fontSize: 12.5 }}>{h.asignado}</span></div></td>
                  <td className="muted" style={{ fontSize: 12 }}>{h.proyecto}</td>
                  <td className="muted mono" style={{ fontSize: 12 }}>{h.abierto}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

window.HallazgosView = HallazgosView;
