# Arquitectura de Microservicios con API Gateway

Este documento describe la arquitectura del sistema de gestión de la liga, utilizando un patrón de **API Gateway** para centralizar el acceso y la orquestación.

## 🏗️ Estructura del Sistema

El sistema se compone de cuatro servicios:

1.  **API Gateway (Puerto 8080)**: El único punto de entrada para los clientes (Frontend, Apps Móviles). Enruta las peticiones al servicio correspondiente.
2.  **Core-Service (Puerto 8081)**: Gestiona Equipos, Jugadores y Fixtures.
3.  **Match-Service (Puerto 8082)**: Gestiona Resultados y Eventos.
4.  **Finance-Service (Puerto 8083)**: Gestiona Multas y Pagos.

## 🔄 Flujos de Comunicación

### 1. Flujo Externo (Cliente -> Gateway)

El Frontend no conoce los puertos 8081, 8082 u 8083. Todo pasa por el 8080.

- `POST http://localhost:8080/api/matches/results` -> Se enruta a Match-Service
- `GET http://localhost:8080/api/teams` -> Se enruta a Core-Service
- `GET http://localhost:8080/api/fines` -> Se enruta a Finance-Service

### 2. Flujo Interno (Match-Service -> Gateway -> Otros)

El `Match-Service` necesita validar datos en el Core y generar multas en Finanzas. En lugar de llamar directamente a los puertos de los servicios, realiza las peticiones a través del Gateway.

- **Validación**: Match-Service llama a `http://localhost:8080/api/matches/{id}` (Gateway) -> Core-Service.
- **Multas**: Match-Service llama a `http://localhost:8080/api/fines` (Gateway) -> Finance-Service.

Esto desacopla los servicios, ya que el Match-Service solo necesita conocer la ubicación del Gateway.

## diagrama

```mermaid
graph TD
    Client[Cliente / Frontend] -->|http://localhost:8080| GW[API Gateway]

    subgraph "Backend Zone"
    GW -->|/api/teams, /api/players| CS[Core-Service :8081]
    GW -->|/api/events, /api/results| MS[Match-Service :8082]
    GW -->|/api/fines| FS[Finance-Service :8083]

    MS -->|Valida IDs (vía Gateway)| GW
    MS -->|Genera Multas (vía Gateway)| GW
    end
```

## 🛠️ Configuración

Para levantar el ecosistema completo:

1.  Iniciar `Core-Service`.
2.  Iniciar `Finance-Service`.
3.  Iniciar `API-Gateway`.
4.  Iniciar `Match-Service`.

### Requisitos de Ejecución

Asegúrate de tener los servicios activos en este orden preferente:

1. **API Gateway**: `./mvnw spring-boot:run` (Puerto 8080)
2. **Core-Service**: `./mvnw spring-boot:run` (Puerto 8081)
3. **Match-Service**: `./mvnw spring-boot:run` (Puerto 8082)
4. **Finance-Service**: `./mvnw spring-boot:run` (Puerto 8083)

El orden es flexible, pero se recomienda iniciar el Gateway al final para asegurar que las rutas estén listas.
