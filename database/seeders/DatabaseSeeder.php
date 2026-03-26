<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Usuario Gerente
        User::factory()->create([
            'name' => 'Gerente',
            'email' => 'gerencia@ingeobras.net',
            'password' => bcrypt('Gerente00'),
            'role' => 'gerente',
            'is_approved' => true,
            'email_verified_at' => now(),
        ]);

        // Usuario de prueba
        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);
    }
}
