// COMPONENTE HIJO PARA LIFTING STATE (Actividad B)
// Responsabilidad única: capturar el criterio de filtrado y texto de búsqueda,
// delegando la actualización del estado al componente padre (RetosPage).
const OPCIONES_FILTRO = [
  { valor: 'todas', etiqueta: 'Todas' },
  { valor: 'pendientes', etiqueta: 'Pendientes' },
  { valor: 'completadas', etiqueta: 'Completadas' },
];

export default function FiltroActividades({
  filtro,
  onCambiarFiltro,
  busqueda,
  onCambiarBusqueda,
}) {
  return (
    <div className="filter-bar">
      <div className="button-row" role="group" aria-label="Filtrar actividades por estado">
        {OPCIONES_FILTRO.map(({ valor, etiqueta }) => (
          <button
            key={valor}
            type="button"
            className={filtro === valor ? '' : 'secondary'}
            aria-pressed={filtro === valor}
            onClick={() => onCambiarFiltro(valor)}
          >
            {etiqueta}
          </button>
        ))}
      </div>

      <div className="filter-search">
        <label htmlFor="buscar-actividad">Buscar actividad por título o tema</label>
        <input
          id="buscar-actividad"
          type="search"
          placeholder="Ej. ciclo de vida, Docker, Context..."
          value={busqueda}
          onChange={(e) => onCambiarBusqueda(e.target.value)}
        />
      </div>
    </div>
  );
}
