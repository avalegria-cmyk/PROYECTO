<?php

use Illuminate\Support\Facades\Hash;
use App\Models\Usuario;

// Encontrar usuario admin
$admin = Usuario::where('email', 'admin@bacancity.com')->first();

if ($admin) {
    echo "Usuario admin encontrado:\n";
    echo "ID: {$admin->id}\n";
    echo "Email: {$admin->email}\n";
    echo "Nombre: {$admin->nombre}\n";
    echo "Rol: {$admin->rol}\n";
    echo "\n";

    // Probar password actual
    $testPassword = 'admin123';
    if (Hash::check($testPassword, $admin->password)) {
        echo "✅ El password 'admin123' ES CORRECTO - el login debería funcionar\n";
    } else {
        echo "❌ El password 'admin123' NO coincide - REGENERANDO...\n\n";

        // Actualizar con nuevo hash
        $newHash = Hash::make('admin123');
        $admin->password = $newHash;
        $admin->save();

        // Verificar otra vez
        $admin->refresh();
        if (Hash::check('admin123', $admin->password)) {
            echo "✅ Password actualizado exitosamente!\n";
            echo "Ahora puedes hacer login con:\n";
            echo "Email: admin@bacancity.com\n";
            echo "Password: admin123\n";
        } else {
            echo "❌ Error al actualizar password\n";
        }
    }
} else {
    echo "❌ Usuario admin NO encontrado\n";
}
