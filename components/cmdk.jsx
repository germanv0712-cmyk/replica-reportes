function CommandPalette({ onClose, onGo }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const items = useMemo(() => {
    const navItems = NAV.map(n => ({ kind: "nav", label: `Ir a ${n.label}`, target: n.id, icon: n.icon, hint: "Navegación" }));
    const inspItems = SEED.inspecciones.map(i => ({ kind: "insp", label: i.title, sub: `${i.id} · ${i.proyecto}`, target: `ins:${i.id}`, icon: "Clipboard", hint: "Inspección" }));
    const hallItems = SEED.hallazgos.slice(0, 5).map(h => ({ kind: "hall", label: h.titulo, sub: `${h.id} · ${h.proyecto}`, target: "hallazgos", icon: "Flag", hint: "Hallazgo" }));
    const actions = [
      { kind: "action", label: "Crear nueva inspección", target: "inspecciones", icon: "Plus", hint: "Acción rápida", shortcut: "N" },
      { kind: "action", label: "Reportar hallazgo", target: "hallazgos", icon: "Flag", hint: "Acción rápida", shortcut: "H" },
      { kind: "action", label: "Generar reporte semanal", target: "reportes", icon: "Download", hint: "Acción rápida" },
    ];
    const all = [...actions, ...navItems, ...inspItems, ...hallItems];
    if (!q) return all;
    const qq = q.toLowerCase();
    return all.filter(i => i.label.toLowerCase().includes(qq) || (i.sub || "").toLowerCase().includes(qq));
  }, [q]);

  useEffect(() => { setSel(0); }, [q]);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); setSel(s => Math.min(s + 1, items.length - 1)); }
      if (e.key === "ArrowUp") { e.preventDefault(); setSel(s => Math.max(s - 1, 0)); }
      if (e.key === "Enter" && items[sel]) { e.preventDefault(); onGo(items[sel].target); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [items, sel, onGo]);

  const grouped = useMemo(() => {
    const map = {};
    items.forEach((it, i) => { (map[it.hint] = map[it.hint] || []).push({ ...it, idx: i }); });
    return map;
  }, [items]);

  return (
    <div className="cmdk-backdrop" onClick={onClose}>
      <div className="cmdk" onClick={e => e.stopPropagation()}>
        <input ref={inputRef} className="cmdk-input" placeholder="Buscar inspecciones, hallazgos, formularios, comandos…" value={q} onChange={e => setQ(e.target.value)} />
        <div className="cmdk-list">
          {Object.entries(grouped).map(([section, list]) => (
            <div key={section}>
              <div className="cmdk-section">{section}</div>
              {list.map((it) => {
                const Icon = Icons[it.icon];
                return (
                  <div key={it.idx} className={`cmdk-item${sel === it.idx ? " sel" : ""}`}
                    onMouseEnter={() => setSel(it.idx)} onClick={() => onGo(it.target)}>
                    <Icon className="ic" />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{it.label}</div>
                      {it.sub && <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 1 }}>{it.sub}</div>}
                    </div>
                    {it.shortcut && <span className="cmdk-shortcut kbd">{it.shortcut}</span>}
                    {!it.shortcut && sel === it.idx && <Icons.ArrowRight className="ic ic-sm cmdk-shortcut" style={{ color: "var(--muted)" }} />}
                  </div>
                );
              })}
            </div>
          ))}
          {items.length === 0 && <div style={{ padding: 20, textAlign: "center", color: "var(--muted)", fontSize: 13 }}>Sin resultados. Prueba con otro término.</div>}
        </div>
        <div style={{ padding: "10px 16px", borderTop: "1px solid var(--border)", display: "flex", gap: 14, fontSize: 11, color: "var(--muted)" }}>
          <span><kbd>↑</kbd> <kbd>↓</kbd> navegar</span>
          <span><kbd>↵</kbd> seleccionar</span>
          <span><kbd>esc</kbd> cerrar</span>
        </div>
      </div>
    </div>
  );
}

window.CommandPalette = CommandPalette;
