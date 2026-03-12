-- ==========================================================
-- ECUALOG - ESQUEMA COMPLETO v1
-- ==========================================================

-- ==========================================================
-- 1. ESQUEMA DE CONFIGURACIÓN (BASE DEL SISTEMA)
-- ==========================================================

CREATE TABLE configuracion_tipo (
    configuracion_tipo_id BIGSERIAL PRIMARY KEY,
    codigo               VARCHAR(100) UNIQUE NOT NULL,
    nombre               VARCHAR(100) NOT NULL,
    estado               VARCHAR(50)  DEFAULT 'ACTIVE',
    activo               BOOLEAN      DEFAULT TRUE,
    created_at           TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
    updated_at           TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE configuracion_cab (
    configuracion_cab_id  BIGSERIAL PRIMARY KEY,
    configuracion_tipo_id BIGINT REFERENCES configuracion_tipo(configuracion_tipo_id) ON DELETE RESTRICT,
    codigo                VARCHAR(100) UNIQUE NOT NULL,
    nombre                VARCHAR(100) NOT NULL,
    parametro             VARCHAR(1000),
    estado                VARCHAR(50)  DEFAULT 'ACTIVE',
    activo                BOOLEAN      DEFAULT TRUE,
    created_at            TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
    updated_at            TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE configuracion_det (
    configuracion_det_id        BIGSERIAL PRIMARY KEY,
    padre_configuracion_det_id  BIGINT REFERENCES configuracion_det(configuracion_det_id),
    configuracion_cab_id        BIGINT REFERENCES configuracion_cab(configuracion_cab_id) ON DELETE CASCADE,
    codigo                      VARCHAR(100) UNIQUE NOT NULL,
    nombre                      VARCHAR(100) NOT NULL,
    parametro                   VARCHAR(5000),
    orden                       INTEGER DEFAULT 0,
    estado                      VARCHAR(50) DEFAULT 'ACTIVE',
    activo                      BOOLEAN DEFAULT TRUE,
    created_at                  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at                  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================================
-- 2. ESQUEMA DE USUARIOS Y ROLES
-- ==========================================================

CREATE TABLE users (
    user_id    BIGSERIAL PRIMARY KEY,
    username   VARCHAR(50)  UNIQUE NOT NULL,
    email      VARCHAR(100) UNIQUE NOT NULL,
    password   VARCHAR(255) NOT NULL,
    full_name  VARCHAR(150),
    status     VARCHAR(50)  DEFAULT 'ACTIVE',
    is_active  BOOLEAN      DEFAULT TRUE,
    created_at TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE rol (
    role_id     BIGSERIAL PRIMARY KEY,
    name        VARCHAR(50) UNIQUE NOT NULL,
    description VARCHAR(255),
    status      VARCHAR(50) DEFAULT 'ACTIVE',
    is_active   BOOLEAN     DEFAULT TRUE,
    created_at  TIMESTAMP   DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE user_rol (
    user_id BIGINT REFERENCES users(user_id)  ON DELETE CASCADE,
    role_id BIGINT REFERENCES rol(role_id)    ON DELETE CASCADE,
    PRIMARY KEY (user_id, role_id)
);

-- ==========================================================
-- 3. AUDITORÍA
-- ==========================================================

CREATE TABLE audit_logs (
    log_id             BIGSERIAL PRIMARY KEY,
    user_id            BIGINT    REFERENCES users(user_id),
    action             VARCHAR(50)  NOT NULL,
    affected_table     VARCHAR(100),
    affected_record_id BIGINT,
    old_value          TEXT,
    new_value          TEXT,
    ip_address         VARCHAR(45),
    created_at         TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================================
-- 4. MAESTROS CENTRALIZADOS
-- ==========================================================

CREATE TABLE master_types (
    master_type_id BIGSERIAL PRIMARY KEY,
    code           VARCHAR(100) UNIQUE NOT NULL,
    name           VARCHAR(100) NOT NULL,
    description    VARCHAR(255),
    is_active      BOOLEAN DEFAULT TRUE,
    created_at     TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE master_values (
    master_value_id BIGSERIAL PRIMARY KEY,
    master_type_id  BIGINT REFERENCES master_types(master_type_id) ON DELETE CASCADE,
    code            VARCHAR(50),
    value           VARCHAR(255) NOT NULL,
    extra_data      TEXT,
    is_active       BOOLEAN   DEFAULT TRUE,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================================
-- 5. DOCUMENTOS TRANSACCIONALES
-- ==========================================================

CREATE TABLE documents_cab (
    document_id          BIGSERIAL PRIMARY KEY,
    configuracion_cab_id BIGINT REFERENCES configuracion_cab(configuracion_cab_id),
    user_id              BIGINT REFERENCES users(user_id),
    status               VARCHAR(50) DEFAULT 'DRAFT',
    created_at           TIMESTAMP   DEFAULT CURRENT_TIMESTAMP,
    updated_at           TIMESTAMP   DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE documents_det (
    detail_id            BIGSERIAL PRIMARY KEY,
    document_id          BIGINT REFERENCES documents_cab(document_id) ON DELETE CASCADE,
    configuracion_det_id BIGINT REFERENCES configuracion_det(configuracion_det_id),
    value                TEXT,
    created_at           TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE document_links (
    link_id            BIGSERIAL PRIMARY KEY,
    parent_document_id BIGINT REFERENCES documents_cab(document_id) ON DELETE CASCADE,
    child_document_id  BIGINT REFERENCES documents_cab(document_id) ON DELETE CASCADE,
    link_type          VARCHAR(50),
    created_at         TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================================
-- 6. INDICES
-- ==========================================================

CREATE INDEX idx_users_username   ON users(username);
CREATE INDEX idx_users_email      ON users(email);
CREATE INDEX idx_users_is_active  ON users(is_active);
CREATE INDEX idx_rol_name         ON rol(name);
CREATE INDEX idx_audit_user       ON audit_logs(user_id);
CREATE INDEX idx_audit_table      ON audit_logs(affected_table);
CREATE INDEX idx_config_cab_tipo  ON configuracion_cab(configuracion_tipo_id);
CREATE INDEX idx_config_det_cab   ON configuracion_det(configuracion_cab_id);
CREATE INDEX idx_config_det_padre ON configuracion_det(padre_configuracion_det_id);
CREATE INDEX idx_mv_type          ON master_values(master_type_id);
CREATE INDEX idx_doc_det_doc      ON documents_det(document_id);
CREATE INDEX idx_doc_links_parent ON document_links(parent_document_id);
CREATE INDEX idx_doc_links_child  ON document_links(child_document_id);

-- ==========================================================
-- 7. DATOS INICIALES
-- ==========================================================

INSERT INTO rol (name, description) VALUES
    ('ADMIN',    'Administrador del sistema con acceso total'),
    ('OPERATOR', 'Operador con acceso a formularios operativos'),
    ('GUEST',    'Usuario de solo lectura');

INSERT INTO configuracion_tipo (codigo, nombre) VALUES
    ('FORMULARIO_OPERATIVO',     'Formularios Operativos'),
    ('FORMULARIO_ADMINISTRATIVO','Formularios Administrativos'),
    ('MAESTRO_DATOS',            'Maestros de Datos');

INSERT INTO master_types (code, name, description) VALUES
    ('NAVIERAS',      'Navieras',      'Empresas navieras'),
    ('CLIENTES',      'Clientes',      'Clientes del sistema'),
    ('CHOFERES',      'Choferes',      'Conductores registrados'),
    ('TIPOS_ESTIBA',  'Tipos de Estiba','Tipos de estiba'),
    ('PUERTOS',       'Puertos',       'Puertos de embarque y destino');
