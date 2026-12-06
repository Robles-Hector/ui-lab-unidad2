// DATOS DE ACTIVIDADES ACADÉMICAS (Actividad A · Seguimiento de retos)
// Cada actividad posee un id estable, título, descripción, dificultad,
// metadatos para proyección por children y estado inicial.
export const ACTIVIDADES_INICIALES = [
  {
    id: 'reto-ciclo-vida',
    titulo: 'Auditoría de ciclo de vida y cleanup',
    descripcion:
      'Analizar el orden de render, commit, efectos con dependencias y la función de limpieza al desmontar o cambiar key.',
    dificultad: 'Inicial',
    modulo: 'Unidad 2.1 · Ciclo de vida',
    duracion: '20 min',
    completada: false,
  },
  {
    id: 'reto-composicion-slots',
    titulo: 'Composición con props, children y Shadow DOM',
    descripcion:
      'Diseñar tarjetas reutilizables sin duplicar JSX y contrastar la proyección de children con slots nativos.',
    dificultad: 'Intermedio',
    modulo: 'Unidad 2.2 · Composición',
    duracion: '30 min',
    completada: false,
  },
  {
    id: 'reto-estado-comunicacion',
    titulo: 'Sincronización con Context, EventBus y Observer',
    descripcion:
      'Integrar estado global en memoria, notificación desacoplada y actualización segura de un store observable.',
    dificultad: 'Intermedio',
    modulo: 'Unidad 2.2 · Estado y comunicación',
    duracion: '35 min',
    completada: false,
  },
  {
    id: 'reto-ci-docker-nginx',
    titulo: 'Empaquetado optimizado, CI y despliegue Nginx',
    descripcion:
      'Verificar tree shaking en dist/, ejecutar pruebas unitarias en GitHub Actions y validar try_files en Docker.',
    dificultad: 'Avanzado',
    modulo: 'Unidad 2.3 · Build y CI/CD',
    duracion: '40 min',
    completada: false,
  },
];
