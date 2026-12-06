// VISTA 08 · ESTADÍSTICAS (Reto de profundización)
// Compone componentes existentes (PageFrame, DemoSection, ResumenActividades y TarjetaCurso)
// y presenta un gráfico sencillo hecho exclusivamente con CSS.
import { NavLink } from 'react-router-dom';
import PageFrame from '../components/PageFrame.jsx';
import DemoSection from '../components/DemoSection.jsx';
import ResumenActividades from '../components/ResumenActividades.jsx';
import TarjetaCurso from '../components/TarjetaCurso.jsx';
import { ACTIVIDADES_INICIALES } from '../lib/actividadesData.js';
import { useAppState } from '../context/AppStateContext.jsx';

const NIVELES = ['Inicial', 'Intermedio', 'Avanzado'];

export default function EstadisticasPage() {
  const { retosCompletados } = useAppState();
  const total = ACTIVIDADES_INICIALES.length;
  const completadas = retosCompletados.length;
  const pendientes = Math.max(total - completadas, 0);
  const porcentaje = total > 0 ? Math.round((completadas / total) * 100) : 0;

  const porNivel = NIVELES.map((nivel) => {
    const delNivel = ACTIVIDADES_INICIALES.filter((a) => a.dificultad === nivel);
    const hechas = delNivel.filter((a) => retosCompletados.includes(a.id)).length;
    const pct = delNivel.length > 0 ? Math.round((hechas / delNivel.length) * 100) : 0;
    return { nivel, total: delNivel.length, hechas, pct };
  });

  const siguientePendiente = ACTIVIDADES_INICIALES.find(
    (actividad) => !retosCompletados.includes(actividad.id)
  );

  return (
    <PageFrame
      etiqueta="Reto de profundización · /estadisticas"
      titulo="Estadísticas de progreso académico"
      resumen="Vista compuesta a partir de componentes existentes con indicadores visuales CSS sobre actividades pendientes, completadas y porcentaje de avance."
      explicacion="Esta vista reutiliza PageFrame, DemoSection, ResumenActividades y TarjetaCurso sin duplicar lógica, consumiendo el estado compartido desde AppStateContext y la puntuación del store observable."
    >
      <DemoSection
        numero="E1"
        titulo="Indicadores generales y barra de progreso CSS"
        objetivo="Visualiza el avance porcentual acumulado de la sesión actual."
        archivos="src/pages/EstadisticasPage.jsx + src/components/ResumenActividades.jsx"
      >
        <ResumenActividades total={total} completadas={completadas} />

        <div className="progress-card">
          <div className="progress-header">
            <span>Progreso general ({completadas} completadas · {pendientes} pendientes)</span>
            <strong>{porcentaje}%</strong>
          </div>
          <div
            className="progress-track"
            role="progressbar"
            aria-label="Porcentaje de actividades completadas"
            aria-valuenow={porcentaje}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div className="progress-fill" style={{ width: `${porcentaje}%` }} />
          </div>
        </div>

        <div className="bar-chart" aria-label="Avance por nivel de dificultad">
          {porNivel.map(({ nivel, total: totalNivel, hechas, pct }) => (
            <div className="bar-row" key={nivel}>
              <div className="bar-label">
                <span>{nivel}</span>
                <span>{hechas}/{totalNivel} ({pct}%)</span>
              </div>
              <div className="progress-track small">
                <div className="progress-fill accent" style={{ width: `${pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </DemoSection>

      <DemoSection
        numero="E2"
        titulo="Siguiente actividad recomendada (reutilizando TarjetaCurso)"
        objetivo="Demuestra la reutilización de un componente base con props y children."
        archivos="src/components/TarjetaCurso.jsx + src/pages/EstadisticasPage.jsx"
      >
        {siguientePendiente ? (
          <TarjetaCurso
            titulo={siguientePendiente.titulo}
            categoria={siguientePendiente.modulo}
            nivel={siguientePendiente.dificultad}
          >
            <p>{siguientePendiente.descripcion}</p>
            <NavLink className="button-link" to="/retos">
              Ir a completar en /retos
            </NavLink>
          </TarjetaCurso>
        ) : (
          <div className="notice">
            <strong>¡Felicitaciones!</strong> Has completado el 100% de las actividades registradas.
          </div>
        )}
      </DemoSection>
    </PageFrame>
  );
}
