-- Insertar 5 arriendos de ejemplo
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
