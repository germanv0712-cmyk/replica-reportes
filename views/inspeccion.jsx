const FORM_SECTIONS = [
  { id: "general", titulo: "Información general", campos: [
    { id: "proyecto", label: "Proyecto", type: "select", value: "Edificio Quindío", options: ["Edificio Quindío", "Centro Logístico Pacífico", "Planta Solar Casanare"] },
    { id: "ubic", label: "Ubicación específica", type: "text", value: "Torre B · Piso 12 · Eje C-D" },
    { id: "fecha", label: "Fecha y hora", type: "datetime", value: "13/05/2026 · 14:30" },
    { id: "supervisor", label: "Supervisor responsable", type: "user", value: "Lucía Vega" },
  ]},
  { id: "estructural", titulo: "Verificación estructural", campos: [
    { id: "columnas", label: "Estado de columnas", type: "rating", value: 4 },
    { id: "fisuras", label: "¿Se observan fisuras visibles?", type: "yesno", value: "si" },
    { id: "fisura_loc", label: "Localización de fisuras", type: "text", value: "Columna C-12, cara este — fisura horizontal de ~30 cm" },
    { id: "ancho", label: "Ancho de fisura (mm)", type: "number", value: "2.4", unit: "mm" },
    { id: "fotos", label: "Evidencia fotográfica", type: "photos", count: 5 },
  ]},
  { id: "acabados", titulo: "Acabados y terminados", campos: [
    { id: "muros", label: "Calidad de muros", type: "rating", value: 5 },
    { id: "pisos", label: "Nivelación de pisos", type: "rating", value: 4 },
  ]},
  { id: "firma", titulo: "Firma y cierre", campos: [
    { id: "obs", label: "Observaciones adicionales", type: "textarea", value: "" },
    { id: "firma", label: "Firma supervisor", type: "signature" },
  ]},
];

const textInputStyle = {
  width: "100%", padding: "10px 12px", borderRadius: 8,
  background: "var(--surface)", border: "1px solid var(--border)",
  fontSize: 13.5, outline: "none", fontFamily: "var(--font-sans)",
};

function RatingField({ value }) {
  return (
    <div style={{ display: "flex", gap: 6 }}>
      {[1,2,3,4,5].map(n => (
        <button key={n} style={{
          width: 38, height: 38, borderRadius: 10,
          background: n <= value ? "var(--lime)" : "var(--surface)",
          border: `1px solid ${n <= value ? "var(--lime-2)" : "var(--border)"}`,
          color: n <= value ? "var(--lime-deep)" : "var(--muted)",
          fontWeight: 500, fontSize: 14, transition: "all 120ms",
        }}>{n}</button>
      ))}
      <span style={{ alignSelf: "center", marginLeft: 12, fontSize: 12, color: "var(--muted)" }}>
        {["", "Muy malo", "Malo", "Aceptable", "Bueno", "Excelente"][value]}
      </span>
    </div>
  );
}

function YesNoField({ value }) {
  return (
    <div style={{ display: "flex", gap: 8 }}>
      {[{ id: "si", label: "Sí" }, { id: "no", label: "No" }, { id: "na", label: "N/A" }].map(o => (
        <button key={o.id} style={{
          padding: "10px 22px", borderRadius: 8,
          background: value === o.id ? "var(--ink)" : "var(--surface)",
          color: value === o.id ? "var(--bg)" : "var(--ink)",
          border: `1px solid ${value === o.id ? "var(--ink)" : "var(--border)"}`,
          fontWeight: 500, fontSize: 13, minWidth: 80,
        }}>{o.label}</button>
      ))}
    </div>
  );
}

function PhotosField({ count }) {
  const labels = ["fisura general", "detalle 30cm", "regla escala", "armadura", "contexto eje"];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} style={{ position: "relative" }}>
          <PhotoSlot label={labels[i] || "foto"} w={120} h={90} tone={i % 2 ? "cool" : "warm"} />
          <span style={{ position: "absolute", top: 6, right: 6, background: "rgba(15,16,17,0.8)", color: "white", fontSize: 9, fontFamily: "var(--font-mono)", padding: "1px 5px", borderRadius: 4 }}>{`0${i+1}`}</span>
        </div>
      ))}
      <button style={{ width: 120, height: 90, border: "1.5px dashed var(--border-2)", borderRadius: 8, background: "transparent", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, color: "var(--muted)", fontSize: 11 }}>
        <Icons.Camera className="ic ic-lg" /> Agregar foto
      </button>
    </div>
  );
}

function SignatureField() {
  return (
    <div style={{ height: 100, border: "1.5px dashed var(--border-2)", borderRadius: 8, background: "var(--surface-2)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--muted)", fontSize: 12, gap: 8 }}>
      <Icons.Pencil className="ic ic-sm" /> Firma aquí — toca y arrastra
    </div>
  );
}

function FormField({ field, last }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 24, padding: "18px 22px", borderBottom: last ? "none" : "1px solid var(--border)", alignItems: "flex-start" }}>
      <div style={{ paddingTop: 4 }}>
        <div style={{ fontSize: 13.5, fontWeight: 500 }}>{field.label}</div>
        <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2, fontFamily: "var(--font-mono)" }}>{field.id}</div>
      </div>
      <div>
        {field.type === "text" && <input defaultValue={field.value} style={textInputStyle} />}
        {field.type === "textarea" && <textarea placeholder="Escribe tus observaciones…" defaultValue={field.value} rows={3} style={{ ...textInputStyle, resize: "vertical" }} />}
        {field.type === "select" && <select defaultValue={field.value} style={textInputStyle}>{field.options.map(o => <option key={o}>{o}</option>)}</select>}
        {field.type === "datetime" && (
          <div style={{ ...textInputStyle, display: "flex", alignItems: "center", gap: 8 }}>
            <Icons.Calendar className="ic ic-sm" style={{ color: "var(--muted)" }} />
            <span>{field.value}</span>
            <Icons.Location className="ic ic-sm" style={{ marginLeft: "auto", color: "var(--lime-deep)" }} />
            <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>4.7110, -74.0721</span>
          </div>
        )}
        {field.type === "user" && (
          <div style={{ ...textInputStyle, display: "flex", alignItems: "center", gap: 10 }}>
            <Avatar name={field.value} size="sm" /><span>{field.value}</span>
          </div>
        )}
        {field.type === "number" && (
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input defaultValue={field.value} style={{ ...textInputStyle, width: 120 }} />
            <span className="muted mono" style={{ fontSize: 12 }}>{field.unit}</span>
          </div>
        )}
        {field.type === "rating" && <RatingField value={field.value} />}
        {field.type === "yesno" && <YesNoField value={field.value} />}
        {field.type === "photos" && <PhotosField count={field.count} />}
        {field.type === "signature" && <SignatureField />}
      </div>
    </div>
  );
}

function FormSection({ section }) {
  return (
    <div className="card drop-in" key={section.id}>
      <div className="card-head">
        <h3>{section.titulo}</h3>
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11.5, color: "var(--muted)" }}>
          <Icons.Wifi className="ic ic-sm" style={{ color: "var(--green)" }}/> Guardado · hace 4 seg
        </div>
      </div>
      <div className="card-body" style={{ padding: 0 }}>
        {section.campos.map((c, i) => <FormField key={c.id} field={c} last={i === section.campos.length - 1} />)}
      </div>
    </div>
  );
}

function MobilePreview({ activeSec }) {
  return (
    <div className="phone">
      <div className="phone-notch" />
      <div className="phone-screen">
        <div style={{ padding: "16px 22px 6px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11, fontFamily: "var(--font-mono)", fontWeight: 500 }}>
          <span>14:42</span>
          <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
            <Icons.Signal className="ic" style={{ width: 13, height: 13 }} />
            <Icons.Wifi className="ic" style={{ width: 13, height: 13 }} />
            <Icons.Battery className="ic" style={{ width: 22, height: 13 }} />
          </div>
        </div>
        <div style={{ padding: "10px 16px", display: "flex", alignItems: "center", gap: 10 }}>
          <button style={{ width: 32, height: 32, borderRadius: 8, background: "var(--bg-2)", display: "grid", placeItems: "center" }}>
            <Icons.ArrowRight className="ic ic-sm" style={{ transform: "rotate(180deg)" }}/>
          </button>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 9, color: "var(--muted)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.06em" }}>INS-1248 · 65%</div>
            <div style={{ fontSize: 13, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>Torre B Piso 12</div>
          </div>
          <ProgressRing value={65} size={24} stroke={2.5} />
        </div>
        <div style={{ padding: "0 16px 10px", display: "flex", gap: 4 }}>
          {[1, 0.5, 0, 0].map((p, i) => (
            <div key={i} style={{ flex: 1, height: 3, background: "var(--bg-2)", borderRadius: 3, overflow: "hidden" }}>
              <div style={{ width: `${p * 100}%`, height: "100%", background: "var(--lime-deep)" }} />
            </div>
          ))}
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "4px 16px 20px" }}>
          <div style={{ fontSize: 11, color: "var(--muted)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>Sección 2 de 4</div>
          <h3 className="display" style={{ fontSize: 18, margin: "0 0 12px", fontWeight: 500 }}>Verificación estructural</h3>
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: 12, marginBottom: 10 }}>
            <div style={{ fontSize: 11.5, color: "var(--muted)", marginBottom: 6 }}>Estado de columnas</div>
            <div style={{ display: "flex", gap: 4 }}>
              {[1,2,3,4,5].map(n => (
                <div key={n} style={{ flex: 1, height: 34, borderRadius: 7, background: n <= 4 ? "var(--lime)" : "var(--bg-2)", display: "grid", placeItems: "center", fontWeight: 600, fontSize: 12, color: n <= 4 ? "var(--lime-deep)" : "var(--muted)", border: n <= 4 ? "1px solid var(--lime-2)" : "1px solid var(--border)" }}>{n}</div>
              ))}
            </div>
          </div>
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: 12, marginBottom: 10 }}>
            <div style={{ fontSize: 11.5, color: "var(--muted)", marginBottom: 6 }}>¿Fisuras visibles?</div>
            <div style={{ display: "flex", gap: 6 }}>
              <div style={{ flex: 1, padding: "10px 0", borderRadius: 7, background: "var(--ink)", color: "var(--bg)", textAlign: "center", fontSize: 12.5, fontWeight: 500 }}>Sí</div>
              <div style={{ flex: 1, padding: "10px 0", borderRadius: 7, background: "var(--surface)", border: "1px solid var(--border)", textAlign: "center", fontSize: 12.5 }}>No</div>
              <div style={{ flex: 1, padding: "10px 0", borderRadius: 7, background: "var(--surface)", border: "1px solid var(--border)", textAlign: "center", fontSize: 12.5 }}>N/A</div>
            </div>
          </div>
          <div style={{ background: "linear-gradient(180deg, #FDE7E9 0%, var(--surface) 80%)", border: "1px solid #F5C2C7", borderRadius: 12, padding: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
              <Icons.Flag className="ic ic-sm" style={{ color: "var(--red)" }}/>
              <span style={{ fontSize: 11, fontWeight: 600, color: "#B22329", textTransform: "uppercase", letterSpacing: "0.06em" }}>Hallazgo crítico</span>
            </div>
            <div style={{ fontSize: 12.5, fontWeight: 500, marginBottom: 2 }}>Fisura horizontal C-12</div>
            <div style={{ fontSize: 11, color: "var(--muted)" }}>Reportado · ahora</div>
          </div>
        </div>
        <div style={{ padding: "10px 16px 18px", borderTop: "1px solid var(--border)", background: "var(--surface)", display: "flex", gap: 8 }}>
          <button style={{ flex: 1, padding: "12px 0", borderRadius: 10, background: "var(--bg-2)", fontSize: 13, fontWeight: 500 }}>Guardar</button>
          <button style={{ flex: 1.4, padding: "12px 0", borderRadius: 10, background: "var(--lime-deep)", color: "var(--bg)", fontSize: 13, fontWeight: 500 }}>Siguiente sección →</button>
        </div>
      </div>
    </div>
  );
}

function InspeccionView({ inspId, onBack }) {
  const insp = SEED.inspecciones.find(i => i.id === inspId) || SEED.inspecciones[0];
  const [activeSec, setActiveSec] = useState("estructural");
  const [showMobile, setShowMobile] = useState(true);

  return (
    <div>
      <button className="btn ghost" onClick={onBack} style={{ marginBottom: 16, fontSize: 12 }}>
        <Icons.ArrowRight className="ic ic-sm" style={{ transform: "rotate(180deg)" }}/> Volver a inspecciones
      </button>
      <div style={{ display: "grid", gridTemplateColumns: showMobile ? "1fr 360px" : "1fr", gap: 20 }}>
        <div>
          <div className="card" style={{ marginBottom: 16, padding: 0, overflow: "hidden" }}>
            <div style={{ padding: 20, display: "flex", gap: 20, alignItems: "flex-start" }}>
              <ProgressRing value={65} size={64} stroke={4} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                  <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>{insp.id}</span>
                  <Chip tone={estadoTone[insp.estado]} dot>{estadoLabel[insp.estado]}</Chip>
                  <Chip tone="outline">
                    <span className="pulse-dot" style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--lime)", marginRight: 4 }} />
                    Editando en vivo · 2 personas
                  </Chip>
                </div>
                <h2 className="display" style={{ margin: 0, fontSize: 22, fontWeight: 500, marginBottom: 4 }}>{insp.title}</h2>
                <div style={{ display: "flex", gap: 14, fontSize: 12, color: "var(--muted)", flexWrap: "wrap" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><Icons.Layers className="ic ic-sm" /> {insp.proyecto}</span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><Icons.Location className="ic ic-sm" /> {insp.ubic}</span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><Icons.Calendar className="ic ic-sm" /> {insp.fecha}</span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><Icons.Camera className="ic ic-sm" /> {insp.fotos} fotos</span>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn" onClick={() => setShowMobile(s => !s)}>
                  <Icons.Eye className="ic ic-sm" /> {showMobile ? "Ocultar móvil" : "Ver en móvil"}
                </button>
                <button className="btn"><Icons.Share className="ic ic-sm" /> Compartir</button>
                <button className="btn primary"><Icons.Check className="ic ic-sm" /> Cerrar inspección</button>
              </div>
            </div>
            <div style={{ display: "flex", gap: 0, padding: "0 12px", borderTop: "1px solid var(--border)", background: "var(--surface-2)" }}>
              {FORM_SECTIONS.map((s, idx) => {
                const isDone = idx < 1;
                const isActive = s.id === activeSec;
                return (
                  <button key={s.id} className="tab" onClick={() => setActiveSec(s.id)}
                    style={{ borderBottom: `2px solid ${isActive ? "var(--ink)" : "transparent"}`, color: isActive ? "var(--ink)" : (isDone ? "var(--ink-2)" : "var(--muted)"), fontWeight: isActive ? 500 : 400, paddingTop: 12, paddingBottom: 12 }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                      {isDone ? <Icons.CheckCircle className="ic ic-sm" style={{ color: "var(--lime-deep)" }} /> :
                        <span className="mono" style={{ fontSize: 10, color: "var(--muted)", padding: "1px 5px", background: "var(--bg)", borderRadius: 4, border: "1px solid var(--border)" }}>{idx+1}</span>}
                      {s.titulo}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          <FormSection section={FORM_SECTIONS.find(s => s.id === activeSec)} />
        </div>
        {showMobile && (
          <div style={{ position: "sticky", top: 80, alignSelf: "flex-start" }}>
            <div style={{ marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--muted)", fontWeight: 500 }}>Vista del inspector en campo</span>
              <span style={{ flex: 1, height: 1, background: "var(--border)" }}/>
              <Chip tone="lime" dot>sincronizando</Chip>
            </div>
            <MobilePreview activeSec={activeSec} />
          </div>
        )}
      </div>
    </div>
  );
}

window.InspeccionView = InspeccionView;
window.textInputStyle = textInputStyle;
window.RatingField = RatingField;
window.YesNoField = YesNoField;
window.SignatureField = SignatureField;
