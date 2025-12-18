@echo off
REM ============================================
REM SCRIPT DE CONFIGURACIÓN PARA BACAN CITY BACKEND
REM ============================================

echo.
echo ========================================
echo  CONFIGURANDO BACKEND LARAVEL
echo ========================================
echo.

REM 1. Generar application key
echo [1/7] Generando Application Key...
php artisan key:generate
echo.

REM 2. Actualizar configuración de base de datos en .env
echo [2/7] Configurando MySQL...
powershell -Command "(Get-Content .env) -replace 'DB_CONNECTION=sqlite', 'DB_CONNECTION=mysql' | Set-Content .env"
powershell -Command "(Get-Content .env) -replace 'DB_HOST=.*', 'DB_HOST=127.0.0.1' | Set-Content .env"
powershell -Command "(Get-Content .env) -replace 'DB_PORT=.*', 'DB_PORT=3306' | Set-Content .env"
powershell -Command "(Get-Content .env) -replace 'DB_DATABASE=.*', 'DB_DATABASE=bacan_city' | Set-Content .env"
powershell -Command "(Get-Content .env) -replace 'DB_USERNAME=.*', 'DB_USERNAME=root' | Set-Content .env"
powershell -Command "(Get-Content .env) -replace 'DB_PASSWORD=.*', 'DB_PASSWORD=123456' | Set-Content .env"
echo Configuracion MySQL actualizada
echo.

REM 3. Ejecutar el script SQL para crear la base de datos
echo [3/7] Creando base de datos MySQL...
echo NOTA: Ejecuta manualmente en MySQL Workbench el archivo: ..\bacan_city_database.sql
echo O ejecuta: mysql -u root -p123456 ^< ..\bacan_city_database.sql
echo.
pause

REM 4. Instalar Laravel Sanctum para autenticación API
echo [4/7] Instalando Laravel Sanctum...
composer require laravel/sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
echo.

REM 5. Instalar Laravel Socialite para Google OAuth (opcional)
echo [5/7] Instalando Laravel Socialite para Google OAuth...
composer require laravel/socialite
echo.

REM 6. Crear enlace simbólico para storage
echo [6/7] Creando enlace simbolico para archivos publicos...
php artisan storage:link
echo.

REM 7. Limpiar cache
echo [7/7] Limpiando cache...
php artisan config:clear
php artisan cache:clear
php artisan route:clear
php artisan view:clear
echo.

echo ========================================
echo  CONFIGURACION COMPLETADA!
echo ========================================
echo.
echo PROXIMOS PASOS:
echo 1. Asegurate de que MySQL este corriendo
echo 2. Ejecuta el script SQL: bacan_city_database.sql
echo 3. Inicia el servidor: php artisan serve
echo.
pause
