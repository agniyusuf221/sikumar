<?php

namespace Database\Seeders;

use App\Models\Attribute;
use Illuminate\Database\Seeder;

class AttributeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $data = [
            'Brand' => ['Apex', 'Lotto', 'Nike'],
            'Color' => ['Black', 'Green', 'Red', 'White'],
        ];

        foreach ($data as $name => $values) {
            $attribute = Attribute::firstOrCreate(['name' => $name]);

            foreach ($values as $value) {
                $attribute->values()->firstOrCreate(['value' => $value]);
            }
        }
    }
}