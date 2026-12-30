<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class HospitalDoctorSeeder extends Seeder
{
    public function run(): void
    {
        $hospitals = [
            [
                'name' => 'RS Harapan Sehat',
                'type' => 'general_hospital',
                'address' => 'Jl. Jenderal Sudirman No. 12',
                'city' => 'Yogyakarta',
                'image_url' => null,
                'is_active' => true,
                'departments' => [
                    ['name' => 'Internal Medicine', 'description' => 'Poli Penyakit Dalam', 'common_conditions' => 'Hipertensi, Diabetes, Maag', 'keywords' => 'dalam,demam,lambung,fever,stomach,diabetes,blood pressure,cholesterol,nausea,demam,maag'],
                    ['name' => 'Pediatrics', 'description' => 'Poli Anak', 'common_conditions' => 'ISPA anak, Imunisasi', 'keywords' => 'anak,bayi,batuk,child,kid,baby,infant,immunization,vaccine,imunisasi'],
                    ['name' => 'Dental Clinic', 'description' => 'Poli Gigi', 'common_conditions' => 'Karies, Karang gigi', 'keywords' => 'gigi,gusi,sakit gigi,tooth,teeth,toothache,gum,cavity,dental'],
                    ['name' => 'Eye Clinic', 'description' => 'Poli Mata', 'common_conditions' => 'Mata minus, Konjungtivitis', 'keywords' => 'mata,kabur,iritasi,eye,vision,blurry,red eye,glasses'],
                    ['name' => 'Dermatology', 'description' => 'Poli Kulit', 'common_conditions' => 'Eksim, Alergi kulit', 'keywords' => 'kulit,gatal,ruam,skin,rash,itch,itchy,acne,eczema,allergy'],
                ],
                'doctors' => [
                    ['dept' => 'Internal Medicine', 'name' => 'dr. Andi Pratama, Sp.PD', 'specialization' => 'Internal Medicine', 'photo_url' => './asset/img/Dokter 1.jpg'],
                    ['dept' => 'Pediatrics', 'name' => 'dr. Sari Wulandari, Sp.A', 'specialization' => 'Pediatrics', 'photo_url' => './asset/img/Dokter 1.jpg'],
                    ['dept' => 'Dental Clinic', 'name' => 'drg. Maya Lestari', 'specialization' => 'Conservative Dentistry', 'photo_url' => './asset/img/Dokter 1.jpg'],
                    ['dept' => 'Eye Clinic', 'name' => 'dr. Hendra Kusuma, Sp.M', 'specialization' => 'Ophthalmology', 'photo_url' => './asset/img/Dokter 1.jpg'],
                    ['dept' => 'Dermatology', 'name' => 'dr. Rina Wijaya, Sp.DV', 'specialization' => 'Dermatology', 'photo_url' => './asset/img/Dokter 1.jpg'],
                ],
            ],
            [
                'name' => 'RS Nusantara Medika',
                'type' => 'general_hospital',
                'address' => 'Jl. Urip Sumoharjo No. 45',
                'city' => 'Yogyakarta',
                'image_url' => null,
                'is_active' => true,
                'departments' => [
                    ['name' => 'Internal Medicine', 'description' => 'Poli Penyakit Dalam', 'common_conditions' => 'Kolesterol, Asam urat', 'keywords' => 'sendi,dalam,fever,stomach,diabetes,blood pressure,cholesterol,nausea,demam,maag'],
                    ['name' => 'Cardiology', 'description' => 'Poli Jantung', 'common_conditions' => 'Jantung koroner, Aritmia', 'keywords' => 'jantung,dada,debar,heart,palpitation,blood pressure,jantung'],
                    ['name' => 'Neurology', 'description' => 'Poli Saraf', 'common_conditions' => 'Migrain, Vertigo', 'keywords' => 'kepala,saraf,pusing,headache,migraine,dizzy,vertigo,numbness,sakit kepala'],
                    ['name' => 'ENT Clinic', 'description' => 'Poli THT', 'common_conditions' => 'Sinusitis, Radang tenggorokan', 'keywords' => 'telinga,hidung,tenggorokan,ear,nose,throat,sinus,sore throat,earache,hearing'],
                    ['name' => 'Orthopedics', 'description' => 'Poli Ortopedi', 'common_conditions' => 'Cedera sendi, Fraktur', 'keywords' => 'tulang,lutut,cedera,bone,knee,joint,fracture,back pain,sprain,sendi'],
                ],
                'doctors' => [
                    ['dept' => 'Internal Medicine', 'name' => 'dr. Budi Santoso, Sp.PD', 'specialization' => 'Internal Medicine', 'photo_url' => './asset/img/Dokter 1.jpg'],
                    ['dept' => 'Cardiology', 'name' => 'dr. Clara Hartono, Sp.JP', 'specialization' => 'Cardiology', 'photo_url' => './asset/img/Dokter 1.jpg'],
                    ['dept' => 'Neurology', 'name' => 'dr. Dimas Nugroho, Sp.N', 'specialization' => 'Neurology', 'photo_url' => './asset/img/Dokter 1.jpg'],
                    ['dept' => 'ENT Clinic', 'name' => 'dr. Eka Putri, Sp.THT-KL', 'specialization' => 'ENT', 'photo_url' => './asset/img/Dokter 1.jpg'],
                    ['dept' => 'Orthopedics', 'name' => 'dr. Fajar Ramadhan, Sp.OT', 'specialization' => 'Orthopedics', 'photo_url' => './asset/img/Dokter 1.jpg'],
                ],
            ],
            [
                'name' => 'RS Bunda Sejahtera',
                'type' => 'maternal_hospital',
                'address' => 'Jl. Kaliurang KM 6',
                'city' => 'Sleman',
                'image_url' => null,
                'is_active' => true,
                'departments' => [
                    ['name' => 'Obstetrics & Gynecology', 'description' => 'Poli Kandungan', 'common_conditions' => 'ANC, Kehamilan', 'keywords' => 'hamil,kandungan,obgyn,pregnant,pregnancy,period,menstruation,gynecology,haid'],
                    ['name' => 'Pediatrics', 'description' => 'Poli Anak', 'common_conditions' => 'Tumbuh kembang anak', 'keywords' => 'anak,bayi,child,kid,baby,infant,immunization,vaccine,imunisasi'],
                    ['name' => 'Lactation Clinic', 'description' => 'Klinik Laktasi', 'common_conditions' => 'Konsultasi ASI', 'keywords' => 'asi,menyusui,breastfeeding,breast milk,lactation'],
                    ['name' => 'Nutrition Clinic', 'description' => 'Klinik Gizi', 'common_conditions' => 'Gizi ibu & anak', 'keywords' => 'gizi,diet,nutrition,diet,weight,obesity,malnutrition'],
                    ['name' => 'General Medicine', 'description' => 'Poli Umum', 'common_conditions' => 'Pemeriksaan umum', 'keywords' => 'umum,cek,cough,cold,flu,tired,fatigue,check-up,checkup,batuk,pilek,pusing,mual'],
                ],
                'doctors' => [
                    ['dept' => 'Obstetrics & Gynecology', 'name' => 'dr. Gita Maharani, Sp.OG', 'specialization' => 'Obstetrics & Gynecology', 'photo_url' => './asset/img/Dokter 1.jpg'],
                    ['dept' => 'Pediatrics', 'name' => 'dr. Hana Kartika, Sp.A', 'specialization' => 'Pediatrics', 'photo_url' => './asset/img/Dokter 1.jpg'],
                    ['dept' => 'Lactation Clinic', 'name' => 'dr. Indah Permata', 'specialization' => 'Lactation Consultant', 'photo_url' => './asset/img/Dokter 1.jpg'],
                    ['dept' => 'Nutrition Clinic', 'name' => 'dr. Joko Susilo, Sp.GK', 'specialization' => 'Clinical Nutrition', 'photo_url' => './asset/img/Dokter 1.jpg'],
                    ['dept' => 'General Medicine', 'name' => 'dr. Kartika Sari', 'specialization' => 'General Practitioner', 'photo_url' => './asset/img/Dokter 1.jpg'],
                ],
            ],
            [
                'name' => 'RS Mata Cahaya',
                'type' => 'eye_hospital',
                'address' => 'Jl. Solo No. 88',
                'city' => 'Yogyakarta',
                'image_url' => null,
                'is_active' => true,
                'departments' => [
                    ['name' => 'Cataract Center', 'description' => 'Layanan Katarak', 'common_conditions' => 'Katarak', 'keywords' => 'katarak,lensa,cataract,cloudy vision'],
                    ['name' => 'Retina Clinic', 'description' => 'Poli Retina', 'common_conditions' => 'Retinopati', 'keywords' => 'retina,saraf mata'],
                    ['name' => 'Glaucoma Clinic', 'description' => 'Poli Glaukoma', 'common_conditions' => 'Tekanan bola mata', 'keywords' => 'glaukoma,tekanan,glaucoma,eye pressure'],
                    ['name' => 'Pediatric Ophthalmology', 'description' => 'Mata Anak', 'common_conditions' => 'Mata juling, Ambliopia', 'keywords' => 'anak,juling,child eye,squint,lazy eye'],
                    ['name' => 'Refractive Clinic', 'description' => 'Klinik Refraksi', 'common_conditions' => 'Miopia, Astigmatisme', 'keywords' => 'minus,silinder,myopia,astigmatism,nearsighted,farsighted'],
                ],
                'doctors' => [
                    ['dept' => 'Cataract Center', 'name' => 'dr. Lukman Hakim, Sp.M', 'specialization' => 'Cataract Surgery', 'photo_url' => './asset/img/Dokter 1.jpg'],
                    ['dept' => 'Retina Clinic', 'name' => 'dr. Mira Anggraini, Sp.M(K)', 'specialization' => 'Medical Retina', 'photo_url' => './asset/img/Dokter 1.jpg'],
                    ['dept' => 'Glaucoma Clinic', 'name' => 'dr. Naufal Rizky, Sp.M', 'specialization' => 'Glaucoma', 'photo_url' => './asset/img/Dokter 1.jpg'],
                    ['dept' => 'Pediatric Ophthalmology', 'name' => 'dr. Olivia Tan, Sp.M', 'specialization' => 'Pediatric Eye', 'photo_url' => './asset/img/Dokter 1.jpg'],
                    ['dept' => 'Refractive Clinic', 'name' => 'dr. Prima Aditya, Sp.M', 'specialization' => 'Refractive Care', 'photo_url' => './asset/img/Dokter 1.jpg'],
                ],
            ],
            [
                'name' => 'RS Gigi & Mulut Prima',
                'type' => 'dental_hospital',
                'address' => 'Jl. Palagan Tentara Pelajar No. 21',
                'city' => 'Sleman',
                'image_url' => null,
                'is_active' => true,
                'departments' => [
                    ['name' => 'Orthodontics', 'description' => 'Kawat Gigi', 'common_conditions' => 'Maloklusi', 'keywords' => 'behel,ortho,braces,crooked teeth,orthodontic'],
                    ['name' => 'Oral Surgery', 'description' => 'Bedah Mulut', 'common_conditions' => 'Impaksi gigi bungsu', 'keywords' => 'bungsu,cabut,wisdom tooth,tooth extraction,jaw'],
                    ['name' => 'Endodontics', 'description' => 'Saluran Akar', 'common_conditions' => 'Infeksi akar gigi', 'keywords' => 'akar,ngilu,root canal,tooth nerve,sensitive tooth'],
                    ['name' => 'Pediatric Dentistry', 'description' => 'Gigi Anak', 'common_conditions' => 'Gigi susu berlubang', 'keywords' => 'anak,gigi,child teeth,baby teeth,kids dentist'],
                    ['name' => 'Prosthodontics', 'description' => 'Gigi Tiruan', 'common_conditions' => 'Crown, Bridge', 'keywords' => 'palsu,crown,dentures,crown,bridge,missing tooth'],
                ],
                'doctors' => [
                    ['dept' => 'Orthodontics', 'name' => 'drg. Qori Amelia, Sp.Ort', 'specialization' => 'Orthodontics', 'photo_url' => './asset/img/Dokter 1.jpg'],
                    ['dept' => 'Oral Surgery', 'name' => 'drg. Raka Pratama, Sp.BM', 'specialization' => 'Oral Surgery', 'photo_url' => './asset/img/Dokter 1.jpg'],
                    ['dept' => 'Endodontics', 'name' => 'drg. Sinta Dewi, Sp.KG', 'specialization' => 'Endodontics', 'photo_url' => './asset/img/Dokter 1.jpg'],
                    ['dept' => 'Pediatric Dentistry', 'name' => 'drg. Taufik Hidayat, Sp.KGA', 'specialization' => 'Pediatric Dentistry', 'photo_url' => './asset/img/Dokter 1.jpg'],
                    ['dept' => 'Prosthodontics', 'name' => 'drg. Umi Kalsum, Sp.Pros', 'specialization' => 'Prosthodontics', 'photo_url' => './asset/img/Dokter 1.jpg'],
                ],
            ],
        ];

        DB::transaction(function () use ($hospitals) {
            $seededHospitalIds = [];

            foreach ($hospitals as $hData) {
                $hospitalId = DB::table('hospitals')->where('name', $hData['name'])->value('id');

                if ($hospitalId) {
                    DB::table('hospitals')->where('id', $hospitalId)->update([
                        'type' => $hData['type'],
                        'address' => $hData['address'],
                        'city' => $hData['city'],
                        'image_url' => $hData['image_url'],
                        'is_active' => $hData['is_active'],
                        'updated_at' => now(),
                    ]);
                } else {
                    $hospitalId = DB::table('hospitals')->insertGetId([
                        'name' => $hData['name'],
                        'type' => $hData['type'],
                        'address' => $hData['address'],
                        'city' => $hData['city'],
                        'image_url' => $hData['image_url'],
                        'is_active' => $hData['is_active'],
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                }

                $seededHospitalIds[] = $hospitalId;

                $deptMap = [];
                foreach ($hData['departments'] as $dept) {
                    $deptId = DB::table('departments')
                        ->where('hospital_id', $hospitalId)
                        ->where('name', $dept['name'])
                        ->value('id');

                    if ($deptId) {
                        DB::table('departments')->where('id', $deptId)->update([
                            'description' => $dept['description'],
                            'common_conditions' => $dept['common_conditions'],
                            'keywords' => $dept['keywords'],
                            'updated_at' => now(),
                        ]);
                    } else {
                        $deptId = DB::table('departments')->insertGetId([
                            'hospital_id' => $hospitalId,
                            'name' => $dept['name'],
                            'description' => $dept['description'],
                            'common_conditions' => $dept['common_conditions'],
                            'keywords' => $dept['keywords'],
                            'created_at' => now(),
                            'updated_at' => now(),
                        ]);
                    }
                    $deptMap[$dept['name']] = $deptId;
                }

                // Hapus department yang tidak ada di daftar seeder untuk RS ini (cascade ke doctors)
                DB::table('departments')
                    ->where('hospital_id', $hospitalId)
                    ->whereNotIn('id', array_values($deptMap))
                    ->delete();

                $seededDoctorIds = [];
                foreach ($hData['doctors'] as $doc) {
                    $deptId = $deptMap[$doc['dept']] ?? null;
                    if (!$deptId) {
                        continue;
                    }

                    $docId = DB::table('doctors')
                        ->where('department_id', $deptId)
                        ->where('name', $doc['name'])
                        ->value('id');

                    if ($docId) {
                        DB::table('doctors')->where('id', $docId)->update([
                            'specialization' => $doc['specialization'],
                            'photo_url' => $doc['photo_url'],
                            'is_active' => true,
                            'updated_at' => now(),
                        ]);
                    } else {
                        $docId = DB::table('doctors')->insertGetId([
                            'department_id' => $deptId,
                            'name' => $doc['name'],
                            'specialization' => $doc['specialization'],
                            'photo_url' => $doc['photo_url'],
                            'is_active' => true,
                            'created_at' => now(),
                            'updated_at' => now(),
                        ]);
                    }
                    $seededDoctorIds[] = $docId;
                }

                // Hapus dokter sisa di department RS ini yang tidak ada di daftar seeder
                DB::table('doctors')
                    ->whereIn('department_id', array_values($deptMap))
                    ->whereNotIn('id', $seededDoctorIds)
                    ->delete();
            }

            // Hapus hospital lama (seperti Sample General Hospital) yang tidak ada di daftar seeder
            DB::table('hospitals')
                ->whereNotIn('id', $seededHospitalIds)
                ->delete();
        });
    }
}