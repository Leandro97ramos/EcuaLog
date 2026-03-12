# ECUALOG / ICUBE — Proyecto Base

## Descripción

Sistema de gestión logística con motor de formularios dinámicos, trazabilidad completa y datos maestros centralizados.

## Stack Tecnológico

### Backend
- **Lenguaje:** Java 21
- **Framework:** Spring Boot 3.2 + Maven
- **Arquitectura:** Hexagonal (Puertos y Adaptadores)
- **Seguridad:** Spring Security + JWT (JJWT 0.12.x)
- **Persistencia:** Spring Data JPA + Hibernate + PostgreSQL
- **Migraciones:** Flyway
- **Documentación:** SpringDoc OpenAPI (Swagger UI)
- **Utilidades:** Lombok

### Frontend
- **Lenguaje:** TypeScript
- **Framework:** React 18 + Vite
- **UI:** PrimeReact + PrimeFlex
- **Estado global:** Zustand (persistido en localStorage)
- **HTTP Client:** Axios (con interceptores JWT)
- **Formularios:** react-hook-form
- **Routing:** React Router v6

### Infraestructura
- **Base de datos:** PostgreSQL 16
- **Contenedores:** Docker + Docker Compose

---

## Arquitectura Hexagonal (Backend)

```
com.icube.backend
├── domain/
│   ├── model/          ← Entidades de dominio puras (sin Spring/JPA)
│   └── port/
│       ├── in/         ← Casos de uso (interfaces que implementan los Services)
│       └── out/        ← Puertos de salida (interfaces que implementan los Adapters)
├── application/
│   └── service/        ← Implementación de los casos de uso
└── infrastructure/
    ├── adapters/
    │   ├── in/web/     ← Controllers REST (base URL: /api/v1)
    │   └── out/persistence/ ← Entidades JPA + Adapters + Repositorios JPA
    └── config/         ← Seguridad JWT, Swagger, Async
```

---

## Estructura del Proyecto

```
workspace/
├── backend/                          # Spring Boot (Java 21)
│   ├── src/main/java/com/icube/backend/
│   │   ├── domain/model/             # User, Role, ConfiguracionTipo, ConfiguracionCab,
│   │   │                             # ConfiguracionDet, AuditLog, MasterType, MasterValue,
│   │   │                             # DocumentCab, DocumentDet
│   │   ├── domain/port/in/           # UserUseCase, AuthUseCase, ConfiguracionTipoUseCase,
│   │   │                             # MasterTypeUseCase
│   │   ├── domain/port/out/          # UserRepository, RoleRepository, AuditLogRepository,
│   │   │                             # MasterTypeRepository, MasterValueRepository
│   │   ├── application/service/      # UserService, AuthService, AuditService, MasterService
│   │   └── infrastructure/
│   │       ├── adapters/in/web/      # AuthController, UserController, MasterController,
│   │       │                         # GlobalExceptionHandler
│   │       ├── adapters/out/persistence/ # Entities + Adapters + JPA Repositories
│   │       └── config/               # SecurityConfig, JwtService, JwtAuthenticationFilter,
│   │                                 # SwaggerConfig, AsyncConfig
│   └── src/main/resources/
│       ├── application.yml
│       └── db/migration/V1__init_schema.sql
│
├── frontend/                         # React + Vite + TypeScript
│   └── src/
│       ├── pages/                    # LoginPage, RegisterPage, DashboardPage, MaestrosPage
│       │   └── admin/               # UsersPage
│       ├── components/               # Layout, Navbar, Sidebar, ProtectedRoute
│       ├── hooks/                    # useAuth, useMaestros, useUsers, useCurrentUser
│       ├── services/                 # api.ts, authService, userService, masterService
│       └── store/                    # authStore (Zustand)
│
└── docker-compose.yml                # PostgreSQL + Backend + Frontend
```

---

## Esquema de Base de Datos (Flyway V1)

| Tabla | Descripción |
|-------|-------------|
| `configuracion_tipo` | Familias de formularios (FORMULARIO_OPERATIVO, etc.) |
| `configuracion_cab` | Definición de formularios/documentos |
| `configuracion_det` | Campos/secciones con árbol padre-hijo, `parametro` JSON |
| `users` | Usuarios del sistema |
| `rol` | Roles (ADMIN, OPERATOR, GUEST) |
| `user_rol` | Relación N:M usuarios-roles |
| `audit_logs` | Trazabilidad de todas las acciones |
| `master_types` | Tipos de catálogos (NAVIERAS, CLIENTES, etc.) |
| `master_values` | Valores de catálogos con `extra_data` JSON |
| `documents_cab` | Instancias de documentos completados |
| `documents_det` | Respuestas de campos en documentos |
| `document_links` | Herencia/flujo entre documentos |

---

## Endpoints REST (Base: /api/v1)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | /auth/login | Login → retorna JWT |
| POST | /auth/register | Registro de usuario |
| GET | /users/me | Perfil del usuario autenticado |
| GET | /users | Listar usuarios (ADMIN) |
| POST | /users/{id}/roles | Asignar rol (ADMIN) |
| GET | /maestros/tipos | Listar tipos maestros |
| POST | /maestros/tipos | Crear tipo maestro |
| GET | /maestros/tipos/{id}/valores | Valores de un tipo |
| POST | /maestros/tipos/{id}/valores | Agregar valor |

Swagger UI: `http://localhost:8080/api/v1/swagger-ui.html`

---

## Ejecución

### Con Docker Compose
```bash
docker-compose up --build
```

### Desarrollo local
```bash
# Backend (requiere PostgreSQL corriendo)
cd backend && mvn spring-boot:run

# Frontend
cd frontend && npm install && npm run dev
```

---

## Variables de Entorno

| Variable | Default | Descripción |
|----------|---------|-------------|
| `SPRING_DATASOURCE_URL` | `jdbc:postgresql://localhost:5432/icube_db` | URL de BD |
| `SPRING_DATASOURCE_USERNAME` | `user` | Usuario BD |
| `SPRING_DATASOURCE_PASSWORD` | `password` | Contraseña BD |
| `JWT_SECRET` | (inseguro) | Clave secreta JWT — **cambiar en producción** |
| `JWT_EXPIRATION` | `86400000` | Expiración token (ms) |

---

## Roadmap

- **Fase 1 ✅** Autenticación JWT + Roles + Usuarios
- **Fase 2 🔲** Motor de formularios dinámicos (ConfiguracionDet → JSON parametro)
- **Fase 3 🔲** Documentos transaccionales + herencia (document_links)
- **Fase 4 🔲** Multi-tenancy (x-company-id header)
- **Fase 5 🔲** Recuperación de contraseña (SendGrid/Gmail)
- **Fase 6 🔲** Almacenamiento GCP (imágenes de usuarios/empresas)
- **Fase 7 🔲** Permisos dinámicos por módulo
