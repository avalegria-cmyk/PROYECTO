<?php

use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

// Verificar si existe
$existing = DB::table('usuarios')->where('email', 'admin@bacancity.com')->first();

if ($existing) {
    echo "Usuario admin YA EXISTE:\n";
    echo "ID: {$existing->id}\n";
    echo "Email: {$existing->email}\n";
    echo "Nombre: {$existing->nombre}\n";
    echo "Rol: " . ($existing->rol ?? 'NULL') . "\n";

    // Actualizar con rol admin si no lo tiene
    DB::table('usuarios')
        ->where('email', 'admin@bacancity.com')
        ->update([
            'rol' => 'admin',
            'password' => Hash::make('admin123'), // Rehash password por si acaso
        ]);

    echo "\n✅ Usuario actualizado con rol admin y password admin123\n";
} else {
    // Crear nuevo usuario admin
    DB::table('usuarios')->insert([
        'nombre' => 'Administrador Sistema',
        'email' => 'admin@bacancity.com',
        'password' => Hash::make('admin123'),
        'telefono' => '0999999999',
        'rol' => 'admin',
        'created_at' => now(),
        'updated_at' => now(),
    ]);

    echo "✅ Usuario administrador creado exitosamente\n";
    echo "Email: admin@bacancity.com\n";
    echo "Password: admin123\n";
    echo "Rol: admin\n";
}

// Verificar resultado final
$admin = DB::table('usuarios')->where('email', 'admin@bacancity.com')->first();
echo "\n=== VERIFICACIÓN FINAL ===\n";
echo "Email: {$admin->email}\n";
echo "Rol: {$admin->rol}\n";
echo "Tiene password: " . (strlen($admin->password) > 0 ? 'SÍ' : 'NO') . "\n";
