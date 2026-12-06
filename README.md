# Laboratorio Unidad 2 — SPA explicativa de componentes reutilizables

**Asignatura:** Programación Integrativa de Componentes Web · **Unidad 2:** UI basada en componentes reutilizables.

Este es el **proyecto base de trabajo del estudiante**, no la solución de los retos. Incluye 7 vistas navegables, experimentos interactivos, pruebas unitarias, build Vite, CI GitHub Actions y despliegue Docker/Nginx.

## Requisitos
- Node.js 22 LTS o compatible; npm.
- VS Code; navegador moderno y DevTools.
- Docker Desktop (Windows) / Docker Engine + Compose (Linux).
- Para CI, cuenta GitHub y repositorio propio; conexión a Internet.

## Puesta en marcha
```bash
npm install
cp .env.example .env             # Linux/macOS (en PowerShell: Copy-Item .env.example .env)
npm run dev
```
Abrir la URL indicada por Vite (habitualmente `http://localhost:5173`). Si se crea `package-lock.json`, **conservarlo y subirlo a Git** para instalaciones reproducibles.

## Pruebas y build
```bash
npm test
npm run build
npm run preview
```
La carpeta `dist/` contiene el producto de Vite; inspeccionar minificación y assets. El archivo `src/lib/buildTools.js` exporta una función no utilizada con la cadena `MARCADOR_INUTIL_ELIMINABLE_2026`: después de `npm run build`, buscar esa cadena en `dist/`. Se espera que no esté en el bundle (tree shaking).

## Docker local
```bash
docker compose up --build -d
# Visitar http://localhost:8080 y http://localhost:8080/healthz
# Probar también una ruta de la SPA y pulsar F5.
docker compose ps
docker compose down
```
`nginx.conf` configura un fallback a `index.html` para rutas de cliente. **No incluye backend**: Nginx actúa como servidor de archivos estáticos.

## CI/CD y diferencia esencial
- **CI automatizada:** `.github/workflows/ci.yml` ejecuta tests, build y construcción de imagen en GitHub Actions ante `push` a `main` o un PR.
- **CD local manual (ruta básica):** tras verificar CI, el estudiante ejecuta `docker compose up --build -d` en su equipo. Esto NO es despliegue continuo automático, sino entrega verificada y despliegue manual.
- **CD local automático (extensión avanzada):** registrar un runner **propio, confiable y Linux**, con Docker/Compose instalado, etiquetas `self-hosted`, `linux`, `lab-docker` y agregar en GitHub Repo → Settings → Secrets and variables → Actions → Variables, `DEPLOY_LOCAL=true`. Al hacer push a `main` el job `desplegar-local` se ejecutará en ese equipo después de CI. **No instalar un runner privilegiado en un repositorio público que acepte código de terceros; ejecutar solo en un entorno de laboratorio controlado.** El runner debe estar encendido y su workspace accesible.
- Opcionalmente, se puede comparar con Vercel/Netlify, que despliegan sitios estáticos automáticamente a un hosting remoto, no al Docker local.

## Cómo leer el código comentado

Todos los archivos principales de `src/` incluyen **comentarios didácticos en español junto a la implementación**, y no únicamente al inicio del archivo. Los comentarios están identificados con términos como `EXPERIMENTO`, `ESTADO LOCAL`, `ESTADO GLOBAL`, `PROPS`, `CHILDREN`, `SLOT`, `ARRANGE / ACT / ASSERT` y `CI/CD`.

**Ruta sugerida para revisar con el docente:** `src/main.jsx` (montaje) → `src/App.jsx` (rutas y menú) → `src/pages/CicloPage.jsx` (render/efectos) → `src/pages/ComposicionPage.jsx` junto a `src/components/TarjetaCurso.jsx` y `src/components/demoSlots.js` (composición) → `src/context/AppStateContext.jsx` y `src/pages/EstadoPage.jsx` (estado) → `src/lib/eventBus.js` / `src/lib/observableStore.js` (comunicación) → `src/test/` (pruebas) → `Dockerfile`, `nginx.conf`, `compose.yaml` y `.github/workflows/ci.yml` (producción).

**Método propuesto:** (1) lee el comentario de un concepto, (2) identifica las líneas que lo implementan, (3) modifica la entrada de la interfaz o ejecuta el comando, (4) observa el resultado y (5) explica qué cambia y por qué. La nueva vista solicitada en la guía sigue pendiente de implementación por el estudiante.

## Índice de exploración
1. Inicio → Component-Driven Development, estructura `src/` y árbol.
2. Ciclo de vida → montaje, render inicial, actualizaciones, cleanup y `key`.
3. Composición → props + `children` de React, slots nativos Shadow DOM; explicación de inputs Angular/slots Vue.
4. Estado → `useState` local y Context API global (fav de menú).
5. Comunicación → lifting state, event emitter/listeners, observable store + `useSyncExternalStore`.
6. Calidad → naming, ARIA, Testing Library y Vitest.
7. Despliegue → build/bundling, tree shaking, minificación, cliente/servidor, env, CI y Docker.

## Convenciones / advertencias
- Componentes React en PascalCase (`TarjetaCurso.jsx`); hooks en camelCase (`useAppState`).
- Archivos presentacionales en `src/components`, vistas en `src/pages`, estado global en `src/context`, eventos/stores/utilidades en `src/lib`.
- React `children` no es un `<slot>` nativo; el componente `<demo-slots>` es un Web Component deliberadamente incorporado para la comparación.
- React StrictMode está deliberadamente desactivado para que el ciclo de vida de la demo sea más fácil de interpretar; en proyectos reales es recomendable conocer sus comprobaciones.
- `VITE_*` **es público** en el bundle: jamás incluir contraseñas, API keys privadas ni tokens de producción.
- Para ver las actividades a desarrollar, leer la **Guía Word** del laboratorio (archivo independiente).

## Referencias
https://react.dev/learn
https://vite.dev/guide/
https://vitest.dev/guide/
https://testing-library.com/docs/react-testing-library/intro/
https://docs.github.com/en/actions
https://docs.docker.com/compose/
