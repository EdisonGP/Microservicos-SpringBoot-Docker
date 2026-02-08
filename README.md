# 🏆 Sistema de Gestión de Liga de Fútbol

Este es un sistema integral para la gestión de campeonatos de fútbol, construido con una arquitectura de **microservicios** moderna, escalable y completamente dockerizada.

---

## 📸 Vista Previa

![Gestión de Equipos y Resultados](public/mixture.png)
![Dashboard de Eventos](public/event.png)

---

## 🏗️ Arquitectura del Sistema

El proyecto está dividido en varios microservicios especializados que se comunican a través de un **API Gateway**:

- **Frontend**: Aplicación SPA construida con **React** y **Vite**, servida por **Nginx**.
- **API Gateway**: Punto de entrada único para todas las peticiones, gestionando el enrutamiento y CORS.
- **Core Service**: Gestión de entidades maestras (Equipos, Jugadores, Partidos y Fixture).
- **Match Service**: Gestión de la operativa de los partidos (Árbitros, Resultados, Eventos en vivo).
- **Finance Service**: Gestión económica (Pagos de inscripciones y Multas).
- **Base de Datos**: Instancia de **PostgreSQL 14** con bases de datos independientes para cada servicio.

---

## 🚀 Ejecución del Proyecto

La forma más rápida y recomendada de ejecutar todo el ecosistema es utilizando **Docker Compose**.

### Requisitos previos

- [Docker](https://docs.docker.com/get-docker/) instalado.
- [Docker Compose](https://docs.docker.com/compose/install/) instalado.

### Pasos para iniciar

1. **Clonar el repositorio**:

   ```bash
   git clone https://github.com/EdisonGP/Microservicos-SpringBoot-Docker.git
   cd microservicios
   ```

2. **Levantar el sistema**:

   ```bash
   docker-compose up -d --build
   ```

3. **Acceder a la aplicación**:
   - Web UI: [http://localhost](http://localhost)
   - API Gateway: [http://localhost:8080](http://localhost:8080)

---

## 🛠️ Tecnologías Utilizadas

- **Backend**: Java 17, Spring Boot 3.2+, Spring Cloud Gateway, Hibernate/JPA.
- **Frontend**: React 18, Vite, Axios, Lucide React (Icons).
- **Base de Datos**: PostgreSQL 14.
- **DevOps**: Docker, Docker Compose, Nginx.

---

## Licencia

Este proyecto está licenciado bajo la **MIT License** - consulta el archivo [LICENSE](LICENSE) para más detalles.

---

**Desarrollado por Edison Guaichico** - [Perfil de GitHub](https://github.com/EdisonGP)
