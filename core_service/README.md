# ⚽ Core-Service

Este microservicio gestiona la ejecución de la liga en general y los registros oficiales (jugadores, equipos, partidos) para el sistema de campeonato de fútbol.

--

## Flujo de Ejecución

1.  **Entry Point (`Application.java`)**: Es el punto de inicio. Al ejecutarlo, Spring levanta un servidor web embebido (Tomcat) y escanea todo el proyecto.
2.  **Controller**: Recibe las peticiones HTTP (ej. `/api/teams`). Su única función es recibir datos y enviarlos al servicio.
3.  **Service**: Aquí vive la inteligencia. Por ejemplo, el `MatchService` tiene el algoritmo **Round-Robin** para generar un calendario de todos contra todos.
4.  **Repository**: Es el puente con la base de datos. Gracias a `JpaRepository`, no escribimos SQL manualmente; Spring lo genera por nosotros.
5.  **Model (Entity)**: Son clases Java que representan tus tablas de la base de datos (`equipos`, `jugadores`, `partidos`).

---

## Estructura de Base de Datos (Mapeo a Español)

Los modelos de entidad están mapeados al esquema existente de PostgreSQL en español:

- `Equipo` -> `equipos`
- `Jugador` -> `jugadores`
- `Partido` -> `partidos`

---

## Endpoints REST API

### Equipos

- `GET /api/teams`: Ver todos los equipos.
- `POST /api/teams`: Crear un equipo.

### Jugadores

- `GET /api/teams/{id}/players`: Ver jugadores de un equipo.
- `POST /api/teams/{id}/players`: Agregar jugador a un equipo.

### Fixture

- `POST /api/matches/generate-fixture`: **¡La magia!** Genera automáticamente todos los partidos del torneo (ida y vuelta).
- `GET /api/matches`: Ver el calendario completo.

---

## Configuración y Ejecución

1. Asegúrate de que PostgreSQL esté corriendo y exista la base de datos `core_service`.

2. Actualiza `src/main/resources/application.properties` con tus credenciales de BD.

3. Ejecuta con Maven: `./mvnw spring-boot:run`

4. La API estará disponible en `http://localhost:8081`.
