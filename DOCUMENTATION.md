# Documentación del Proyecto Dashboard de Tareas Colaborativas

## Resumen

Esta aplicación móvil está desarrollada con Expo, React Native y TypeScript. Permite ver y administrar tareas desde la API `https://dummyjson.com/todos`, soportando persistencia offline y sincronización cuando se recupera la conexión.

## Estructura del Proyecto

- `src/components/`
  - `TaskItem.tsx`: componente visual de cada tarea y su estado completado.
  - `FilterButtons.tsx`: botones para seleccionar filtros de tareas.
- `src/database/`
  - `index.ts`: persistencia local con `AsyncStorage`.
- `src/hooks/`
  - `useConnectivity.ts`: hook para detectar la conexión de red.
- `src/navigation/`
  - `AppNavigator.tsx`: navegación principal con splash inicial y dashboard.
- `src/screens/`
  - `DashboardScreen.tsx`: pantalla principal con lista, filtros y pull-to-refresh.
  - `SplashScreen.tsx`: pantalla de carga inicial.
- `src/services/`
  - `api.ts`: llamadas a la API de `dummyjson.com`.
- `src/store/`
  - `taskStore.ts`: estado global y lógica de negocios.
- `src/types/`
  - `index.ts`: tipos TypeScript.

## Cómo funciona el código

### Inicio de la aplicación

- `App.tsx` carga `AppNavigator`.
- `AppNavigator` muestra primero `SplashScreenComponent`.
- Después del splash, se renderiza `DashboardScreen`.

### Carga y sincronización de tareas

- `DashboardScreen` usa `useTaskStore()` para obtener el estado y las acciones.
- Al montar el componente, se ejecuta `loadTasks()`.
- `loadTasks()` hace lo siguiente:
  1. Carga tareas locales con `loadLocalTasks()`.
  2. Si hay datos locales, los muestra.
  3. Intenta sincronizar con la API usando `fetchTasks()`.
  4. Si la API responde, guarda los datos con `saveTasks()` y actualiza la UI.

### Interacción con la API

- `src/services/api.ts` contiene dos funciones:
  - `fetchTasks()` hace `GET https://dummyjson.com/todos?limit=150`.
  - `updateTask(id, completed)` hace `PUT https://dummyjson.com/todos/${id}`.

### Manejo de estado global

- `src/store/taskStore.ts` define el estado con Zustand.
- Variables clave:
  - `tasks`: todas las tareas actuales.
  - `filteredTasks`: tareas según el filtro activo.
  - `filter`: filtro actual (`all`, `pending`, `completed`).
  - `loading`: estado de carga.
  - `error`: mensajes de error.

- Acciones principales:
  - `loadTasks()`: inicializa la lista.
  - `toggleTask(id)`: invierte el estado completado de una tarea.
  - `setFilter(filter)`: aplica el filtro seleccionado.
  - `syncTasks()`: fuerza la sincronización con la API.

### Persistencia local

- `src/database/index.ts` usa `AsyncStorage` para guardar tareas.
- Funciones:
  - `loadLocalTasks()`: lee tareas guardadas.
  - `saveTasks(tasks)`: guarda la lista en local.
  - `updateLocalTask(id, patch)`: actualiza una tarea específica.

### Detalles de la UI

- `DashboardScreen` muestra:
  - barra de filtros
  - lista de tareas con `FlatList`
  - `RefreshControl` para pull-to-refresh

- `TaskItem` es interactivo y permite tocar la tarjeta para alternar completado.
- `FilterButtons` muestra botones con estilo activo para cada filtro.

### Detección de conectividad

- `useConnectivity()` usa `@react-native-community/netinfo`.
- Devuelve `true` o `false` según haya red.
- `DashboardScreen` usa este valor para decidir si sincroniza con la API.

## Flujo de uso

1. Abrir la app.
2. Esperar el splash inicial.
3. Ver tareas cargadas de la última sesión.
4. Si hay internet, la app sincroniza automáticamente.
5. Tocar una tarea para marcarla como completada.
6. Usar pull-to-refresh para forzar nueva descarga desde la API.
7. Cambiar filtros para ver tareas pendientes, completadas o todas.

## Guía de ejecución

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Iniciar la aplicación:
   ```bash
   npx expo start
   ```
3. Seleccionar la plataforma deseada.

## Notas técnicas

- La app está diseñada con enfoque offline-first.
- El código usa hooks y separación de responsabilidades por capas.
- La API se consume directamente desde `services/api.ts`.
- El estado se centraliza en `store/taskStore.ts`.
- No hay dependencias nativas de SQLite para web.

## Archivos clave

- `App.tsx`: entrada principal.
- `src/navigation/AppNavigator.tsx`: control de pantalla splash y dashboard.
- `src/screens/DashboardScreen.tsx`: lógica UI principal.
- `src/store/taskStore.ts`: negocio y estado.
- `src/services/api.ts`: consumo de API.
- `src/database/index.ts`: persistencia.
