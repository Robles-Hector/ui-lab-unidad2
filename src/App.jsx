// APP: componente raíz de la interfaz (layout, menú y rutas SPA).
// PARA PROBAR: cambia de vista sin recargar el navegador y observa que el número
// de favoritos se mantiene, porque AppStateProvider está fuera de Routes.
import { NavLink, Route, Routes } from 'react-router-dom';
import { useAppState } from './context/AppStateContext.jsx';
import identidad from './assets/identidad.svg';
import InicioPage from './pages/InicioPage.jsx';
import CicloPage from './pages/CicloPage.jsx';
import ComposicionPage from './pages/ComposicionPage.jsx';
import EstadoPage from './pages/EstadoPage.jsx';
import ComunicacionPage from './pages/ComunicacionPage.jsx';
import CalidadPage from './pages/CalidadPage.jsx';
import DesplieguePage from './pages/DesplieguePage.jsx';
import RetosPage from './pages/RetosPage.jsx';
import EstadisticasPage from './pages/EstadisticasPage.jsx';

// Configuración centralizada del menú: cada entrada tiene una ruta y su etiqueta.
// ACTIVIDAD DEL ESTUDIANTE: para añadir una nueva página, revisa este arreglo
// y registra además su <Route> en el bloque Routes.
const nav = [
  ['/', 'Inicio'],
  ['/ciclo', '01 · Ciclo de vida'],
  ['/composicion', '02 · Props y slots'],
  ['/estado', '03 · Estado'],
  ['/comunicacion', '04 · Comunicación'],
  ['/calidad', '05 · Testing y ARIA'],
  ['/despliegue', '06 · Build y Docker'],
  ['/retos', '07 · Seguimiento de retos'],
  ['/estadisticas', '08 · Estadísticas'],
];

export default function App() {
  // Hook personalizado: lee favoritos y retos completados guardados en Context,
  // sin pasar props manualmente desde cada una de las páginas (evita "prop drilling").
  const { favoritos, retosCompletados } = useAppState();

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Navegación del laboratorio">
        <div className="brand">
          <img className="brand-mark" src={identidad} alt="Logotipo del laboratorio" />
          <div>
            <strong>Laboratorio U2</strong>
            <small>Programación integrativa</small>
          </div>
        </div>

        {/* NavLink añade la clase active según la URL actual (estado de ruta). */}
        <nav aria-label="Secciones">
          {nav.map(([ruta, etiqueta]) => (
            <NavLink
              key={ruta}
              end={ruta === '/'}
              to={ruta}
              className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
            >
              {etiqueta}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="footer-metric">
            Favoritos globales <strong>{favoritos.length}</strong>
          </div>
          <div className="footer-metric">
            Retos completados <strong>{retosCompletados.length}</strong>
          </div>
          <small>Persisten entre vistas, no tras recargar.</small>
        </div>
      </aside>

      <main id="contenido-principal">
        <header className="topbar">
          <span>Proyecto ejecutable · React + Vite</span>
          <a href="https://react.dev" target="_blank" rel="noreferrer">Documentación React</a>
        </header>

        {/* Routes selecciona SOLO la vista que coincide con la URL del cliente.
            La última ruta (*) funciona como alternativa para URLs desconocidas. */}
        <Routes>
          <Route path="/" element={<InicioPage />} />
          <Route path="/ciclo" element={<CicloPage />} />
          <Route path="/composicion" element={<ComposicionPage />} />
          <Route path="/estado" element={<EstadoPage />} />
          <Route path="/comunicacion" element={<ComunicacionPage />} />
          <Route path="/calidad" element={<CalidadPage />} />
          <Route path="/despliegue" element={<DesplieguePage />} />
          {/* :nombre es un parámetro dinámico, leído con useParams(). */}
          <Route path="/despliegue/cliente/:nombre" element={<DesplieguePage />} />
          <Route path="/retos" element={<RetosPage />} />
          <Route path="/estadisticas" element={<EstadisticasPage />} />
          <Route
            path="*"
            element={
              <div className="page-content">
                <h1>Ruta no encontrada</h1>
                <p>Regresa al menú inicial.</p>
                <NavLink to="/">Ir a Inicio</NavLink>
              </div>
            }
          />
        </Routes>
      </main>
    </div>
  );
}
