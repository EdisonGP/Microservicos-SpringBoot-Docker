# Finance Service

Este microservicio se encarga de la gestión financiera de la liga, manejando tanto los pagos de los equipos como las multas aplicadas a los jugadores.

---

## Flujo de Ejecución

1.  **Entry Point (`Application.java`)**: Es el punto de inicio. Al ejecutarlo, Spring levanta un servidor web embebido (Tomcat) y escanea todo el proyecto.
2.  **Controller**: Recibe las peticiones HTTP (ej. `/api/teams`). Su única función es recibir datos y enviarlos al servicio.
3.  **Service**: Aquí vive la inteligencia. Por ejemplo, el `MatchService` tiene el algoritmo **Round-Robin** para generar un calendario de todos contra todos.
4.  **Repository**: Es el puente con la base de datos. Gracias a `JpaRepository`, no escribimos SQL manualmente; Spring lo genera por nosotros.
5.  **Model (Entity)**: Son clases Java que representan tus tablas de la base de datos (`pagos`, `multas`).

---

## Estructura de Base de Datos (Mapeo a Español)

- `pagos` -> `pagos`
- `multas` -> `multas`

---

## 📡 Endpoints de la API

### 💰 Pagos (`/api/payment`)

| Método   | Endpoint            | Descripción              |
| :------- | :------------------ | :----------------------- |
| **GET**  | `/api/payment`      | Obtener todos los pagos. |
| **GET**  | `/api/payment/{id}` | Obtener un pago por ID.  |
| **POST** | `/api/payment`      | Registrar un nuevo pago. |

### 🛑 Multas (`/api/fines`)

| Método     | Endpoint          | Descripción                     |
| :--------- | :---------------- | :------------------------------ |
| **GET**    | `/api/fines`      | Obtener todas las multas.       |
| **GET**    | `/api/fines/{id}` | Obtener una multa por ID.       |
| **POST**   | `/api/fines`      | Registrar una nueva multa.      |
| **PUT**    | `/api/fines/{id}` | Actualizar una multa existente. |
| **DELETE** | `/api/fines/{id}` | Eliminar una multa.             |

---

## Configuración y Ejecución

1. Asegúrate de que PostgreSQL esté corriendo y exista la base de datos `finance_service`.

2. Actualiza `src/main/resources/application.properties` con tus credenciales de BD.

3. Ejecuta con Maven: `./mvnw spring-boot:run`

4. La API estará disponible en `http://localhost:8083`.
