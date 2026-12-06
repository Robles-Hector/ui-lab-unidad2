// COMPONENTE DE RESUMEN Y OBSERVER (Actividades A y B)
// Responsabilidad única: mostrar métricas derivadas del estado elevado
// (total, completadas, pendientes, resultados visibles para el filtro activo)
// y sincronizar en tiempo real la puntuación del observableStore externo.
import { useSyncExternalStore } from 'react';
import { puntuacionStore } from '../lib/observableStore.js';

const ETIQUETAS_FILTRO = {
  todas: 'Todas',
  pendientes: 'Pendientes',
  completadas: 'Completadas',
};

export default function ResumenActividades({
  total,
  completadas,
  visibles,
  filtroActivo = 'todas',
}) {
  // Suscripción al store externo (patrón Observer) sin recibir puntos por props.
  const snapshot = useSyncExternalStore(
    puntuacionStore.subscribe,
    puntuacionStore.getSnapshot
  );

  const pendientes = Math.max(total - completadas, 0);
  const porcentaje = total > 0 ? Math.round((completadas / total) * 100) : 0;

  return (
    <div className="summary-block" aria-live="polite">
      <div className="stats-grid">
        <div className="stat">
          Completadas <strong>{completadas} / {total}</strong>
        </div>
        <div className="stat">
          Pendientes <strong>{pendientes}</strong>
        </div>
        <div className="stat">
          Avance global <strong>{porcentaje}%</strong>
        </div>
        <div className="stat">
          Puntuación observer <strong>{snapshot.puntos}</strong>
        </div>
      </div>

      {typeof visibles === 'number' && (
        <p className="hint">
          Filtro activo: <strong>{ETIQUETAS_FILTRO[filtroActivo] ?? filtroActivo}</strong> ·
          Mostrando <strong>{visibles}</strong> de {total} actividades.
        </p>
      )}
    </div>
  );
}
