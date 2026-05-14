function fieldTypeIcon(t) {
  if (t === "text") return <span style={{ fontSize: 12, fontWeight: 600 }}>Aa</span>;
  if (t === "textarea") return <span style={{ fontSize: 14 }}>¶</span>;
  if (t === "number") return <span style={{ fontSize: 12, fontWeight: 600 }}>#</span>;
  if (t === "select") return <Icons.ChevronDown className="ic ic-sm" />;
  if (t === "yesno") return <Icons.Check className="ic ic-sm" />;
  if (t === "rating") return <span style={{ fontSize: 13 }}>★</span>;
  if (t === "datetime") return <Icons.Calendar className="ic ic-sm" />;
  if (t === "photos") return <Icons.Camera className="ic ic-sm" />;
  if (t === "signature") return <Icons.Pencil className="ic ic-sm" />;
  if (t === "user") return <span style={{ fontSize: 12 }}>@</span>;
  if (t === "location") return <Icons.Location className="ic ic-sm" />;
  return null;
}
function fieldTypeLabel(t) {
  const m = { text: "Texto corto", textarea: "Texto largo", number: "Número", select: "Selección", yesno: "Sí/No/N/A", rating: "Calificación 1-5", datetime: "Fecha + hora", photos: "Fotos", signature: "Firma", user: "Persona", location: "Ubicación GPS" };
  return m[t] || t;
}

function FormPreviewCard({ fields }) {
  const inp = { width: "100%", padding: "10px 12px", borderRadius: 8, background: "var(--surface)", border: "1px solid var(--border)", fontSize: 13.5, outline: "none", fontFamily: "var(--font-sans)" };
  return (
    <div style={{ maxWidth: 580, margin: "0 auto" }}>
      <div className="card">
        <div className="card-body" style={{ padding: "24px 28px" }}>
          <div style={{ fontSize: 11, color: "var(--muted)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>FRM-013 · Vista previa</div>
          <h2 className="display" style={{ margin: "0 0 16px", fontSize: 24, fontWeight: 500 }}>Inspección estructural diaria</h2>
          {fields.map(f => (
            <div key={f.id} style={{ marginBottom: 18 }}>
              <div style={{ fontSize: 12.5, color: "var(--muted)", marginBottom: 6, fontWeight: 500 }}>
                {f.label} {f.required && <span style={{ color: "var(--red)" }}>*</span>}
              </div>
              {f.type === "text" && <input style={inp} placeholder="Escribe aquí…" />}
              {f.type === "textarea" && <textarea rows={3} style={{ ...inp, fontFamily: "var(--font-sans)" }} placeholder="Observaciones…" />}
              {f.type === "select" && <select style={inp} defaultValue=""><option value="" disabled>Selecciona…</option>{f.options?.map(o => <option key={o}>{o}</option>)}</select>}
              {f.type === "datetime" && <div style={{ ...inp, color: "var(--muted)" }}>Selecciona fecha y hora…</div>}
              {f.type === "rating" && <RatingField value={0} />}
              {f.type === "yesno" && <YesNoField value="" />}
              {f.type === "photos" && (
                <button style={{ width: "100%", padding: 20, borderRadius: 8, background: "var(--surface-2)", border: "1.5px dashed var(--border-2)", color: "var(--muted)", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                  <Icons.Camera className="ic ic-sm" /> Agregar fotos
                </button>
              )}
              {f.type === "signature" && <SignatureField />}
            </div>
          ))}
          <button className="btn primary" style={{ width: "100%", justifyContent: "center", padding: "12px" }}>Enviar inspección</button>
        </div>
      </div>
    </div>
  );
}

function FormBuilder({ form }) {
  const [mode, setMode] = useState("build");
  const [fields, setFields] = useState([
    { id: "f1", type: "text", label: "Nombre del proyecto", required: true },
    { id: "f2", type: "select", label: "Tipo de inspección", options: ["Estructural", "HSE", "Eléctrica", "Calidad"] },
    { id: "f3", type: "datetime", label: "Fecha y hora" },
    { id: "f4", type: "rating", label: "Estado general" },
    { id: "f5", type: "yesno", label: "¿Se observan fisuras?" },
    { id: "f6", type: "photos", label: "Evidencia fotográfica", required: true },
    { id: "f7", type: "textarea", label: "Observaciones" },
    { id: "f8", type: "signature", label: "Firma supervisor" },
  ]);
  const [draggedIdx, setDraggedIdx] = useState(null);
  const [overIdx, setOverIdx] = useState(null);

  const moveField = (from, to) => {
    if (from === to) return;
    setFields(arr => { const next = [...arr]; const [item] = next.splice(from, 1); next.splice(to, 0, item); return next; });
  };

  return (
    <div className="card" style={{ overflow: "hidden" }}>
      <div className="card-head" key={form.id}>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <h3>{form.nombre}</h3>
          <div style={{ fontSize: 11.5, color: "var(--muted)" }}>{form.categoria} · {form.campos} campos · usado {form.usos.toLocaleString()} veces</div>
        </div>
        <div style={{ display: "flex", gap: 2, padding: 2, background: "var(--bg-2)", borderRadius: 8 }}>
          {["build", "preview"].map(m => (
            <button key={m} className="btn sm ghost" onClick={() => setMode(m)}
              style={{ background: mode === m ? "var(--surface)" : "transparent", boxShadow: mode === m ? "var(--sh-sm)" : "none" }}>
              {m === "build" ? "Construir" : "Vista previa"}
            </button>
          ))}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: mode === "build" ? "1fr 220px" : "1fr", padding: mode === "build" ? 0 : 16 }}>
        {mode === "build" && (
          <div style={{ padding: 18, background: "var(--surface-2)", minHeight: 600 }}>
            {fields.map((f, idx) => (
              <div key={f.id} draggable
                onDragStart={() => setDraggedIdx(idx)}
                onDragOver={(e) => { e.preventDefault(); setOverIdx(idx); }}
                onDragEnd={() => { if (draggedIdx !== null && overIdx !== null) moveField(draggedIdx, overIdx); setDraggedIdx(null); setOverIdx(null); }}
                style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "var(--surface)", border: `1px solid ${overIdx === idx && draggedIdx !== idx ? "var(--lime-2)" : "var(--border)"}`, boxShadow: overIdx === idx && draggedIdx !== idx ? "0 0 0 3px rgba(212,244,88,0.25)" : "none", borderRadius: 10, marginBottom: 8, cursor: "grab", opacity: draggedIdx === idx ? 0.4 : 1, transition: "all 120ms" }}>
                <Icons.GripDots className="ic" style={{ color: "var(--muted-2)" }} />
                <div style={{ width: 28, height: 28, borderRadius: 7, background: "var(--bg-2)", display: "grid", placeItems: "center", color: "var(--muted)" }}>{fieldTypeIcon(f.type)}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{f.label}</div>
                  <div style={{ fontSize: 11, color: "var(--muted)", fontFamily: "var(--font-mono)" }}>{fieldTypeLabel(f.type)}{f.required && " · obligatorio"}</div>
                </div>
                <button className="btn sm ghost"><Icons.Pencil className="ic ic-sm" /></button>
                <button className="btn sm ghost"><Icons.More className="ic ic-sm" /></button>
              </div>
            ))}
            <button style={{ width: "100%", padding: "12px", border: "1.5px dashed var(--border-2)", borderRadius: 10, background: "transparent", fontSize: 12.5, color: "var(--muted)", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 4 }}>
              <Icons.Plus className="ic ic-sm" /> Agregar campo
            </button>
          </div>
        )}
        {mode === "build" && (
          <div style={{ padding: 16, borderLeft: "1px solid var(--border)", background: "var(--surface)" }}>
            <div style={{ fontSize: 10.5, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--muted)", marginBottom: 10, fontWeight: 500 }}>Tipos de campo</div>
            {[{ t: "text", label: "Texto corto" }, { t: "textarea", label: "Texto largo" }, { t: "number", label: "Número" }, { t: "select", label: "Selección" }, { t: "yesno", label: "Sí / No / N/A" }, { t: "rating", label: "Calificación" }, { t: "datetime", label: "Fecha + hora" }, { t: "photos", label: "Fotos" }, { t: "signature", label: "Firma" }, { t: "user", label: "Persona" }, { t: "location", label: "Ubicación GPS" }].map(t => (
              <div key={t.t} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 8px", borderRadius: 6, fontSize: 12.5, cursor: "grab", transition: "background 100ms" }}
                onMouseEnter={e => e.currentTarget.style.background = "var(--bg-2)"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                <div style={{ width: 22, height: 22, borderRadius: 5, background: "var(--bg-2)", display: "grid", placeItems: "center", color: "var(--muted)" }}>{fieldTypeIcon(t.t)}</div>
                <span>{t.label}</span>
                <Icons.Plus className="ic ic-sm" style={{ marginLeft: "auto", color: "var(--muted)" }}/>
              </div>
            ))}
            <div style={{ marginTop: 22, padding: "12px", background: "var(--lime-soft)", border: "1px solid var(--lime-2)", borderRadius: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                <Icons.Sparkle className="ic ic-sm" />
                <span style={{ fontSize: 12, fontWeight: 600 }}>Generar con IA</span>
              </div>
              <div style={{ fontSize: 11.5, color: "var(--ink-2)", lineHeight: 1.4 }}>Describe el formulario que necesitas y armamos la estructura por ti.</div>
            </div>
          </div>
        )}
        {mode === "preview" && <FormPreviewCard fields={fields} />}
      </div>
    </div>
  );
}

function FormulariosView() {
  const [selected, setSelected] = useState(SEED.formularios[0].id);
  const form = SEED.formularios.find(f => f.id === selected);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "380px 1fr", gap: 18 }}>
      <div className="card" style={{ overflow: "hidden", maxHeight: 720 }}>
        <div className="card-head"><h3>Plantillas</h3><button className="btn sm ghost"><Icons.Filter className="ic ic-sm" /></button></div>
        <div style={{ overflowY: "auto", maxHeight: 660 }}>
          {SEED.formularios.map(f => {
            const sel = f.id === selected;
            return (
              <div key={f.id} onClick={() => setSelected(f.id)}
                style={{ padding: "14px 16px", borderBottom: "1px solid var(--border)", cursor: "pointer", background: sel ? "var(--surface-2)" : "transparent", borderLeft: sel ? "3px solid var(--lime)" : "3px solid transparent", transition: "background 100ms" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                  <Chip tone="outline">{f.categoria}</Chip>
                  <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>{f.id}</span>
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 500, marginBottom: 4 }}>{f.nombre}</div>
                <div style={{ display: "flex", gap: 14, fontSize: 11.5, color: "var(--muted)" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><Icons.Form className="ic" style={{ width: 11, height: 11 }} /> {f.campos} campos</span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><Icons.Clipboard className="ic" style={{ width: 11, height: 11 }} /> {f.usos.toLocaleString()} usos</span>
                  <span>· {f.ultima}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <FormBuilder form={form} />
    </div>
  );
}

window.FormulariosView = FormulariosView;
