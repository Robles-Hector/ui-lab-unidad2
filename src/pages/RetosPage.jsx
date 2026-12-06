// VISTA 07 · SEGUIMIENTO DE ACTIVIDADES ACADÉMICAS (Actividades A y B)
// Orquesta estado local (filtro y búsqueda elevados a hijos), estado global
// (AppStateContext), notificaciones desacopladas (EventBus) y store observable.
import { useEffect, useMemo, useState } from 'react';
import PageFrame from '../components/PageFrame.jsx';
import DemoSection from '../components/DemoSection.jsx';
import FiltroActividades from '../components/FiltroActividades.jsx';
import ResumenActividades from '../components/ResumenActividades.jsx';
import ListaActividades from '../components/ListaActividades.jsx';
import { ACTIVIDADES_INICIALES } from '../lib/actividadesData.js';
import { escucharNotificaciones } from '../lib/eventBus.js';
import { useAppState } from '../context/AppStateContext.jsx';

export default function RetosPage() {
  // ESTADO LOCAL + LIFTING STATE: compartido con FiltroActividades,
  // ResumenActividades y ListaActividades.
  const [filtro, setFiltro] = useState('todas');
  const [busqueda, setBusqueda] = useState('');
  const [ultimaNotificacion, setUltimaNotificacion] = useState(
    'Aún no se ha completado ninguna actividad en esta sesión.'
  );

  // ESTADO GLOBAL: conjunto de ids completados compartido con el menú lateral y /estadisticas.
  const { retosCompletados, alternarRetoCompletado } = useAppState();

  // LISTENER DEL EVENTBUS: se registra una sola vez al montar y se limpia al desmontar.
  useEffect(
    () =>
      escucharNotificaciones((texto) => {
        setUltimaNotificacion(texto);
      }),
    []
  );

  // Combinar los datos base con el estado global de completitud.
  const actividadesConEstado = useMemo(
    () =>
      ACTIVIDADES_INICIALES.map((actividad) => ({
        ...actividad,
        completada: retosCompletados.includes(actividad.id),
      })),
    [retosCompletados]
  );

  // Aplicar filtro de estado y búsqueda de texto.
  const actividadesFiltradas = useMemo(() => {
    const consulta = busqueda.trim().toLowerCase();
    return actividadesConEstado.filter((actividad) => {
      if (filtro === 'pendientes' && actividad.completada) return false;
      if (filtro === 'completadas' && !actividad.completada) return false;
      if (!consulta) return true;
      return (
        actividad.titulo.toLowerCase().includes(consulta) ||
        actividad.descripcion.toLowerCase().includes(consulta) ||
        actividad.modulo.toLowerCase().includes(consulta)
      );
    });
  }, [actividadesConEstado, filtro, busqueda]);

  const handleAlternarActividad = (actividad) => {
    alternarRetoCompletado(actividad);
  };

  return (
    <PageFrame
      etiqueta="Caso de ampliación · SPA reutilizable"
      titulo="Seguimiento de actividades académicas"
      resumen="Gestiona el progreso de las actividades del laboratorio aplicando composición, lifting state, Context API, EventBus y Observer."
      explicacion="El filtro y la búsqueda residen como estado local en RetosPage (lifting state), mientras que las actividades completadas se almacenan en AppStateContext para mantenerse sincronizadas con el menú lateral y /estadisticas. Al completar una actividad por primera vez, se emite un evento por EventBus y se suma 1 punto único en puntuacionStore."
    >
      <DemoSection
        numero="A1"
        titulo="Resumen sincronizado y notificaciones"
        objetivo="Observa cómo el resumen reacciona al filtro elevado, al contexto global y al store observable."
        archivos="src/components/ResumenActividades.jsx + src/lib/eventBus.js + src/lib/observableStore.js"
      >
        <ResumenActividades
          total={actividadesConEstado.length}
          completadas={retosCompletados.length}
          visibles={actividadesFiltradas.length}
          filtroActivo={filtro}
        />

        <div className="notice" role="status" aria-live="polite" style={{ marginTop: '1rem' }}>
          <strong>Última notificación (EventBus):</strong> {ultimaNotificacion}
        </div>
      </DemoSection>

      <DemoSection
        numero="A2"
        titulo="Filtrado y listado de actividades"
        objetivo="Filtra por estado o busca por palabra clave y marca actividades completadas."
        archivos="src/pages/RetosPage.jsx + src/components/FiltroActividades.jsx + src/components/ListaActividades.jsx + src/components/ActividadCard.jsx"
      >
        <FiltroActividades
          filtro={filtro}
          onCambiarFiltro={setFiltro}
          busqueda={busqueda}
          onCambiarBusqueda={setBusqueda}
        />

        <ListaActividades
          actividades={actividadesFiltradas}
          onAlternarActividad={handleAlternarActividad}
        />
      </DemoSection>
    </PageFrame>
  );
}
