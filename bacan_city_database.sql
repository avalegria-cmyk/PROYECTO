-- ============================================
-- SCRIPT SQL PARA BACAN CITY
-- Base de Datos: MySQL
-- Credenciales: root / 123456
-- ============================================

-- Crear base de datos
DROP DATABASE IF EXISTS bacan_city;
CREATE DATABASE bacan_city CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE bacan_city;

-- ============================================
-- TABLA: usuarios
-- RF01, RF02, RF03: Autenticación y perfiles de usuario
-- ============================================
CREATE TABLE usuarios (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    email_verified_at TIMESTAMP NULL,
    password VARCHAR(255) NOT NULL,
    google_id VARCHAR(255) NULL UNIQUE,
    foto_perfil VARCHAR(255) NULL,
    telefono VARCHAR(20) NULL,
    remember_token VARCHAR(100) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================
-- TABLA: negocios
-- RF04: Perfiles de negocios
-- ============================================
CREATE TABLE negocios (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    descripcion TEXT NULL,
    foto_perfil VARCHAR(255) NULL,
    categoria ENUM('combox', 'goodtogo', 'restaurante', 'tienda', 'fiesta') NOT NULL,
    telefono VARCHAR(20) NULL,
    email VARCHAR(255) NULL,
    direccion TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================
-- TABLA: tarjetas
-- RF05: Sistema de tarjetas virtuales
-- ============================================
CREATE TABLE tarjetas (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    usuario_id BIGINT UNSIGNED NOT NULL,
    numero_tarjeta VARCHAR(19) UNIQUE NOT NULL,
    nombre_tarjeta VARCHAR(100) NOT NULL,
    saldo_coins DECIMAL(10, 2) DEFAULT 0.00,
    activa BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================
-- TABLA: transacciones
-- RF06: Historial de transacciones
-- ============================================
CREATE TABLE transacciones (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    tarjeta_id BIGINT UNSIGNED NOT NULL,
    tipo ENUM('recarga', 'pago', 'transferencia') NOT NULL,
    monto DECIMAL(10, 2) NOT NULL,
    descripcion TEXT NULL,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (tarjeta_id) REFERENCES tarjetas(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================
-- TABLA: arriendos
-- RF07, RF08, RF09, RF10: Módulo de arriendos
-- ============================================
CREATE TABLE arriendos (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    descripcion TEXT NULL,
    precio_mensual DECIMAL(10, 2) NOT NULL,
    capacidad INT NOT NULL DEFAULT 1,
    categoria ENUM('cuarto', 'departamento', 'casa', 'estudio', 'residencia') NOT NULL,
    direccion TEXT NOT NULL,
    sector VARCHAR(255) NULL,
    latitud DECIMAL(10, 7) NULL,
    longitud DECIMAL(10, 7) NULL,
    servicios_basicos BOOLEAN DEFAULT FALSE,
    wifi BOOLEAN DEFAULT FALSE,
    caracteristicas JSON NULL COMMENT 'Adicionales como patio, garaje, etc.',
    valoracion DECIMAL(2, 1) DEFAULT 0.0,
    destacado BOOLEAN DEFAULT FALSE,
    contacto_nombre VARCHAR(255) NULL,
    contacto_telefono VARCHAR(20) NULL,
    contacto_email VARCHAR(255) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================
-- TABLA: fotos_arriendos
-- Múltiples fotos por arriendo
-- ============================================
CREATE TABLE fotos_arriendos (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    arriendo_id BIGINT UNSIGNED NOT NULL,
    url VARCHAR(500) NOT NULL,
    orden INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (arriendo_id) REFERENCES arriendos(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================
-- TABLA: transportistas
-- RF11, RF12: Módulo de transporte
-- ============================================
CREATE TABLE transportistas (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    telefono VARCHAR(20) NOT NULL,
    foto_perfil VARCHAR(255) NULL,
    tipo_vehiculo ENUM('moto', 'auto', 'camioneta', 'bicicleta') NOT NULL,
    placa VARCHAR(20) NOT NULL UNIQUE,
    descripcion_vehiculo TEXT NULL,
    valoracion DECIMAL(2, 1) DEFAULT 0.0,
    disponible BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================
-- TABLA: viajes
-- RF13, RF14, RF15, RF16: Gestión de carreras
-- ============================================
CREATE TABLE viajes (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    usuario_id BIGINT UNSIGNED NOT NULL,
    transportista_id BIGINT UNSIGNED NOT NULL,
    origen VARCHAR(500) NOT NULL,
    destino VARCHAR(500) NOT NULL,
    precio DECIMAL(10, 2) NOT NULL,
    metodo_pago ENUM('efectivo', 'coins') NOT NULL,
    tarjeta_id BIGINT UNSIGNED NULL COMMENT 'Si paga con coins',
    estado ENUM('pendiente', 'aceptado', 'en_camino', 'ya_llegue', 'completado', 'cancelado') DEFAULT 'pendiente',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    FOREIGN KEY (transportista_id) REFERENCES transportistas(id) ON DELETE CASCADE,
    FOREIGN KEY (tarjeta_id) REFERENCES tarjetas(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ============================================
-- TABLA: productos
-- RF17, RF18, RF19, RF20: Módulo de productos
-- ============================================
CREATE TABLE productos (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    negocio_id BIGINT UNSIGNED NOT NULL,
    nombre VARCHAR(255) NOT NULL,
    descripcion TEXT NULL,
    precio DECIMAL(10, 2) NOT NULL,
    categoria ENUM('combox', 'goodtogo', 'restaurante', 'tienda', 'fiesta') NOT NULL,
    stock INT DEFAULT 0,
    valoracion DECIMAL(2, 1) DEFAULT 0.0,
    destacado BOOLEAN DEFAULT FALSE,
    disponible BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (negocio_id) REFERENCES negocios(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================
-- TABLA: fotos_productos
-- Múltiples fotos por producto
-- ============================================
CREATE TABLE fotos_productos (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    producto_id BIGINT UNSIGNED NOT NULL,
    url VARCHAR(500) NOT NULL,
    orden INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================
-- TABLA: carritos
-- RF21: Carrito de compras
-- ============================================
CREATE TABLE carritos (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    usuario_id BIGINT UNSIGNED NOT NULL,
    producto_id BIGINT UNSIGNED NOT NULL,
    cantidad INT NOT NULL DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_product (usuario_id, producto_id)
) ENGINE=InnoDB;

-- ============================================
-- TABLA: pedidos
-- RF21, RF22, RF23: Gestión de pedidos
-- ============================================
CREATE TABLE pedidos (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    usuario_id BIGINT UNSIGNED NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    metodo_pago ENUM('efectivo', 'coins', 'tarjeta') NOT NULL,
    tarjeta_id BIGINT UNSIGNED NULL COMMENT 'Si paga con tarjeta',
    estado ENUM('en_preparacion', 'enviado', 'en_camino', 'entregado', 'cancelado') DEFAULT 'en_preparacion',
    direccion_entrega TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    FOREIGN KEY (tarjeta_id) REFERENCES tarjetas(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ============================================
-- TABLA: detalle_pedidos
-- Productos incluidos en cada pedido
-- ============================================
CREATE TABLE detalle_pedidos (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    pedido_id BIGINT UNSIGNED NOT NULL,
    producto_id BIGINT UNSIGNED NOT NULL,
    cantidad INT NOT NULL,
    precio_unitario DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (pedido_id) REFERENCES pedidos(id) ON DELETE CASCADE,
    FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================
-- TABLA: resenas (Polimórfica)
-- RF03, RF09: Sistema de reseñas para arriendos, productos y transportistas
-- ============================================
CREATE TABLE resenas (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    usuario_id BIGINT UNSIGNED NOT NULL,
    reviewable_id BIGINT UNSIGNED NOT NULL COMMENT 'ID del elemento reseñado',
    reviewable_type VARCHAR(50) NOT NULL COMMENT 'Arriendo, Producto, Transportista',
    calificacion INT NOT NULL CHECK (calificacion BETWEEN 1 AND 5),
    comentario TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    INDEX idx_reviewable (reviewable_id, reviewable_type)
) ENGINE=InnoDB;

-- ============================================
-- TABLA: favoritos (Polimórfica)
-- RF03: Lugares favoritos de usuarios
-- ============================================
CREATE TABLE favoritos (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    usuario_id BIGINT UNSIGNED NOT NULL,
    favoritable_id BIGINT UNSIGNED NOT NULL COMMENT 'ID del elemento favorito',
    favoritable_type VARCHAR(50) NOT NULL COMMENT 'Arriendo, Producto',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_favorite (usuario_id, favoritable_id, favoritable_type),
    INDEX idx_favoritable (favoritable_id, favoritable_type)
) ENGINE=InnoDB;

-- ============================================
-- ÍNDICES ADICIONALES PARA OPTIMIZACIÓN
-- ============================================
CREATE INDEX idx_arriendos_categoria ON arriendos(categoria);
CREATE INDEX idx_arriendos_precio ON arriendos(precio_mensual);
CREATE INDEX idx_productos_categoria ON productos(categoria);
CREATE INDEX idx_productos_precio ON productos(precio);
CREATE INDEX idx_transacciones_fecha ON transacciones(fecha);
CREATE INDEX idx_viajes_estado ON viajes(estado);
CREATE INDEX idx_pedidos_estado ON pedidos(estado);

-- ============================================
-- DATOS DE PRUEBA (SEEDERS)
-- ============================================

-- Insertar usuarios de prueba
INSERT INTO usuarios (nombre, email, password, foto_perfil, telefono) VALUES
('Jenn Martinez', 'jenn@bacan.com', '$2y$12$LQv3c1yyclosKZvXlGpXqucvKtmvwKmQVJvwBcaeFAhPYl.k1nYC6', NULL, '0999123456'),
('Carlos Rodríguez', 'carlos@bacan.com', '$2y$12$LQv3c1yyclosKZvXlGpXqucvKtmvwKmQVJvwBcaeFAhPYl.k1nYC6', NULL, '0999234567'),
('Ana Silva', 'ana@bacan.com', '$2y$12$LQv3c1yyclosKZvXlGpXqucvKtmvwKmQVJvwBcaeFAhPYl.k1nYC6', NULL, '0999345678');
-- Password para todos: password123

-- Insertar negocios
INSERT INTO negocios (nombre, descripcion, categoria, telefono, email) VALUES
('Restaurante El Sabor', 'Comida tradicional ecuatoriana', 'restaurante', '023456789', 'sabor@restaurant.com'),
('Supermercado La Esquina', 'Productos de primera necesidad', 'tienda', '023456790', 'esquina@tienda.com'),
('Catering Eventos Pro', 'Servicio de catering para fiestas', 'fiesta', '023456791', 'eventos@pro.com');

-- Insertar tarjetas
INSERT INTO tarjetas (usuario_id, numero_tarjeta, nombre_tarjeta, saldo_coins) VALUES
(1, '4532-1234-5678-9010', 'Mi Tarjeta Principal', 150.00),
(1, '4532-9876-5432-1098', 'Tarjeta Secundaria', 50.00),
(2, '4532-1111-2222-3333', 'Tarjeta Carlos', 200.00);

-- Insertar arriendos
INSERT INTO arriendos (titulo, descripcion, precio_mensual, capacidad, categoria, direccion, sector, latitud, longitud, servicios_basicos, wifi, caracteristicas, valoracion, destacado, contacto_nombre, contacto_telefono) VALUES
('Casa de 2 cuartos', 'Hermosa casa familiar con 2 dormitorios y sala amplia', 250.00, 4, 'casa', 'Av. Principal #123, Santo Domingo', 'Barrio Brayan', -0.250000, -79.175000, TRUE, TRUE, '["patio", "garaje"]', 4.5, TRUE, 'Pedro López', '0999111222'),
('Departamento moderno', 'Departamento completamente amoblado en el centro', 300.00, 2, 'departamento', 'Calle Quito #456', 'Centro', -0.251000, -79.176000, TRUE, TRUE, '["balcón"]', 4.8, TRUE, 'María García', '0999333444'),
('Cuarto individual', 'Cuarto cómodo cerca de la universidad', 80.00, 1, 'cuarto', 'Sector Universitario #789', 'Luz de América', -0.252000, -79.177000, TRUE, TRUE, '[]', 4.2, FALSE, 'Juan Pérez', '0999555666');

-- Insertar fotos de arriendos
INSERT INTO fotos_arriendos (arriendo_id, url, orden) VALUES
(1, 'uploads/arriendos/casa1_1.jpg', 1),
(1, 'uploads/arriendos/casa1_2.jpg', 2),
(1, 'uploads/arriendos/casa1_3.jpg', 3),
(2, 'uploads/arriendos/depto1_1.jpg', 1),
(2, 'uploads/arriendos/depto1_2.jpg', 2),
(3, 'uploads/arriendos/cuarto1_1.jpg', 1);

-- Insertar transportistas
INSERT INTO transportistas (nombre, telefono, tipo_vehiculo, placa, descripcion_vehiculo, valoracion, disponible) VALUES
('Roberto Taxi', '0999777888', 'auto', 'ABC-1234', 'Chevrolet Aveo 2020 - Aire acondicionado', 4.7, TRUE),
('Móvil Express', '0999888999', 'moto', 'XYZ-5678', 'Honda CBR - Entregas rápidas', 4.5, TRUE),
('Transporte Seguro', '0999000111', 'camioneta', 'DEF-9012', 'Toyota Hilux - Para mudanzas', 4.9, TRUE);

-- Insertar productos
INSERT INTO productos (negocio_id, nombre, descripcion, precio, categoria, stock, valoracion, destacado) VALUES
(1, 'Combo Familiar', 'Pollo frito + papas + ensalada para 4 personas', 15.99, 'combox', 50, 4.6, TRUE),
(1, 'Bandeja Paisa', 'Plato tradicional colombiano', 8.50, 'restaurante', 30, 4.8, TRUE),
(2, 'Canasta Básica', 'Productos de primera necesidad', 25.00, 'tienda', 100, 4.3, FALSE),
(3, 'Paquete Fiesta 20 personas', 'Incluye comida, bebidas y decoración', 150.00, 'fiesta', 10, 4.9, TRUE);

-- Insertar fotos de productos
INSERT INTO fotos_productos (producto_id, url, orden) VALUES
(1, 'uploads/productos/combo1.jpg', 1),
(2, 'uploads/productos/bandeja1.jpg', 1),
(3, 'uploads/productos/canasta1.jpg', 1),
(4, 'uploads/productos/fiesta1.jpg', 1);

-- Insertar reseñas
INSERT INTO resenas (usuario_id, reviewable_id, reviewable_type, calificacion, comentario) VALUES
(1, 1, 'Arriendo', 5, 'Excelente casa, muy cómoda y el propietario muy amable'),
(2, 1, 'Arriendo', 4, 'Buena ubicación, solo falta mejorar el internet'),
(1, 1, 'Producto', 5, 'El combo familiar es delicioso, muy recomendado'),
(2, 1, 'Transportista', 5, 'Roberto es muy puntual y el auto está impecable');

-- Insertar favoritos
INSERT INTO favoritos (usuario_id, favoritable_id, favoritable_type) VALUES
(1, 1, 'Arriendo'),
(1, 2, 'Arriendo'),
(1, 1, 'Producto'),
(2, 1, 'Arriendo');

- Insertar 5 arriendos de ejemplo
INSERT INTO arriendos (titulo, descripcion, precio_mensual, capacidad, categoria, sector, direccion, latitud, longitud, wifi, caracteristicas, valoracion, destacado, contacto_nombre, contacto_telefono) VALUES
('Casa de 2 cuartos', 'Hermosa casa con 2 habitaciones, sala, cocina y patio. Ideal para estudiantes o parejas.', 80.00, 4, 'cuarto', 'Barrio Brayan', 'Calle Principal #123', -0.2500, -79.1700, 1, '["2 Habitaciones", "Sala amplia", "Cocina equipada", "Patio trasero"]', 4.5, TRUE, 'Pedro López', '0999111222'),

('Apartamento moderno', 'Departamento moderno en el centro de la ciudad, completamente amoblado.', 120.00, 2, 'departamento', 'Centro', 'Av. Central #456', -0.2480, -79.1680, 1, '["Amoblado", "Balcón", "Parqueadero"]', 4.8, TRUE, 'María García', '0999333444'),

('Casa espaciosa 3 cuartos', 'Casa grande con 3 habitaciones, 2 baños, garage para 2 carros.', 150.00, 6, 'casa', 'Los Pinos', 'Los Pinos Mz. 5', -0.2520, -79.1720, 1, '["3 Habitaciones", "2 Baños", "Garage", "Jardín"]', 4.7, TRUE, 'Juan Pérez', '0999555666'),

('Estudio amoblado', 'Estudio completamente equipado, perfecto para una persona.', 60.00, 1, 'estudio', 'Luz de América', 'Calle 8 #789', -0.2490, -79.1690, 1, '["Amoblado", "Cocina integrada", "Baño privado"]', 4.3, FALSE, 'Ana Silva', '0999777888'),

('Residencia estudiantil', 'Habitación individual en residencia compartida, ambiente estudiantil.', 70.00, 1, 'residencia', 'Universitario', 'Av. Universidad #234', -0.2510, -79.1710, 1, '["Habitación individual", "Baño compartido", "Cocina compartida"]', 4.2, FALSE, 'Carlos Gómez', '0999888999');

-- Insertar fotos para los arriendos (usa la columna 'url', no 'ruta_foto')
-- Los IDs son 4, 5, 6, 7, 8 porque ya existen 3 arriendos en el seeder
INSERT INTO fotos_arriendos (arriendo_id, url, orden) VALUES
-- Fotos para arriendo ID 4
(4, 'https://images.unsplash.com/photo-1568605114967-8130f3a36994', 1),
(4, 'https://plus.unsplash.com/premium_photo-1661964014750-963a28aeddea?w=500', 2),
(4, 'https://plus.unsplash.com/premium_photo-1684508638760-72ad80c0055f?w=500', 3),

-- Fotos para arriendo ID 5
(5, 'https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?w=500', 1),
(5, 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=500', 2),

-- Fotos para arriendo ID 6
(6, 'https://plus.unsplash.com/premium_photo-1689609950112-d66095626efb?w=500', 1),
(6, 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=500', 2),

-- Foto para arriendo ID 7
(7, 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500', 1),

-- Foto para arriendo ID 8
(8, 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500', 1);

-- ============================================
-- FIN DEL SCRIPT
-- ============================================

-- Verificación de tablas creadas
SELECT 'Script ejecutado correctamente' AS mensaje;
SHOW TABLES;
