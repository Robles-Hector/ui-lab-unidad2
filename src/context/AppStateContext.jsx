// ESTADO COMPARTIDO CON CONTEXT API (Unidad 2.2.2 + Actividad B)
// Context evita transportar las mismas props por muchos componentes intermedios.
// El proveedor se coloca alrededor de App en src/main.jsx.
import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { emitirNotificacion } from '../lib/eventBus.js';
import { puntuacionStore } from '../lib/observableStore.js';

// Valor inicial null: permite detectar si se consume el contexto sin Provider.
const AppStateContext = createContext(null);

export function AppStateProvider({ children }) {
  // Estado global EN MEMORIA: sobrevive a cambios de ruta, pero no a una recarga.
  const [favoritos, setFavoritos] = useState([]);

  // ACTIVIDAD B: estado global compartido de actividades completadas entre
  // /retos, /estadisticas y el menú lateral de App.jsx.
  const [retosCompletados, setRetosCompletados] = useState([]);

  // Referencias para validar transiciones reales fuera del updater de React y
  // garantizar idempotencia: completar dos veces una actividad no duplica puntos.
  const completadosRef = useRef(new Set());
  const puntuadosRef = useRef(new Set());

  // Actualización inmutable: se genera un arreglo nuevo en lugar de modificar
  // el existente. La función recibe el estado más reciente ("actuales").
  const alternarFavorito = useCallback((nombre) => {
    setFavoritos((actuales) =>
      actuales.includes(nombre)
        ? actuales.filter((elemento) => elemento !== nombre) // Quitar
        : [...actuales, nombre] // Agregar
    );
  }, []);

  // Alterna la completitud de una actividad académica.
  // En una transición real de pendiente -> completada:
  // 1) Emite una notificación por el EventBus existente.
  // 2) Incrementa puntuacionStore una única vez por actividad (anti doble evento).
  const alternarRetoCompletado = useCallback((actividad) => {
    const id = typeof actividad === 'string' ? actividad : actividad.id;
    const titulo = typeof actividad === 'string' ? actividad : actividad.titulo;
    const yaEstabaCompletada = completadosRef.current.has(id);

    if (yaEstabaCompletada) {
      completadosRef.current.delete(id);
      setRetosCompletados((actuales) => actuales.filter((item) => item !== id));
      return;
    }

    completadosRef.current.add(id);
    setRetosCompletados((actuales) =>
      actuales.includes(id) ? actuales : [...actuales, id]
    );

    emitirNotificacion(`Actividad completada: ${titulo}`);

    if (!puntuadosRef.current.has(id)) {
      puntuadosRef.current.add(id);
      puntuacionStore.sumar();
    }
  }, []);

  // useMemo mantiene estable el objeto de contexto entre renders mientras
  // favoritos o retosCompletados no cambien.
  const value = useMemo(
    () => ({
      favoritos,
      alternarFavorito,
      retosCompletados,
      alternarRetoCompletado,
    }),
    [favoritos, alternarFavorito, retosCompletados, alternarRetoCompletado]
  );

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

// Hook personalizado: se usa igual en EstadoPage, RetosPage, EstadisticasPage y App.
export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) throw new Error('useAppState requiere AppStateProvider');
  return context;
}
