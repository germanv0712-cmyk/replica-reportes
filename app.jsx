const NAV = [
  { id: "dashboard", label: "Dashboard", icon: "Home" },
  { id: "inspecciones", label: "Inspecciones", icon: "Clipboard", count: 14 },
  { id: "formularios", label: "Formularios", icon: "Form" },
  { id: "hallazgos", label: "Hallazgos", icon: "Flag", count: 9 },
  { id: "reportes", label: "Reportes", icon: "Chart" },
  { id: "trazabilidad", label: "Trazabilidad", icon: "Route" },
  { id: "equipo", label: "Equipo", icon: "Team" },
];

const PAGE_TITLES = {
  dashboard: { title: "Buenos días, Lucía", subtitle: "Resumen operativo · Constructora Andina" },
  inspecciones: { title: "Inspecciones", subtitle: "Captura, revisa y exporta inspecciones de campo" },
  formularios: { title: "Formularios", subtitle: "Plantillas de captura digital — arrastra para reordenar" },
  hallazgos: { title: "Hallazgos", subtitle: "Gestión visual con arrastre entre estados" },
  reportes: { title: "Reportes", subtitle: "Vistas analíticas y exportación a PDF/Excel" },
  trazabilidad: { title: "Trazabilidad", subtitle: "Cada acción registrada — desliza para navegar el tiempo" },
  equipo: { title: "Equipo", subtitle: "Miembros, roles y actividad reciente" },
};

function Sidebar({ active, onChange }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark" />
        <div>
          <div className="brand-name">Campo</div>
          <div className="brand-org">Constructora Andina</div>
        </div>
      </div>

      <div className="nav-section">Operaciones</div>
      {NAV.slice(0, 4).map(item => {
        const Icon = Icons[item.icon];
        return (
          <div key={item.id} className={`nav-item${active === item.id ? " active" : ""}`} onClick={() => onChange(item.id)}>
            <Icon className="ic nav-icon" />
            <span>{item.label}</span>
            {item.count != null && <span className="nav-count">{item.count}</span>}
          </div>
        );
      })}

      <div className="nav-section">Analíticas</div>
      {NAV.slice(4, 6).map(item => {
        const Icon = Icons[item.icon];
        return (
          <div key={item.id} className={`nav-item${active === item.id ? " active" : ""}`} onClick={() => onChange(item.id)}>
            <Icon className="ic nav-icon" /><span>{item.label}</span>
          </div>
        );
      })}

      <div className="nav-section">Organización</div>
      {NAV.slice(6).map(item => {
        const Icon = Icons[item.icon];
        return (
          <div key={item.id} className={`nav-item${active === item.id ? " active" : ""}`} onClick={() => onChange(item.id)}>
            <Icon className="ic nav-icon" /><span>{item.label}</span>
          </div>
        );
      })}

      <div className="sidebar-footer">
        <div className="user-chip">
          <Avatar name="Lucía Vega" />
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontSize: 12.5, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>Lucía Vega</div>
            <div style={{ fontSize: 11, color: "var(--muted)" }}>Supervisora QA</div>
          </div>
          <Icons.ChevronDown className="ic ic-sm" style={{ color: "var(--muted)" }} />
        </div>
      </div>
    </aside>
  );
}

function Topbar({ view, onCmdK }) {
  const meta = PAGE_TITLES[view];
  return (
    <div className="topbar">
      <div className="crumbs">
        <span>Constructora Andina</span>
        <Icons.ChevronRight className="ic ic-sm" />
        <span style={{ color: "var(--ink)", fontWeight: 500 }}>{meta?.title || ""}</span>
      </div>
      <button className="search-trigger" onClick={onCmdK}>
        <Icons.Search className="ic ic-sm" />
        <span>Buscar inspecciones, hallazgos…</span>
        <span className="kbd">⌘K</span>
      </button>
      <button className="btn ghost" title="Notificaciones" style={{ position: "relative" }}>
        <Icons.Bell className="ic" />
        <span style={{ position: "absolute", top: 4, right: 4, width: 6, height: 6, borderRadius: "50%", background: "var(--red)" }}/>
      </button>
      <button className="btn primary">
        <Icons.Plus className="ic ic-sm" /> Nueva inspección
      </button>
    </div>
  );
}

function App() {
  const [view, setView] = useState("dashboard");
  const [cmdkOpen, setCmdkOpen] = useState(false);
  const [selectedInsp, setSelectedInsp] = useState(null);

  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); setCmdkOpen(o => !o); }
      else if (e.key === "Escape") { setCmdkOpen(false); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const goTo = (target) => {
    setCmdkOpen(false);
    if (target.startsWith("ins:")) { setSelectedInsp(target.slice(4)); setView("inspecciones"); }
    else { setView(target); }
  };

  const meta = PAGE_TITLES[view];

  return (
    <div className="app">
      <Sidebar active={view} onChange={(v) => { setView(v); setSelectedInsp(null); }} />
      <main className="main">
        <Topbar view={view} onCmdK={() => setCmdkOpen(true)} />
        <div className="page fade-in" key={view}>
          <div className="page-header">
            <div>
              <h1 className="page-title"><span style={{ color: "rgb(233, 14, 14)" }}>{meta.title}</span></h1>
              <p className="page-subtitle">{meta.subtitle}</p>
            </div>
            <div className="page-actions">
              {view !== "dashboard" && <button className="btn"><Icons.Filter className="ic ic-sm" /> Filtrar</button>}
              {view === "formularios" && <button className="btn primary"><Icons.Plus className="ic ic-sm" /> Nuevo formulario</button>}
              {view === "hallazgos" && <button className="btn primary"><Icons.Plus className="ic ic-sm" /> Reportar hallazgo</button>}
              {view === "reportes" && <button className="btn primary"><Icons.Download className="ic ic-sm" /> Exportar</button>}
            </div>
          </div>

          {view === "dashboard" && <DashboardView onNavigate={goTo} />}
          {view === "inspecciones" && (selectedInsp
            ? <InspeccionView inspId={selectedInsp} onBack={() => setSelectedInsp(null)} />
            : <InspeccionesView onOpen={(id) => setSelectedInsp(id)} />
          )}
          {view === "formularios" && <FormulariosView />}
          {view === "hallazgos" && <HallazgosView />}
          {view === "reportes" && <ReportesView />}
          {view === "trazabilidad" && <TrazabilidadView />}
          {view === "equipo" && <EquipoView />}
        </div>
      </main>
      {cmdkOpen && <CommandPalette onClose={() => setCmdkOpen(false)} onGo={goTo} />}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
