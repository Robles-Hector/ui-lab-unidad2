// COMPONENTE REUTILIZABLE (Actividad A · Props + Children + Accesibilidad)
// Responsabilidad única: presentar los datos de una actividad académica,
// proyectar información complementaria mediante children y exponer un botón
// accesible (aria-pressed) para alternar su estado.
export default function ActividadCard({
  id,
  titulo,
  descripcion,
  dificultad = 'Inicial',
  completada = false,
  onToggle,
  children,
}) {
  return (
    <article
      className={completada ? 'activity-card completed' : 'activity-card'}
      aria-labelledby={`actividad-titulo-${id}`}
    >
      <div className="activity-header">
        <span className="tag">{dificultad}</span>
        <span className={completada ? 'status-badge done' : 'status-badge pending'}>
          {completada ? 'Completada' : 'Pendiente'}
        </span>
      </div>

      <h3 id={`actividad-titulo-${id}`}>{titulo}</h3>
      <p className="activity-desc">{descripcion}</p>

      {children && <div className="course-body">{children}</div>}

      <div className="activity-actions">
        <button
          type="button"
          className={completada ? 'secondary' : ''}
          aria-pressed={completada}
          onClick={onToggle}
        >
          {completada
            ? `Marcar pendiente: ${titulo}`
            : `Marcar completada: ${titulo}`}
        </button>
      </div>
    </article>
  );
}
