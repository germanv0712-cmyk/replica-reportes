function EquipoView() {
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
        {[
          { l: "Miembros", v: SEED.equipo.length },
          { l: "En campo ahora", v: SEED.equipo.filter(e => e.estado === "en_campo").length },
          { l: "Activos esta semana", v: 22 },
          { l: "Inspecciones promedio", v: 28 },
        ].map(s => (
          <div key={s.l} style={{ padding: 14, border: "1px solid var(--border)", borderRadius: 12, background: "var(--surface)" }}>
            <div style={{ fontSize: 11, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>{s.l}</div>
            <div className="display" style={{ fontSize: 24, fontWeight: 500 }}>{s.v}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14 }}>
        {SEED.equipo.map(m => (
          <div key={m.name} style={{ padding: 16, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, transition: "all 140ms", cursor: "pointer" }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = "var(--sh-md)"; e.currentTarget.style.transform = "translateY(-1px)"; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "none"; }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 14 }}>
              <div style={{ position: "relative" }}>
                <Avatar name={m.name} />
                <span style={{ position: "absolute", bottom: -1, right: -1, width: 9, height: 9, borderRadius: "50%", background: m.estado === "offline" ? "var(--muted-2)" : m.estado === "en_campo" ? "var(--lime)" : "var(--green)", border: "2px solid var(--surface)" }}/>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 500, fontSize: 14, marginBottom: 2 }}>{m.name}</div>
                <div style={{ fontSize: 11.5, color: "var(--muted)" }}>{m.rol}</div>
              </div>
              <Chip tone={estadoTone[m.estado]} dot>{estadoLabel[m.estado]}</Chip>
            </div>
            <div style={{ fontSize: 11.5, color: "var(--muted)", marginBottom: 12, display: "flex", alignItems: "center", gap: 4 }}>
              <Icons.Layers className="ic" style={{ width: 11, height: 11 }} />{m.proyecto}
            </div>
            <div style={{ display: "flex", gap: 10, borderTop: "1px solid var(--border)", paddingTop: 12 }}>
              <div style={{ flex: 1 }}>
                <div className="mono" style={{ fontSize: 16, fontWeight: 500 }}>{m.insp}</div>
                <div style={{ fontSize: 10.5, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Inspecciones</div>
              </div>
              <div style={{ flex: 1 }}>
                <div className="mono" style={{ fontSize: 16, fontWeight: 500 }}>{m.hall}</div>
                <div style={{ fontSize: 10.5, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Hallazgos</div>
              </div>
              <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "flex-end", justifyContent: "center" }}>
                <Sparkline data={[2,4,3,5,4,6,7]} w={60} h={22} />
              </div>
            </div>
          </div>
        ))}
        <div style={{ padding: 16, border: "1.5px dashed var(--border-2)", borderRadius: 14, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, color: "var(--muted)", fontSize: 13, minHeight: 180, cursor: "pointer" }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", border: "1.5px dashed var(--border-2)", display: "grid", placeItems: "center" }}>
            <Icons.Plus className="ic" />
          </div>
          Invitar miembro
        </div>
      </div>
    </div>
  );
}

window.EquipoView = EquipoView;
