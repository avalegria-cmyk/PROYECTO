# Instrucciones para Ejecutar la App Ionic

## 📱 Pasos para Probar Login y Register

### 1. Copiar el Logo

Necesitas copiar el logo manualmente:

**Desde:**
```
c:\Users\Adonis\Documents\6 NIVEL\ProyectoCaminoYpablin\esto poner en ionic\ProyectoP1\public\images\logo.png
```

**Hacia:**
```
c:\Users\Adonis\Documents\6 NIVEL\ProyectoCaminoYpablin\BacanCity-Laravel-Ionic\frontend-ionic\src\assets\images\logo.png
```

Si no tienes el logo, puedes usar cualquier imagen temporal por ahora.

---

### 2. Instalar Dependencias (si no lo hiciste)

```bash
cd frontend-ionic
npm install
```

---

### 3. Iniciar el Servidor de Desarrollo

```bash
ionic serve
```

O también puedes usar:

```bash
ng serve
```

Esto abrirá la aplicación en: **http://localhost:8100**

---

### 4. Verificar que Laravel esté Corriendo

Asegúrate de que el backend Laravel esté corriendo en otra terminal:

```bash
cd backend-laravel
php artisan serve
```

Laravel debe estar en: **http://localhost:8000**

---

## 🧪 Prueba de Flujo Completo

### Paso 1: Registro de Nuevo Usuario

1. La app se abrirá en `/auth/login`
2. Click en "Sign up" (abajo del formulario)
3. Completa el formulario de registro:
   - Nombre: Tu Nombre
   - Email: test@test.com
   - Teléfono: (opcional)
   - Password: password123
   - Confirmar Password: password123
   - ✓ Aceptar términos
4. Click en "Crear cuenta"

**Resultado esperado:**
- Request POST a `http://localhost:8000/api/auth/register`
- Redirige a `/home` si el registro es exitoso
- Token guardado en localStorage

### Paso 2: Login con Usuario Existente

1. Navega a `/auth/login`
2. Credenciales de prueba (de la BD):
   - Email: `jenn@bacan.com`
   - Password: `password123`
3. Click en "Sign in"

**Resultado esperado:**
- Request POST a `http://localhost:8000/api/auth/login`
- Redirige a `/home` si el login es exitoso
- Token guardado en localStorage

---

## 🔍 Verificar en DevTools

Abre las DevTools del navegador (F12) y revisa:

### Console Tab
- Ver logs de las peticiones HTTP
- Ver errores si los hay

### Network Tab
- Ver las peticiones a la API:
  - POST `/api/auth/register`
  - POST `/api/auth/login`
- Verificar que el status sea 200/201
- Ver el response con el token

### Application Tab → Local Storage
- Debería haber:
  - `bacan_city_token`: el Bearer token
  - `bacan_city_user`: objeto JSON con datos del usuario

---

## ⚡ Live Reload

Ionic tiene live reload automático. Cualquier cambio que hagas en el código se reflejará inmediatamente en el navegador.

---

## 📱 Probar en Dispositivo Real (Opcional)

Si quieres probar en tu teléfono:

```bash
# Ver en tu red local
ionic serve --external
```

Esto te dará una URL tipo `http://192.168.x.x:8100` que puedes abrir desde tu teléfono si está en la misma red WiFi.

**IMPORTANTE:** También debes cambiar la URL del API en `environment.ts`:

```typescript
apiUrl: 'http://192.168.x.x:8000/api'  // Tu IP local de la PC
```

---

## 🐛 Problemas Comunes

### 1. Error CORS

**Síntoma:** Error en consola sobre CORS policy

**Solución:** Configura CORS en Laravel

```bash
cd backend-laravel
php artisan config:publish cors
```

Edita `config/cors.php`:

```php
'paths' => ['api/*'],
'allowed_origins' => ['http://localhost:8100'],
```

### 2. Error 404 en API

**Síntoma:** Las peticiones a la API dan 404

**Verificar:**
- Laravel está corriendo en http://localhost:8000
- Prueba manualmente: http://localhost:8000/api/ping

### 3. Logo no aparece

**Solución:** Copia manualmente el logo a `src/assets/images/logo.png`

O crea un placeholder temporal.

### 4. Estilos no se ven bien

**Verificar:** Que la fuente Poppins se esté cargando en `index.html`

---

## 🎨 Customización

Puedes modificar los colores en los archivos `.scss` de cada página:

- Color principal: `#E94235` (rojo Bacan City)
- Fuente: Poppins

---

## ✅ Checklist Pre-Demo

Antes de probar con el usuario:

- [ ] Backend Laravel corriendo (http://localhost:8000)
- [ ] Frontend Ionic corriendo (http://localhost:8100)
- [ ] Base de datos tiene usuarios de prueba
- [ ] Logo copiado a assets/images
- [ ] Network tab muestra requests exitosos

---

¡Todo listo para probar! 🚀
