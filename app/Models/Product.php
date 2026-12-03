<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Product extends Model
{
    protected $fillable = [
        'name',
        'sku',
        'description',
        'price',
        'stock',
        'image',
        'is_active',
        'use_for_variation',
        'weight',
        'height',
        'width',
        'length',
        'tax_status',
        'tax_class',
    ];

    protected function casts(): array
    {
        return [
            'price'             => 'decimal:2',
            'weight'            => 'decimal:2',
            'height'            => 'decimal:2',
            'width'             => 'decimal:2',
            'length'            => 'decimal:2',
            'is_active'         => 'boolean',
            'use_for_variation' => 'boolean',
        ];
    }

    public function categories(): BelongsToMany
    {
        return $this->belongsToMany(Category::class);
    }

    public function upSells(): BelongsToMany
    {
        return $this->belongsToMany(Product::class, 'product_up_sell', 'product_id', 'related_id');
    }

    public function crossSells(): BelongsToMany
    {
        return $this->belongsToMany(Product::class, 'product_cross_sell', 'product_id', 'related_id');
    }

    public function attributeValues(): BelongsToMany
    {
        return $this->belongsToMany(AttributeValue::class);
    }

    public function variations(): HasMany
    {
        return $this->hasMany(ProductVariation::class);
    }
}