# 📱 Guía de Instalación - Bacan City

## 📦 Requisitos Previos

Antes de empezar, asegúrate de tener instalado:

- **PHP 8.2+** (https://www.php.net/downloads)
- **Composer** (https://getcomposer.org/download/)
- **Node.js 18+** (https://nodejs.org/)
- **MySQL 8.0+** (https://dev.mysql.com/downloads/mysql/)
- **MySQL Workbench** (https://dev.mysql.com/downloads/workbench/)
- **Git** (opcional)

---

## 🚀 Instalación Paso a Paso

### PASO 1: Descomprimir el Proyecto

1. Descomprime el archivo `BacanCity-Laravel-Ionic.zip`
2. Colócalo en una carpeta accesible, por ejemplo:
   ```
   C:\Users\TuNombre\Documents\BacanCity-Laravel-Ionic
   ```

---

### PASO 2: Configurar la Base de Datos

#### 2.1 Crear la base de datos en MySQL

1. Abre **MySQL Workbench**
2. Conéctate a tu servidor local:
   - Host: `127.0.0.1`
   - Port: `3306`
   - Username: `root`
   - Password: `tu_password` (por defecto suele ser vacío o `root`)

3. Ejecuta este comando SQL:
```sql
CREATE DATABASE bacan_city;
```

#### 2.2 Ejecutar el script SQL

1. En MySQL Workbench, abre el archivo:
   ```
   BacanCity-Laravel-Ionic/bacan_city_database.sql
   ```

2. Ejecuta el script completo (botón "⚡ Execute" o Ctrl+Shift+Enter)

3. Verifica que se crearon las tablas:
```sql
USE bacan_city;
SHOW TABLES;
```

Deberías ver 15 tablas incluyendo:
- usuarios
- personal_access_tokens
- arriendos
- productos
- tarjetas
- etc.

---

### PASO 3: Configurar el Backend Laravel

#### 3.1 Instalar dependencias

Abre una terminal (PowerShell o CMD) y ejecuta:

```bash
cd BacanCity-Laravel-Ionic/backend-laravel
composer install
```

⏱️ Esto puede tomar 2-3 minutos.

#### 3.2 Configurar el archivo .env

1. En `backend-laravel/`, ya existe un archivo `.env`
2. Ábrelo y verifica/actualiza estos valores:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=bacan_city
DB_USERNAME=root
DB_PASSWORD=tu_password_de_mysql
```

**IMPORTANTE:** Cambia `DB_PASSWORD` por TU contraseña de MySQL.

#### 3.3 Generar la clave de aplicación

```bash
php artisan key:generate
```

#### 3.4 Limpiar cachés

```bash
php artisan config:clear
php artisan cache:clear
```

---

### PASO 4: Configurar el Frontend Ionic

#### 4.1 Instalar dependencias

En una **NUEVA terminal**, ejecuta:

```bash
cd BacanCity-Laravel-Ionic/frontend-ionic
npm install
```

⏱️ Esto puede tomar 3-5 minutos.

#### 4.2 Configurar la URL de la API

1. Abre el archivo:
   ```
   frontend-ionic/src/environments/environment.ts
   ```

2. **Si vas a trabajar solo en local (localhost):**
   ```typescript
   export const environment = {
     production: false,
     apiUrl: 'http://localhost:8000/api',
     appName: 'Bacan City',
     defaultLanguage: 'es'
   };
   ```

3. **Si vas a probar desde tu móvil:**
   - Busca la IP de tu PC:
     ```bash
     ipconfig
     ```
     (Busca "IPv4 Address" - algo como `192.168.x.x`)
   
   - Actualiza el archivo:
     ```typescript
     apiUrl: 'http://192.168.x.x:8000/api',  // ← Tu IP aquí
     ```

---

### PASO 5: Copiar el Logo (Opcional)

Si tienes el logo, cópialo a:
```
frontend-ionic/src/assets/images/logo.png
```

Si no lo tienes, la app funcionará igual pero sin el logo.

---

## ▶️ Ejecutar el Proyecto

### Necesitas 2 terminales abiertas:

#### Terminal 1: Backend Laravel

```bash
cd BacanCity-Laravel-Ionic/backend-laravel
php artisan serve
```

Deberías ver:
```
Server running on [http://127.0.0.1:8000]
```

✅ **Déjala corriendo** (NO la cierres)

#### Terminal 2: Frontend Ionic

```bash
cd BacanCity-Laravel-Ionic/frontend-ionic
ionic serve
```

O si prefieres Ionic CLI no esté instalado globalmente:
```bash
npm run start
```

Debería abrir automáticamente tu navegador en:
```
http://localhost:8100
```

✅ **Déjala corriendo** (NO la cierres)

---

## 📱 Probar en Móvil (Opcional)

### Para acceder desde tu celular:

#### Terminal 1: Laravel con acceso de red

```bash
cd BacanCity-Laravel-Ionic/backend-laravel
php artisan serve --host=0.0.0.0 --port=8000
```

#### Terminal 2: Ionic con acceso externo

```bash
cd BacanCity-Laravel-Ionic/frontend-ionic
ionic serve --external
```

Ionic te mostrará URLs como:
```
Local: http://localhost:8100
External: http://192.168.x.x:8100
```

**Desde tu móvil:**
1. Conéctate a la **misma WiFi** que tu PC
2. Abre el navegador
3. Ve a la URL **External** que te mostró Ionic
4. ¡Listo! Deberías ver la app

---

## 🧪 Probar que Todo Funciona

### 1. Verificar Backend

Abre en tu navegador:
```
http://localhost:8000/api/ping
```

Deberías ver:
```json
{
  "success": true,
  "message": "Bacan City API is running!",
  "timestamp": "..."
}
```

### 2. Verificar Frontend

Abre en tu navegador:
```
http://localhost:8100
```

Deberías ver la página de **Login** con:
- Logo (si lo copiaste)
- Campos de email y password
- Botones "Sign in" y "Sign in with Google"

### 3. Probar Login

Usa estos datos de prueba (ya están en la BD):

**Usuario 1:**
- Email: `jenn@bacan.com`
- Password: `password123`

**Usuario 2:**
- Email: `bruce@bacan.com`
- Password: `password123`

### 4. Probar Registro

1. Click en "Sign up"
2. Completa el formulario
3. Crea una cuenta nueva
4. Deberías ser redirigido a `/home`

---

## 🐛 Solución de Problemas

### Error: "Table doesn't exist"

**Solución:**
```bash
cd backend-laravel
php artisan migrate:fresh
```

Luego ejecuta nuevamente el script SQL en MySQL Workbench.

### Error: "Connection refused" en el frontend

**Causas posibles:**
1. Laravel no está corriendo → Ejecuta `php artisan serve`
2. URL incorrecta en `environment.ts` → Verifica que sea `http://localhost:8000/api`

### Error: "CORS policy"

**Solución:**
```bash
cd backend-laravel
php artisan config:clear
php artisan cache:clear
```

Reinicia Laravel.

### Ionic no abre el navegador automáticamente

Abre manualmente:
```
http://localhost:8100
```

### Error de permisos en Windows

Ejecuta las terminales como **Administrador**.

---

## 📋 Comandos Resumidos

### Primera vez (Instalación):

```bash
# BACKEND
cd backend-laravel
composer install
php artisan key:generate
php artisan config:clear

# FRONTEND
cd ../frontend-ionic
npm install
```

### Cada vez que trabajes (Ejecutar):

**Terminal 1:**
```bash
cd backend-laravel
php artisan serve
```

**Terminal 2:**
```bash
cd frontend-ionic
ionic serve
```

**Terminal 2 (con acceso móvil):**
```bash
cd frontend-ionic
ionic serve --external
```

---

## 📞 Ayuda Adicional

Si tienes problemas:

1. **Revisa** que MySQL esté corriendo
2. **Verifica** las credenciales en `backend-laravel/.env`
3. **Asegúrate** de que ambos servidores estén corriendo
4. **Consulta** los archivos de documentación:
   - `API_DOCUMENTATION.md` - Documentación de API
   - `TESTING_GUIDE.md` - Guía de pruebas
   - `CONFIG_RED_LOCAL.md` - Configuración de red
   - `explicacion_completa.md` - Explicación del proyecto

---

## ✅ Checklist de Instalación

- [ ] PHP, Composer, Node.js, MySQL instalados
- [ ] Base de datos `bacan_city` creada
- [ ] Script SQL ejecutado (15 tablas creadas)
- [ ] `composer install` completado
- [ ] `.env` configurado con credenciales de MySQL
- [ ] `php artisan key:generate` ejecutado
- [ ] `npm install` completado
- [ ] Logo copiado (opcional)
- [ ] Laravel corriendo en http://localhost:8000
- [ ] Ionic corriendo en http://localhost:8100
- [ ] Login de prueba funciona

---

## 🎯 ¡Listo!

Si todos los pasos funcionaron, deberías tener:

✅ Laravel API corriendo en http://localhost:8000
✅ Ionic App corriendo en http://localhost:8100
✅ Login y registro funcionales
✅ Conexión con MySQL funcionando

**¡A trabajar!** 🚀
