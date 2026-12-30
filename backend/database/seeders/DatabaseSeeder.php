<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Rumah sakit, departemen, dokter
        $this->call(HospitalDoctorSeeder::class);

        // 2. Akun demo (staff & citizen) + contoh dokter cuti
        $this->call(DemoDataSeeder::class);
    }
}
