# API REST - Bacan City Backend

**Base URL:** `http://localhost:8000/api`

**Autenticación:** Bearer Token (Laravel Sanctum)

Todos los endpoints protegidos requieren el header:
```
Authorization: Bearer {token}
```

---

## 📝 ENDPOINTS DISPONIBLES

### 🔐 Autenticación (RF01, RF02)

#### Registro
```http
POST /auth/register
Content-Type: application/json

{
  "nombre": "Juan Pérez",
  "email": "juan@ejemplo.com",
  "password": "password123",
  "password_confirmation": "password123",
  "telefono": "0999123456"
}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Usuario registrado exitosamente",
  "data": {
    "usuario": {...},
    "access_token": "1|token...",
    "token_type": "Bearer"
  }
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "juan@ejemplo.com",
  "password": "password123"
}
```

#### Login con Google
```http
POST /auth/login/google
Content-Type: application/json

{
  "google_token": "google_oauth_token_here"
}
```

#### Obtener Usuario Autenticado
```http
GET /user
Authorization: Bearer {token}
```

#### Logout
```http
POST /logout
Authorization: Bearer {token}
```

---

### 👤 Perfil de Usuario (RF03)

#### Ver Perfil
```http
GET /perfil
Authorization: Bearer {token}
```

#### Actualizar Perfil
```http
PUT /perfil
Authorization: Bearer {token}
Content-Type: multipart/form-data

{
  "nombre": "Juan Actualizado",
  "telefono": "0999888777",
  "foto_perfil": (file)
}
```

#### Listar Favoritos
```http
GET /perfil/favoritos
Authorization: Bearer {token}
```

#### Agregar a Favoritos
```http
POST /perfil/favoritos
Authorization: Bearer {token}
Content-Type: application/json

{
  "favoritable_id": 1,
  "favoritable_type": "Arriendo"  // o "Producto"
}
```

#### Eliminar Favorito
```http
DELETE /perfil/favoritos/{id}
Authorization: Bearer {token}
```

#### Ver Reseñas del Usuario
```http
GET /perfil/resenas
Authorization: Bearer {token}
```

---

### 💳 Tarjetas y Transacciones (RF05, RF06)

#### Listar Tarjetas
```http
GET /tarjetas
Authorization: Bearer {token}
```

#### Agregar Tarjeta
```http
POST /tarjetas
Authorization: Bearer {token}
Content-Type: application/json

{
  "numero_tarjeta": "1234-5678-9012-3456",
  "nombre_tarjeta": "Mi Tarjeta Principal"
}
```

#### Ver Detalle de Tarjeta
```http
GET /tarjetas/{id}
Authorization: Bearer {token}
```

#### Recargar Coins
```http
POST /tarjetas/{id}/recargar
Authorization: Bearer {token}
Content-Type: application/json

{
  "monto": 100.00
}
```

#### Activar/Desactivar Tarjeta
```http
PUT /tarjetas/{id}/toggle
Authorization: Bearer {token}
```

#### Historial de Transacciones
```http
GET /transacciones
GET /transacciones?fecha_inicio=2025-01-01&fecha_fin=2025-12-31
Authorization: Bearer {token}
```

---

### 🏠 Arriendos (RF07-RF10)

#### Listar Arriendos con Filtros
```http
GET /arriendos
GET /arriendos?search=casa
GET /arriendos?categoria=casa
GET /arriendos?capacidad=4
GET /arriendos?precio_min=100&precio_max=300
GET /arriendos?servicios_basicos=true&wifi=true
GET /arriendos?sector=centro
Authorization: Bearer {token}
```

**Parámetros de búsqueda:**
- `search`: texto de búsqueda
- `categoria`: cuarto, departamento, casa, estudio, residencia
- `capacidad`: número mínimo de personas
- `precio_min`, `precio_max`: rango de precio mensual
- `servicios_basicos`: true/false
- `wifi`: true/false
- `sector`: nombre del sector

#### Ver Detalle de Arriendo
```http
GET /arriendos/{id}
Authorization: Bearer {token}
```

#### Arriendos Destacados
```http
GET /arriendos/destacados
Authorization: Bearer {token}
```

#### Reseñas de Arriendo
```http
GET /arriendos/{id}/resenas
Authorization: Bearer {token}
```

#### Agregar Reseña
```http
POST /arriendos/{id}/resenas
Authorization: Bearer {token}
Content-Type: application/json

{
  "calificacion": 5,
  "comentario": "Excelente lugar!"
}
```

---

### 🚗 Transporte (RF11-RF16)

#### Listar Transportistas
```http
GET /transportistas
GET /transportistas?search=roberto
GET /transportistas?tipo=auto
GET /transportistas?disponible=true
Authorization: Bearer {token}
```

**Tipos de vehículo:** moto, auto, camioneta, bicicleta

#### Ver Transportista
```http
GET /transportistas/{id}
Authorization: Bearer {token}
```

#### Solicitar Carrera
```http
POST /viajes
Authorization: Bearer {token}
Content-Type: application/json

{
  "transportista_id": 1,
  "origen": "Av. Quito y 9 de Octubre",
  "destino": "Universidad PUCE",
  "precio": 5.50
}
```

#### Aceptar Precio y Pagar
```http
POST /viajes/{id}/aceptar-precio
Authorization: Bearer {token}
Content-Type: application/json

// Pago en efectivo
{
  "metodo_pago": "efectivo"
}

// Pago con coins
{
  "metodo_pago": "coins",
  "tarjeta_id": 1
}
```

#### Ver Estado del Viaje
```http
GET /viajes/{id}
Authorization: Bearer {token}
```

#### Actualizar Estado del Viaje
```http
PUT /viajes/{id}/estado
Authorization: Bearer {token}
Content-Type: application/json

{
  "estado": "en_camino"  // pendiente, aceptado, en_camino, ya_llegue, completado, cancelado
}
```

#### Mis Viajes
```http
GET /mis-viajes
Authorization: Bearer {token}
```

#### Agregar Reseña a Transportista
```http
POST /transportistas/{id}/resenas
Authorization: Bearer {token}
Content-Type: application/ json

{
  "calificacion": 5,
  "comentario": "Muy puntual!"
}
```

---

### 🛍️ Productos (RF17-RF20, RF04)

#### Listar Productos con Filtros
```http
GET /productos
GET /productos?search=combo
GET /productos?categoria=restaurante
GET /productos?precio_min=10&precio_max=50
Authorization: Bearer {token}
```

**Categorías:** combox, goodtogo, restaurante, tienda, fiesta

#### Ver Detalle de Producto
```http
GET /productos/{id}
Authorization: Bearer {token}
```

#### Productos Destacados
```http
GET /productos/destacados
Authorization: Bearer {token}
```

#### Reseñas de Producto
```http
GET /productos/{id}/resenas
Authorization: Bearer {token}
```

#### Agregar Reseña
```http
POST /productos/{id}/resenas
Authorization: Bearer {token}
Content-Type: application/json

{
  "calificacion": 4,
  "comentario": "Muy rico!"
}
```

#### Ver Perfil de Negocio
```http
GET /negocios/{id}
Authorization: Bearer {token}
```

---

### 🛒 Carrito y Pedidos (RF21-RF23)

#### Ver Carrito
```http
GET /carrito
Authorization: Bearer {token}
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "items": [...],
    "total": 45.50
  }
}
```

#### Agregar al Carrito
```http
POST /carrito
Authorization: Bearer {token}
Content-Type: application/json

{
  "producto_id": 1,
  "cantidad": 2
}
```

#### Actualizar Cantidad
```http
PUT /carrito/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "cantidad": 5
}
```

#### Eliminar del Carrito
```http
DELETE /carrito/{id}
Authorization: Bearer {token}
```

#### Crear Pedido (Checkout)
```http
POST /pedidos
Authorization: Bearer {token}
Content-Type: application/json

// Pago en efectivo
{
  "metodo_pago": "efectivo",
  "direccion_entrega": "Av. Principal #123"
}

// Pago con coins/tarjeta
{
  "metodo_pago": "coins",  // o "tarjeta"
  "tarjeta_id": 1,
  "direccion_entrega": "Av. Principal #123"
}
```

#### Ver Detalle de Pedido
```http
GET /pedidos/{id}
Authorization: Bearer {token}
```

#### Seguimiento de Pedido (Solo Estado)
```http
GET /pedidos/{id}/estado
Authorization: Bearer {token}
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "pedido_id": 1,
    "estado": "en_preparacion"
  }
}
```

**Estados:** en_preparacion, enviado, en_camino, entregado, cancelado

#### Mis Pedidos
```http
GET /mis-pedidos
Authorization: Bearer {token}
```

#### Actualizar Estado del Pedido
```http
PUT /pedidos/{id}/estado
Authorization: Bearer {token}
Content-Type: application/json

{
  "estado": "enviado"
}
```

---

## 🧪 Prueba Rápida

### 1. Verificar que la API esté corriendo
```http
GET /ping
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Bacan City API is running!",
  "timestamp": "2025-12-18 15:30:00"
}
```

### 2. Registrar un usuario
```http
POST /auth/register
Content-Type: application/json

{
  "nombre": "Test User",
  "email": "test@test.com",
  "password": "password123",
  "password_confirmation": "password123"
}
```

Guardar el `access_token` de la respuesta.

### 3. Obtener arriendos
```http
GET /arriendos
Authorization: Bearer {token_del_paso_2}
```

---

## 📊 Códigos de Respuesta HTTP

- `200 OK`: Solicitud exitosa
- `201 Created`: Recurso creado exitosamente
- `400 Bad Request`: Datos inválidos
- `401 Unauthorized`: No autenticado
- `403 Forbidden`: Sin permisos
- `404 Not Found`: Recurso no encontrado
- `409 Conflict`: Conflicto (ej: duplicado)
- `410 Gone`: Recurso ya no disponible
- `422 Unprocessable Entity`: Errores de validación
- `500 Internal Server Error`: Error del servidor

---

## 🔒 Notas de Seguridad

1. Todos los endpoints (excepto autenticación) requieren token
2. Los passwords se hashean con bcrypt
3. Las transacciones usan DB::beginTransaction() para atomicidad
4. Se validan todos los inputs del usuario
5. Se verifican permisos (usuario solo ve sus propios datos)

---

## 📦 Datos de Prueba en la BD

**Usuarios** (password: `password123`):
- jenn@bacan.com
- carlos@bacan.com
- ana@bacan.com

**Negocios:**
- Restaurante El Sabor
- Supermercado La Esquina
- Catering Eventos Pro

**Arriendos:** 3 propiedades con fotos

**Transportistas:** 3 conductores disponibles

**Productos:** 4 productos de diferentes categorías

**Tarjetas:** 3 tarjetas con saldo inicial
