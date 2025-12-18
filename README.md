# 📱 Bacan City - Laravel + Ionic

Aplicación móvil para gestión de arriendos, productos, transporte y servicios usando Laravel (backend) e Ionic (frontend).

---

##  Requisitos Previos

- PHP >= 8.2
- Composer
- Node.js >= 18
- MySQL >= 8.0
- Git

---

##  Instalación

### 1. Clonar el repositorio

```bash
git clone <tu-repo-url>
cd BacanCity-Laravel-Ionic
```

### 2. Backend (Laravel)

```bash
cd backend-laravel

# Instalar dependencias
composer install

# Copiar archivo de configuración
copy .env.example .env

# Generar clave de aplicación
php artisan key:generate

# Configurar base de datos en .env
#DB_CONNECTION=mysql
#DB_HOST=127.0.0.1
#DB_PORT=3306
#DB_DATABASE=bacan_city
#DB_USERNAME=root
#DB_PASSWORD=123456

#SESSION_DRIVER=file
#SESSION_LIFETIME=120
#SESSION_ENCRYPT=false
#SESSION_PATH=/
#SESSION_DOMAIN=null
```

### 3. Base de Datos

**En MySQL Workbench o desde terminal:**

```sql
CREATE DATABASE bacan_city;
```

**Ejecutar migraciones y seeders:**

```bash
php artisan migrate:fresh
```

**Luego ejecutar el script SQL:**
- Abrir `bacan_city_database.sql` en MySQL Workbench
- Ejecutar el script completo

### 4. Frontend (Ionic)

```bash
cd frontend-ionic

# Instalar dependencias
npm install
```

---

## ▶️ Ejecutar el Proyecto

**Terminal 1 - Backend:**
```bash
cd backend-laravel
php artisan serve
```

**Terminal 2 - Frontend:**
```bash
cd frontend-ionic
ionic serve
```

### URLs:
- **Backend API:** http://localhost:8000
- **Frontend App:** http://localhost:8100

---

##  Pruebas

**Usuario de prueba:**
- Email: `jenn@bacan.com`
- Password: `password123`

**Endpoint de prueba:**
```
GET http://localhost:8000/api/ping
```

---

## Acceso desde Móvil

**Backend:**
```bash
php artisan serve --host=0.0.0.0 --port=8000
```

**Frontend:**
```bash
ionic serve --external
```

Actualizar `frontend-ionic/src/environments/environment.ts`:
```typescript
apiUrl: 'http://TU_IP:8000/api'
```

##  Stack Tecnológico

**Backend:**
- Laravel 11
- Laravel Sanctum (Auth)
- MySQL

**Frontend:**
- Ionic 8
- Angular 18
- TypeScript

---

##  Autores

Proyecto desarrollado Jeen y Adomis.
