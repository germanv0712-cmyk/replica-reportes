const SEED = {
  org: "Constructora Andina",
  user: { name: "Lucía Vega", role: "Supervisora QA" },

  stats: {
    inspecciones: { value: 248, delta: "+18%", spark: [12,14,11,18,22,19,24,28] },
    hallazgos: { value: 36, delta: "-12%", spark: [22,28,24,20,18,16,14,16] },
    cumplimiento: { value: "92%", delta: "+4%", spark: [82,84,86,88,87,90,91,92] },
    equipo: { value: 24, delta: "+2", spark: [18,18,20,21,22,22,23,24] },
  },

  inspecciones: [
    { id: "INS-1248", title: "Inspección estructural · Torre B Piso 12", proyecto: "Edificio Quindío", asignado: "Marco Ruiz", fecha: "Hoy · 14:30", estado: "en_curso", progreso: 65, hallazgos: 3, fotos: 12, ubic: "Bogotá · Zona Norte" },
    { id: "INS-1247", title: "Checklist seguridad obra · Nivel 4", proyecto: "Centro Logístico Pacífico", asignado: "Inés Patiño", fecha: "Hoy · 09:15", estado: "completada", progreso: 100, hallazgos: 1, fotos: 8, ubic: "Cali · Yumbo" },
    { id: "INS-1246", title: "Auditoría eléctrica · Subestación SE-3", proyecto: "Planta Solar Casanare", asignado: "Diego López", fecha: "Ayer · 16:40", estado: "revision", progreso: 100, hallazgos: 5, fotos: 22, ubic: "Yopal" },
    { id: "INS-1245", title: "Inspección de calidad · Mezcla M-220", proyecto: "Vía Bogotá–Villavicencio", asignado: "Andrea Torres", fecha: "Ayer · 10:20", estado: "completada", progreso: 100, hallazgos: 0, fotos: 6, ubic: "KM 18+400" },
    { id: "INS-1244", title: "Recorrido HSE matutino", proyecto: "Edificio Quindío", asignado: "Marco Ruiz", fecha: "Lun 11 · 07:50", estado: "completada", progreso: 100, hallazgos: 2, fotos: 9, ubic: "Bogotá · Zona Norte" },
    { id: "INS-1243", title: "Verificación de soldaduras · Spool 14", proyecto: "Refinería Cartagena", asignado: "Felipe Mejía", fecha: "Lun 11 · 11:30", estado: "atrasada", progreso: 40, hallazgos: 4, fotos: 14, ubic: "Mamonal" },
  ],

  formularios: [
    { id: "FRM-014", nombre: "Inspección estructural diaria", categoria: "Construcción", campos: 28, usos: 1240, ultima: "Hace 2h", autor: "Lucía Vega" },
    { id: "FRM-013", nombre: "Checklist HSE pre-turno", categoria: "Seguridad", campos: 16, usos: 4820, ultima: "Hace 12 min", autor: "Equipo HSE" },
    { id: "FRM-012", nombre: "Auditoría eléctrica baja tensión", categoria: "Energía", campos: 42, usos: 312, ultima: "Ayer", autor: "Diego López" },
    { id: "FRM-011", nombre: "Reporte de no conformidad", categoria: "Calidad", campos: 12, usos: 980, ultima: "Hace 5h", autor: "Andrea Torres" },
    { id: "FRM-010", nombre: "Control de mezcla de concreto", categoria: "Calidad", campos: 22, usos: 645, ultima: "Hace 3h", autor: "Andrea Torres" },
    { id: "FRM-009", nombre: "Acta de entrega y recibo", categoria: "Administrativo", campos: 18, usos: 220, ultima: "Hace 1 día", autor: "Lucía Vega" },
  ],

  hallazgos: [
    { id: "H-3421", titulo: "Andamio sin línea de vida en nivel 4", severidad: "alta", asignado: "Inés Patiño", proyecto: "Centro Logístico Pacífico", inspeccion: "INS-1247", fotos: 3, abierto: "Hoy", estado: "abierto" },
    { id: "H-3420", titulo: "Fisura horizontal en columna C-12", severidad: "critica", asignado: "Marco Ruiz", proyecto: "Edificio Quindío", inspeccion: "INS-1248", fotos: 5, abierto: "Hoy", estado: "abierto" },
    { id: "H-3419", titulo: "Tableros eléctricos sin tapa terminal", severidad: "media", asignado: "Diego López", proyecto: "Planta Solar Casanare", inspeccion: "INS-1246", fotos: 2, abierto: "Ayer", estado: "en_revision" },
    { id: "H-3418", titulo: "Almacenamiento de químicos sin rotulado", severidad: "alta", asignado: "Inés Patiño", proyecto: "Refinería Cartagena", inspeccion: "INS-1243", fotos: 4, abierto: "Ayer", estado: "en_revision" },
    { id: "H-3417", titulo: "Falta señalética en zona de carga", severidad: "baja", asignado: "Felipe Mejía", proyecto: "Centro Logístico Pacífico", inspeccion: "INS-1244", fotos: 1, abierto: "2 días", estado: "remediado" },
    { id: "H-3416", titulo: "Soldadura W-7 fuera de especificación", severidad: "alta", asignado: "Felipe Mejía", proyecto: "Refinería Cartagena", inspeccion: "INS-1243", fotos: 6, abierto: "3 días", estado: "remediado" },
    { id: "H-3415", titulo: "Extintor vencido en oficina obra", severidad: "media", asignado: "Marco Ruiz", proyecto: "Edificio Quindío", inspeccion: "INS-1244", fotos: 1, abierto: "3 días", estado: "verificado" },
    { id: "H-3414", titulo: "EPP incompleto cuadrilla turno B", severidad: "media", asignado: "Inés Patiño", proyecto: "Centro Logístico Pacífico", inspeccion: "INS-1244", fotos: 2, abierto: "4 días", estado: "verificado" },
    { id: "H-3413", titulo: "Iluminación insuficiente bodega 3", severidad: "baja", asignado: "Andrea Torres", proyecto: "Vía Bogotá–Villavicencio", inspeccion: "INS-1245", fotos: 1, abierto: "5 días", estado: "verificado" },
  ],

  trazabilidad: [
    { t: "14:42", fecha: "Hoy", actor: "Marco Ruiz", accion: "agregó foto a hallazgo", target: "H-3420", dot: "lime", detalle: "Fisura horizontal C-12 — 5 fotos cargadas desde campo (offline sync)" },
    { t: "14:31", fecha: "Hoy", actor: "Marco Ruiz", accion: "creó hallazgo", target: "H-3420", dot: "red", detalle: "Severidad: crítica · Reportado durante INS-1248" },
    { t: "14:30", fecha: "Hoy", actor: "Marco Ruiz", accion: "inició inspección", target: "INS-1248", dot: "ink", detalle: "Torre B Piso 12 · Geolocalización confirmada (4.7110, -74.0721)" },
    { t: "13:05", fecha: "Hoy", actor: "Sistema", accion: "asignó automáticamente", target: "INS-1248", dot: "ink", detalle: "Regla: rotación semanal cuadrilla Torre B" },
    { t: "09:45", fecha: "Hoy", actor: "Inés Patiño", accion: "completó inspección", target: "INS-1247", dot: "lime", detalle: "Tiempo: 30 min · 1 hallazgo abierto" },
    { t: "09:14", fecha: "Hoy", actor: "Inés Patiño", accion: "inició inspección", target: "INS-1247", dot: "ink", detalle: "Checklist HSE Nivel 4 — Centro Logístico Pacífico" },
    { t: "08:20", fecha: "Hoy", actor: "Lucía Vega", accion: "aprobó reporte", target: "RPT-088", dot: "lime", detalle: "Reporte semanal de cumplimiento exportado a PDF" },
    { t: "16:42", fecha: "Ayer", actor: "Diego López", accion: "marcó hallazgo en revisión", target: "H-3419", dot: "amber", detalle: "Tableros eléctricos sin tapa terminal — esperando contratista" },
    { t: "16:30", fecha: "Ayer", actor: "Diego López", accion: "completó inspección", target: "INS-1246", dot: "lime", detalle: "Auditoría eléctrica · 5 hallazgos detectados" },
  ],

  equipo: [
    { name: "Lucía Vega", rol: "Supervisora QA", proyecto: "Múltiples", estado: "activo", insp: 42, hall: 8 },
    { name: "Marco Ruiz", rol: "Inspector senior", proyecto: "Edificio Quindío", estado: "en_campo", insp: 38, hall: 12 },
    { name: "Inés Patiño", rol: "Inspector HSE", proyecto: "Centro Logístico Pacífico", estado: "en_campo", insp: 56, hall: 9 },
    { name: "Diego López", rol: "Inspector eléctrico", proyecto: "Planta Solar Casanare", estado: "activo", insp: 24, hall: 7 },
    { name: "Andrea Torres", rol: "Calidad de obra", proyecto: "Vía Bogotá–Villavicencio", estado: "activo", insp: 30, hall: 4 },
    { name: "Felipe Mejía", rol: "Inspector soldadura", proyecto: "Refinería Cartagena", estado: "offline", insp: 18, hall: 10 },
    { name: "Karol Pinzón", rol: "Coordinadora HSE", proyecto: "Múltiples", estado: "activo", insp: 12, hall: 6 },
    { name: "Sergio Caro", rol: "Inspector junior", proyecto: "Edificio Quindío", estado: "en_campo", insp: 14, hall: 3 },
  ],

  proyectos: [
    { nombre: "Edificio Quindío", lugar: "Bogotá", insp: 78, cumpl: 94 },
    { nombre: "Centro Logístico Pacífico", lugar: "Cali", insp: 124, cumpl: 88 },
    { nombre: "Planta Solar Casanare", lugar: "Yopal", insp: 42, cumpl: 91 },
    { nombre: "Refinería Cartagena", lugar: "Cartagena", insp: 96, cumpl: 84 },
    { nombre: "Vía Bogotá–Villavicencio", lugar: "Cundinamarca", insp: 58, cumpl: 96 },
  ],

  serieCumplimiento: Array.from({ length: 30 }, (_, i) => ({
    label: `${i + 1}`,
    v: 78 + Math.sin(i / 3) * 6 + i * 0.4 + (((i * 7 + 13) % 10) / 10) * 3,
  })),
};

window.SEED = SEED;

const severidadTone = { critica: "red", alta: "red", media: "amber", baja: "blue" };
const severidadLabel = { critica: "Crítica", alta: "Alta", media: "Media", baja: "Baja" };
const estadoLabel = {
  abierto: "Abierto", en_revision: "En revisión", remediado: "Remediado",
  verificado: "Verificado", en_curso: "En curso", completada: "Completada",
  revision: "En revisión", atrasada: "Atrasada", activo: "Activo",
  en_campo: "En campo", offline: "Offline",
};
const estadoTone = {
  abierto: "red", en_revision: "amber", remediado: "blue", verificado: "green",
  en_curso: "lime", completada: "green", revision: "amber", atrasada: "red",
  activo: "green", en_campo: "lime", offline: undefined,
};

window.severidadTone = severidadTone;
window.severidadLabel = severidadLabel;
window.estadoLabel = estadoLabel;
window.estadoTone = estadoTone;
