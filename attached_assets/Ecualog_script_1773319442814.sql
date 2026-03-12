-- ==========================================================
-- 1. ESQUEMA DE CONFIGURACIÓN (BASE DEL SISTEMA)
-- ==========================================================

CREATE TABLE configuracion_tipo (
    configuracion_tipo_id BIGSERIAL PRIMARY KEY,
    codigo VARCHAR(100) UNIQUE,
    nombre VARCHAR(100),
    estado VARCHAR(50),
    activo BOOLEAN DEFAULT TRUE
);

CREATE TABLE configuracion_cab (
    configuracion_cab_id BIGSERIAL PRIMARY KEY,
    configuracion_tipo_id BIGINT REFERENCES configuracion_tipo(configuracion_tipo_id),
    codigo VARCHAR(100) UNIQUE,
    nombre VARCHAR(100),
    parametro VARCHAR(1000),
    estado VARCHAR(50),
    activo BOOLEAN DEFAULT TRUE
);

CREATE TABLE configuracion_det (
    configuracion_det_id BIGSERIAL PRIMARY KEY,
    padre_configuracion_det_id BIGINT REFERENCES configuracion_det(configuracion_det_id),
    configuracion_cab_id BIGINT REFERENCES configuracion_cab(configuracion_cab_id),
    codigo VARCHAR(100) UNIQUE,
    nombre VARCHAR(100),
    parametro VARCHAR(5000),
    estado VARCHAR(50),
    activo BOOLEAN DEFAULT TRUE
);



-- ==========================================================
-- 2. ESQUEMA DE USUARIOS 
-- ==========================================================
CREATE TABLE users (
    user_id BIGSERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL, -- VARCHAR(255) is vital to store the BCrypt hash
    full_name VARCHAR(150),
    status VARCHAR(50) DEFAULT 'ACTIVE',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for system roles (e.g., ADMIN, OPERATOR, GUEST)
CREATE TABLE rol (
    role_id BIGSERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL, 
    description VARCHAR(255),
    status VARCHAR(50) DEFAULT 'ACTIVE',
    is_active BOOLEAN DEFAULT TRUE
);

-- Many-to-Many intermediate table in case a user has more than one role
CREATE TABLE user_rol (
    user_id BIGINT REFERENCES users(user_id) ON DELETE CASCADE,
    rol_id BIGINT REFERENCES roles(role_id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, role_id)
);



-- ==========================================================
-- 3. ESQUEMA DE AUDITORIA (BASE DEL SISTEMA)
-- ==========================================================

CREATE TABLE audit_logs (
    log_id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL, -- Hint: Add 'REFERENCES users(user_id)' here if you want to enforce the Foreign Key we discussed!
    action VARCHAR(50) NOT NULL, -- e.g., INSERT, UPDATE, DELETE
    affected_table VARCHAR(100), -- e.g., configuration_det, shipment_order_data
    affected_record_id BIGINT,
    old_value TEXT,
    new_value TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);



/* ======================================================================
   FASE 4: DATOS TRANSACCIONALES Y MAESTROS (XASS + ECUALOG)
   ====================================================================== */

-- 4.1. Maestros Centralizados (Reemplaza a los "Maestros XASS" y "Maestros ECUALOG")
CREATE TABLE master_types (
    master_type_id BIGSERIAL PRIMARY KEY,
    code VARCHAR(100) UNIQUE NOT NULL, -- Ej: 'NAVIERAS', 'CLIENTES'
    name VARCHAR(100) NOT NULL,
    description VARCHAR(255)
);

CREATE TABLE master_values (
    master_value_id BIGSERIAL PRIMARY KEY,
    master_type_id BIGINT REFERENCES master_types(master_type_id) ON DELETE CASCADE,
    code VARCHAR(50),
    value VARCHAR(255) NOT NULL, -- Ej: 'Maersk'
    extra_data TEXT, -- JSON para metadatos extra (RUC, teléfono, etc.)
    is_active BOOLEAN DEFAULT TRUE
);

-- 4.2. Instancias de Documentos Llenados
CREATE TABLE documents_cab (
    document_id BIGSERIAL PRIMARY KEY,
    config_header_id BIGINT REFERENCES configuration_headers(config_header_id), -- Sabe qué plantilla es
    user_id BIGINT REFERENCES users(user_id), -- Sabe quién lo creó
    status VARCHAR(50) DEFAULT 'DRAFT',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE documents_det (
    detail_id BIGSERIAL PRIMARY KEY,
    document_id BIGINT REFERENCES documents_cab(document_id) ON DELETE CASCADE,
    config_detail_id BIGINT REFERENCES configuration_details(config_detail_id), -- Sabe a qué input corresponde
    value TEXT, -- El valor ingresado o el ID del maestro (master_value_id)
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4.3. Herencia de Flujos (Los Referenciados color Cian)
CREATE TABLE document_links (
    link_id BIGSERIAL PRIMARY KEY,
    parent_document_id BIGINT REFERENCES documents_cab(document_id) ON DELETE CASCADE, -- Ej: Orden de Corte
    child_document_id BIGINT REFERENCES documents_cab(document_id) ON DELETE CASCADE,  -- Ej: Orden de Viaje
    link_type VARCHAR(50), -- Ej: 'HEREDA_DE'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
