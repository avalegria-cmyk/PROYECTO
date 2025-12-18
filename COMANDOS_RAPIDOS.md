# ⚡ Comandos Rápidos - Bacan City

## 🚀 Para tu compañera (Primera vez)

### 1. Instalar Dependencias

```bash
# Backend Laravel
cd BacanCity-Laravel-Ionic/backend-laravel
composer install
php artisan key:generate

# Frontend Ionic (en otra terminal)
cd BacanCity-Laravel-Ionic/frontend-ionic
npm install
```

### 2. Configurar Base de Datos

1. Crear BD en MySQL Workbench:
```sql
CREATE DATABASE bacan_city;
```

2. Ejecutar script SQL completo:
   - Abrir `bacan_city_database.sql` en MySQL Workbench
   - Ejecutar todo (⚡ Execute)

3. Actualizar `.env` en `backend-laravel/`:
```env
DB_PASSWORD=su_password_de_mysql
```

---

## ▶️ Ejecutar el Proyecto (Cada vez)

### Terminal 1 - Backend Laravel (Solo local):
```bash
cd BacanCity-Laravel-Ionic/backend-laravel
php artisan serve
```

### Terminal 1 - Backend Laravel (Con acceso desde móvil):
```bash
cd BacanCity-Laravel-Ionic/backend-laravel
php artisan serve --host=0.0.0.0 --port=8000
```

### Terminal 2 - Frontend Ionic (Solo local):
```bash
cd BacanCity-Laravel-Ionic/frontend-ionic
ionic serve
```

### Terminal 2 - Frontend Ionic (Con acceso desde móvil):
```bash
cd BacanCity-Laravel-Ionic/frontend-ionic
ionic serve --external
```

---

## 📱 URLs para Probar

- **Backend API:** http://localhost:8000/api/ping
- **Frontend App:** http://localhost:8100
- **Login de prueba:** 
  - Email: `jenn@bacan.com`
  - Password: `password123`

---

## 🐛 Si hay Problemas

```bash
# Limpiar cachés de Laravel
cd backend-laravel
php artisan config:clear
php artisan cache:clear

# Recrear Base de Datos
php artisan migrate:fresh
# Luego ejecutar SQL nuevamente en MySQL Workbench
```

---

## 📦 Qué Archivos Compartir

Comprime la carpeta completa:
```
BacanCity-Laravel-Ionic/
```

**NO incluir:**
- `backend-laravel/vendor/` (se genera con composer install)
- `frontend-ionic/node_modules/` (se genera con npm install)

Opcional: Puedes borrar esas carpetas antes de comprimir para que pese menos.

---

## ✅ Checklist para ella

- [ ] Instalar PHP, Composer, Node.js, MySQL
- [ ] Crear base de datos `bacan_city`
- [ ] Ejecutar script SQL
- [ ] `composer install` en backend
- [ ] `npm install` en frontend
- [ ] Configurar `.env` con su password de MySQL
- [ ] `php artisan serve` en Terminal 1
- [ ] `ionic serve` en Terminal 2
- [ ] Probar login en http://localhost:8100

---

¡Eso es todo! Con esto debería funcionar perfectamente. 🚀
