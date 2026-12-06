// TEST 04 · ACTIVIDADES ACADÉMICAS (Actividad C + Reto de profundización)
// Patrón Arrange -> Act -> Assert con Testing Library orientado a accesibilidad.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ActividadCard from '../components/ActividadCard.jsx';
import RetosPage from '../pages/RetosPage.jsx';
import { AppStateProvider } from '../context/AppStateContext.jsx';
import { puntuacionStore } from '../lib/observableStore.js';

describe('Seguimiento de actividades académicas', () => {
  beforeEach(() => {
    puntuacionStore.reiniciar();
  });

  afterEach(() => {
    cleanup();
  });

  it('muestra las props y el contenido children en ActividadCard con rol accesible', async () => {
    // ARRANGE: montar ActividadCard con props explícitas y un nodo hijo.
    const user = userEvent.setup();
    const handleToggle = vi.fn();

    render(
      <ActividadCard
        id="reto-demo"
        titulo="Validación de pruebas unitarias"
        descripcion="Comprobar roles accesibles y comportamiento visible."
        dificultad="Intermedio"
        completada={false}
        onToggle={handleToggle}
      >
        <p>Duración estimada: 25 min</p>
      </ActividadCard>
    );

    // ASSERT inicial: título, dificultad, children y botón con aria-pressed="false".
    expect(
      screen.getByRole('heading', { name: 'Validación de pruebas unitarias' })
    ).toBeInTheDocument();
    expect(screen.getByText('Intermedio')).toBeInTheDocument();
    expect(screen.getByText('Duración estimada: 25 min')).toBeInTheDocument();

    const boton = screen.getByRole('button', {
      name: /marcar completada: validación de pruebas unitarias/i,
    });
    expect(boton).toHaveAttribute('aria-pressed', 'false');

    // ACT: simular clic del usuario y comprobar el callback.
    await user.click(boton);
    expect(handleToggle).toHaveBeenCalledTimes(1);
  });

  it('permite completar una actividad, emitir notificación y filtrar resultados mediante lifting state', async () => {
    // ARRANGE: renderizar RetosPage dentro del proveedor global de estado.
    const user = userEvent.setup();
    render(
      <AppStateProvider>
        <RetosPage />
      </AppStateProvider>
    );

    // ACT 1: completar la primera actividad académica.
    const botonPrimera = screen.getByRole('button', {
      name: /marcar completada: auditoría de ciclo de vida y cleanup/i,
    });
    await user.click(botonPrimera);

    // ASSERT 1: cambia aria-pressed, se emite la notificación en EventBus y sube la puntuación.
    const botonYaCompletada = screen.getByRole('button', {
      name: /marcar pendiente: auditoría de ciclo de vida y cleanup/i,
    });
    expect(botonYaCompletada).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('status')).toHaveTextContent(
      'Actividad completada: Auditoría de ciclo de vida y cleanup'
    );
    expect(puntuacionStore.getSnapshot().puntos).toBe(1);

    // ACT 2: filtrar por "Completadas" (lifting state sincroniza filtro, resumen y lista).
    const filtroCompletadas = screen.getByRole('button', { name: 'Completadas' });
    await user.click(filtroCompletadas);

    // ASSERT 2: solo permanece visible la actividad completada.
    expect(filtroCompletadas).toHaveAttribute('aria-pressed', 'true');
    expect(
      screen.getByRole('heading', { name: 'Auditoría de ciclo de vida y cleanup' })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', {
        name: 'Composición con props, children y Shadow DOM',
      })
    ).not.toBeInTheDocument();
  });

  it('no duplica la puntuación del observer al completar la misma actividad dos veces', async () => {
    // ARRANGE: iniciar con store observable en 0.
    const user = userEvent.setup();
    render(
      <AppStateProvider>
        <RetosPage />
      </AppStateProvider>
    );
    expect(puntuacionStore.getSnapshot().puntos).toBe(0);

    // ACT: completar la actividad, desmarcarla y volverla a completar una segunda vez.
    await user.click(
      screen.getByRole('button', {
        name: /marcar completada: auditoría de ciclo de vida y cleanup/i,
      })
    );
    expect(puntuacionStore.getSnapshot().puntos).toBe(1);

    await user.click(
      screen.getByRole('button', {
        name: /marcar pendiente: auditoría de ciclo de vida y cleanup/i,
      })
    );
    await user.click(
      screen.getByRole('button', {
        name: /marcar completada: auditoría de ciclo de vida y cleanup/i,
      })
    );

    // ASSERT: el diseño contra dobles eventos mantiene la puntuación en 1.
    expect(puntuacionStore.getSnapshot().puntos).toBe(1);
  });
});
