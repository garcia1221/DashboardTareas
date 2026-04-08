# Dashboard de Tareas Colaborativas

Aplicación móvil React Native con Expo para gestionar tareas colaborativas con un enfoque offline-first y sincronización con la API.

## Descripción

`Dashboard de Tareas Colaborativas` es una app desarrollada con Expo y TypeScript. Permite ver, filtrar y marcar tareas como completadas, manteniendo datos en almacenamiento local y sincronizando con la API de `https://dummyjson.com/todos`.

## Características

- Splash screen de carga inicial
- Lista de tareas en un dashboard
- Filtros: Todas / Pendientes / Completadas
- Persistencia local con AsyncStorage
- Sincronización con API en línea
- Pull-to-refresh
- Interfaz limpia y responsive
- Manejo de errores y estados de carga
- Tipado fuerte con TypeScript

## Tecnologías

- React Native
- Expo
- TypeScript
- Zustand
- AsyncStorage
- React Navigation
- Axios
- NetInfo

## Estructura del Proyecto

```
src/
├── components/
│   ├── FilterButtons.tsx   # Botones para cambiar filtros de tareas
│   └── TaskItem.tsx        # Tarjeta interactiva de tarea
├── database/
│   ├── index.ts            # Persistencia local con AsyncStorage
├── hooks/
│   └── useConnectivity.ts  # Hook custom para detectar conexión a internet
├── navigation/
│   └── AppNavigator.tsx    # Navegación principal de la app
├── screens/
│   ├── DashboardScreen.tsx # Pantalla principal con lista de tareas
│   └── SplashScreen.tsx    # Pantalla de carga inicial
├── services/
│   └── api.ts              # Consumo de API REST
├── store/
│   └── taskStore.ts        # Estado global y lógica de negocio
└── types/
    └── index.ts            # Tipos TypeScript
```

## Cómo funciona el código

### Flujo general

1. La app inicia en `App.tsx` y carga `AppNavigator`.
2. `AppNavigator` muestra primero `SplashScreenComponent` y después la pantalla `DashboardScreen`.
3. `DashboardScreen` usa el store `useTaskStore` para manejar el estado de las tareas.
4. En segundo plano, el hook `useConnectivity` detecta si hay conexión a internet.
5. Si hay conexión, se sincronizan las tareas con la API y se guardan localmente.

### Capa de servicios

- `src/services/api.ts`
  - `fetchTasks()` realiza un `GET` a `https://dummyjson.com/todos?limit=150`.
  - `updateTask(id, completed)` realiza un `PUT` a `https://dummyjson.com/todos/${id}`.

### Persistencia local

- `src/database/index.ts`
  - `loadLocalTasks()` carga tareas almacenadas en `AsyncStorage`.
  - `saveTasks(tasks)` guarda un arreglo de tareas en `AsyncStorage`.
  - `updateLocalTask(id, patch)` actualiza una tarea localmente.

### Estado y lógica de negocio

- `src/store/taskStore.ts`
  - Mantiene `tasks`, `filteredTasks`, `filter`, `loading`, y `error`.
  - `loadTasks()` carga primero tareas locales y luego sincroniza con la API.
  - `toggleTask(id)` cambia el estado de completado, actualiza la API y luego guarda localmente.
  - `setFilter(filter)` aplica el filtro seleccionado.
  - `syncTasks()` trae tareas de la API y las guarda localmente.

### UI y componentes

- `src/screens/DashboardScreen.tsx`
  - Muestra filtros, lista de tareas y soporte pull-to-refresh.
  - Renderiza cada tarea con `TaskItem`.
  - Muestra mensajes de error y vacíos.

- `src/components/TaskItem.tsx`
  - Tarjeta interactiva que permite marcar una tarea como completada.
  - Usa `TouchableOpacity` para responder al toque.

- `src/components/FilterButtons.tsx`
  - Botones UI para seleccionar filtro.
  - Aplica estilos activos al filtro seleccionado.

- `src/screens/SplashScreen.tsx`
  - Muestra pantalla de carga por 2 segundos usando `expo-splash-screen`.

- `src/hooks/useConnectivity.ts`
  - Detecta la conexión a internet con `@react-native-community/netinfo`.
  - Expone `isConnected` para sincronizar solo cuando hay red.

## Cómo ejecutar

1. Instala dependencias:
   ```bash
   npm install
   ```
2. Inicia Expo:
   ```bash
   npx expo start
   ```
3. Escoge plataforma: web, Android o iOS.

## Comportamiento clave

- La app puede mostrar tareas aún sin internet gracias a `AsyncStorage`.
- Al volver a conectarse, `syncTasks()` actualiza la lista desde la API.
- `toggleTask()` actualiza primero la UI y luego la API; si falla, revierte el cambio.
- La lista carga hasta 150 tareas desde la API.

## Notas

- El proyecto está preparado para Expo SDK 54.
- La persistencia local brinda comportamiento offline-first.
- La app usa navegación y pantalla splash.
