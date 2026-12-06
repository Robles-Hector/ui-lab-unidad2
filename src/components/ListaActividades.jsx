// COMPONENTE CONTENEDOR DE LISTA (Actividad A)
// Responsabilidad única: iterar el arreglo filtrado de actividades y reutilizar
// el mismo componente ActividadCard pasando metadatos adicionales por children.
import ActividadCard from './ActividadCard.jsx';

export default function ListaActividades({ actividades, onAlternarActividad }) {
  if (!actividades.length) {
    return (
      <p className="notice">
        No existen actividades que coincidan con el filtro seleccionado.
      </p>
    );
  }

  return (
    <div className="two-col">
      {actividades.map((actividad) => (
        <ActividadCard
          key={actividad.id}
          id={actividad.id}
          titulo={actividad.titulo}
          descripcion={actividad.descripcion}
          dificultad={actividad.dificultad}
          completada={actividad.completada}
          onToggle={() => onAlternarActividad(actividad)}
        >
          <p className="hint">
            <strong>Módulo:</strong> {actividad.modulo} ·{' '}
            <strong>Duración estimada:</strong> {actividad.duracion}
          </p>
        </ActividadCard>
      ))}
    </div>
  );
}
