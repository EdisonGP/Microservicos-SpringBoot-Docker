# Administración Liga React

Este proyecto es un sistema de gestión de campeonatos de fútbol, construido con **React** y **Vite**. A continuación se describe el flujo de ejecución de la aplicación para entender cómo funciona desde que se carga el navegador.

## Estructura del Proyecto

La EStructura del proyecto es la siguiente:

- **`public/`**: Contiene archivos estáticos que se sirven directamente (ej. `index.html`, imágenes base).
- **`src/`**: Directorio principal del código fuente.
  - **`api/`**: Contiene los clientes de Axios y las funciones para realizar peticiones HTTP a los microservicios (`core`, `match`, `finance`).
  - **`assets/`**: Almacena recursos estáticos como estilos CSS globales y archivos multimedia.
  - **`components/`**: Aloja componentes React reutilizables (ej. `Layout`, `Modal`).
  - **`pages/`**: Contiene los componentes que representan las vistas completas de la aplicación (ej. `Dashboard`, `TeamsPage`).
  - **`router/`**: Configuración de las rutas de la aplicación utilizando `react-router-dom`.
  - **`App.jsx`**: Componente principal que define la estructura de rutas y envuelve la aplicación en el `Layout`.
  - **`main.jsx`**: Punto de entrada de JavaScript que renderiza el componente `App` en el DOM.

## Flujo de la Aplicación

El funcionamiento de esta Single Page Application (SPA) sigue un orden específico de carga y renderizado:

## Estructura del Proyecto

El proyecto sigue una estructura típica de React, con los siguientes componentes principales:

- `src/`: Directorio principal que contiene el código fuente de la aplicación.
- `public/`: Directorio que contiene archivos estáticos como `index.html`.

### 1. Punto de Entrada: HTML

Todo comienza en el archivo `index.html` en la raíz del proyecto.

- El navegador carga este archivo.
- Contiene un elemento `<div id="root"></div>`, que es donde se montará toda la aplicación React.
- Al final del `<body>`, hay una etiqueta `<script>` que carga el archivo `/src/main.jsx`.

### 2. Inicialización: `main.jsx`

El archivo `src/main.jsx` es el puente entre el HTML y React.

- Utiliza `ReactDOM.createRoot` para seleccionar el elemento `#root` del HTML.
- Renderiza el componente principal `<App />` dentro del modo estricto de React (`React.StrictMode`).
- También importa los estilos globales desde `index.css`.

### 3. Enrutamiento y Estructura: `App.jsx`

El componente `App.jsx` actúa como el orquestador de la aplicación.

- Configura el enrutamiento utilizando `react-router-dom`.
- Define un `BrowserRouter` que envuelve todas las rutas.
- Utiliza un sistema de rutas anidadas:
  - Existe una ruta base `/` que carga un componente llamado `Layout`.
  - Dentro de este `Layout`, se definen sub-rutas (como `/teams`, `/fixtures`, `/fines`, etc.) que se renderizan dinámicamente según la URL.

### 4. Diseño Base: `Layout.jsx`

El componente `Layout` (ubicado en `src/components/Layout.jsx`) define la apariencia constante de la aplicación.

- Suele contener elementos como la barra de navegación (Navbar) o el menú lateral (Sidebar).
- Utiliza la etiqueta `<Outlet />` de `react-router-dom`. El `<Outlet />` es el espacio donde se "inyectan" los componentes de las páginas específicas según la ruta actual.

### 5. Páginas y Datos

Cuando se navega a una ruta específica (por ejemplo, `/teams`):

- React Router identifica que debe mostrar el componente `TeamsPage`.
- El componente `TeamsPage` se renderiza dentro del `Layout`.
- Estos componentes de página suelen hacer llamadas a servicios de API (ubicados en `src/api/`) para obtener datos de los microservicios y mostrarlos en la interfaz.

---

## Cómo Ejecutar el Proyecto

1. Instalar dependencias:

   ```bash
   npm install
   ```

2. Ejecutar en modo desarrollo:

   ```bash
   npm run dev
   ```

3. Construir para producción:
   ```bash
   npm run build
   ```
