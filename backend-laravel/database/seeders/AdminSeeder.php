<?php

namespace Database\Seeders;

use App\Models\Usuario;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Verificar si ya existe
        $existing = \DB::table('usuarios')->where('email', 'admin@bacancity.com')->first();

        if ($existing) {
            // Actualizar con rol y password correcto
            \DB::table('usuarios')
                ->where('email', 'admin@bacancity.com')
                ->update([
                    'rol' => 'admin',
                    'password' => Hash::make('admin123'),
                    'updated_at' => now(),
                ]);

            $this->command->warn('Usuario administrador ya existía - ACTUALIZADO');
            $this->command->info('✅ Rol actualizado a: admin');
            $this->command->info('✅ Password actualizado a: admin123');
        } else {
            // Crear nuevo usuario administrador en la tabla correcta: usuarios
            \DB::table('usuarios')->insert([
                'nombre' => 'Administrador Sistema',
                'email' => 'admin@bacancity.com',
                'password' => Hash::make('admin123'),
                'telefono' => '0999999999',
                'rol' => 'admin',
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            $this->command->info('✅ Usuario administrador creado exitosamente');
        }

        $this->command->info('📧 Email: admin@bacancity.com');
        $this->command->info('🔑 Contraseña: admin123');
        $this->command->info('👤 Rol: admin');
    }
}
