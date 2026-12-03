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
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('name');                       // Item Name
            $table->string('sku')->nullable()->unique();  // SKU, boleh kosong tapi tidak boleh kembar
            $table->text('description')->nullable();      // Description
            $table->decimal('price', 12, 2)->default(0);  // Harga
            $table->unsignedInteger('stock')->default(0); // Stok
            $table->string('image')->nullable();          // Feature Image (nama/path file)
            $table->boolean('is_active')->default(true);  // Status aktif/nonaktif
            $table->timestamps();   
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
