# ⚽ Match-Service

Este microservicio gestiona la ejecución de partidos y los registros oficiales (arbitros,eventos y resultados) para el sistema de campeonato de fútbol.

---

## Flujo de Ejecución

1.  **Entry Point (`Application.java`)**: Es el punto de inicio. Al ejecutarlo, Spring levanta un servidor web embebido (Tomcat) y escanea todo el proyecto.
2.  **Controller**: Recibe las peticiones HTTP (ej. `/api/teams`). Su única función es recibir datos y enviarlos al servicio.
3.  **Service**: Aquí vive la inteligencia. Por ejemplo, el `MatchService` tiene el algoritmo **Round-Robin** para generar un calendario de todos contra todos.
4.  **Repository**: Es el puente con la base de datos. Gracias a `JpaRepository`, no escribimos SQL manualmente; Spring lo genera por nosotros.
5.  **Model (Entity)**: Son clases Java que representan tus tablas de la base de datos (`arbitros`, `eventos_partido`, `resultados`).

---

## 🧱 Estructura de Base de Datos (Mapeo a Español)

Los modelos de entidad están mapeados al esquema existente de PostgreSQL en español:

- `Referee` -> `arbitros`
- `MatchResult` -> `resultados`
- `MatchEvent` -> `eventos_partido`

---

## 🌐 Endpoints REST API

### 🟥 Árbitros (`/api/referees`)

- `POST /`: Registrar un nuevo árbitro.
- `GET /`: Listar todos los árbitros.
- `GET /{id}`: Obtener detalles de un árbitro.
- `PUT /{id}`: Actualizar información de un árbitro.

### 🟦 Resultados de Partido (`/api/results`)

- `POST /`: Registrar el marcador final de un partido.
- `GET /match/{matchId}`: Obtener resultado por ID de partido.
- `PUT /{id}`: Actualizar detalles del resultado.
- **Reglas**: Solo se permite un resultado oficial por partido.

### 🟨 Eventos de Partido (`/api/events`)

- `POST /`: Registrar un evento (Gol, Tarjeta Amarilla, Tarjeta Roja).
- `GET /match/{matchId}`: Listar todos los eventos de un partido específico.
- `GET /player/{playerId}`: Listar todos los eventos de un jugador específico.
- **Reglas**:
  - El minuto del evento debe estar entre 1 y 120.
  - Las tarjetas rojas deben estar vinculadas al ID de un jugador.

---

## 🔌 Integración de Microservicios

El `Match-Service` actúa como orquestador y se comunica con los siguientes servicios a través del **API Gateway (Puerto 8080)**:

### Core-Service (Vía Gateway)

- **Propósito**: Validación de integridad de datos.
- El sistema verifica automáticamente que el partido y el jugador existan antes de permitir registros en la base de datos de 'Match'.

### Finance-Service (Vía Gateway)

- **Propósito**: Generación automática de sanciones.
- Al registrar una **Tarjeta Roja**, el sistema envía automáticamente una petición al Finance-Service para registrar la multa correspondiente.

> [!IMPORTANT]
> Para que el `Match-Service` funcione correctamente, **TODOS** los microservicios deben estar ejecutándose simultáneamente.

---

## 🛠️ Configuración y Ejecución

1. Asegúrate de que PostgreSQL esté corriendo y exista la base de datos `match_service`.

2. Actualiza `src/main/resources/application.properties` con tus credenciales de BD.

3. Ejecuta con Maven: `./mvnw spring-boot:run`

4. La API estará disponible en `http://localhost:8082`.
