<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->decimal('weight', 10, 2)->default(0)->after('stock');   // berat (kg)
            $table->decimal('height', 10, 2)->default(0)->after('weight');  // tinggi (cm)
            $table->decimal('width', 10, 2)->default(0)->after('height');   // lebar (cm)
            $table->decimal('length', 10, 2)->default(0)->after('width');   // panjang (cm)
            $table->string('tax_status')->default('taxable')->after('length');
            $table->string('tax_class')->default('standard')->after('tax_status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->dropColumn([
                'weight',
                'height',
                'width',
                'length',
                'tax_status',
                'tax_class',
            ]);
        });
    }
};