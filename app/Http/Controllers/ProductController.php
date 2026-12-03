<?php

namespace App\Http\Controllers;

use App\Models\Attribute;
use App\Models\AttributeValue;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(Request $request): Response
    {
        $products = Product::query()
            ->with([
                'categories:id,name',
                'upSells:id,name',
                'crossSells:id,name',
                'attributeValues.attribute:id,name',
                'variations.values.attribute:id,name',
            ])
            ->when($request->search, function ($query, $search) {
                $query->where('name', 'like', "%{$search}%")
                      ->orWhere('sku', 'like', "%{$search}%");
            })
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('products/index', [
            'products' => $products,
            'filters'  => $request->only('search'),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('products/create', [
            'categories'       => Category::orderBy('name')->get(['id', 'name']),
            'productOptions'   => Product::orderBy('name')->get(['id', 'name']),
            'attributeOptions' => $this->attributeOptions(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name'                     => ['required', 'string', 'max:255'],
            'sku'                      => ['nullable', 'string', 'max:100', 'unique:products,sku'],
            'description'              => ['nullable', 'string'],
            'price'                    => ['required', 'numeric', 'min:0'],
            'stock'                    => ['required', 'integer', 'min:0'],
            'image'                    => ['nullable', 'image', 'max:2048'],
            'is_active'                => ['boolean'],
            'weight'                   => ['nullable', 'numeric', 'min:0'],
            'height'                   => ['nullable', 'numeric', 'min:0'],
            'width'                    => ['nullable', 'numeric', 'min:0'],
            'length'                   => ['nullable', 'numeric', 'min:0'],
            'tax_status'               => ['sometimes', Rule::in(['taxable', 'shipping', 'none'])],
            'tax_class'                => ['sometimes', Rule::in(['standard', 'reduced', 'zero'])],
            'category_ids'             => ['nullable', 'array'],
            'category_ids.*'           => ['integer', 'exists:categories,id'],
            'up_sell_ids'              => ['nullable', 'array'],
            'up_sell_ids.*'            => ['integer', 'exists:products,id'],
            'cross_sell_ids'           => ['nullable', 'array'],
            'cross_sell_ids.*'         => ['integer', 'exists:products,id'],
            'use_for_variation'        => ['boolean'],
            'attribute_value_ids'      => ['nullable', 'array'],
            'attribute_value_ids.*'    => ['integer', 'exists:attribute_values,id'],
            'variations'               => ['nullable', 'array'],
            'variations.*.sku'         => ['nullable', 'string', 'max:100', Rule::unique('product_variations', 'sku')],
            'variations.*.price'       => ['nullable', 'numeric', 'min:0'],
            'variations.*.stock'       => ['nullable', 'integer', 'min:0'],
            'variations.*.value_ids'   => ['required', 'array', 'min:1'],
            'variations.*.value_ids.*' => ['integer', 'exists:attribute_values,id'],
        ]);

        foreach (['weight', 'height', 'width', 'length'] as $field) {
            if (array_key_exists($field, $data)) {
                $data[$field] = $data[$field] ?? 0;
            }
        }

        $categoryIds       = $data['category_ids'] ?? [];
        $upSellIds         = $data['up_sell_ids'] ?? [];
        $crossSellIds      = $data['cross_sell_ids'] ?? [];
        $attributeValueIds = $data['attribute_value_ids'] ?? [];
        $useForVariation   = (bool) ($data['use_for_variation'] ?? false);
        $variations        = $useForVariation ? array_values($data['variations'] ?? []) : [];
        unset(
            $data['category_ids'],
            $data['up_sell_ids'],
            $data['cross_sell_ids'],
            $data['attribute_value_ids'],
            $data['variations']
        );
        $data['use_for_variation'] = $useForVariation;

        $this->assertValidVariations($attributeValueIds, $variations);

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('products', 'public');
        }

        $product = Product::create($data);
        $product->categories()->sync($categoryIds);
        $product->upSells()->sync($upSellIds);
        $product->crossSells()->sync($crossSellIds);
        $product->attributeValues()->sync($attributeValueIds);
        $this->syncVariations($product, $variations);

        return redirect()->route('products.index')
            ->with('success', 'Produk berhasil ditambahkan.');
    }

    public function show(Product $product): Response
    {
        $product->load([
            'categories:id,name',
            'upSells:id,name',
            'crossSells:id,name',
            'attributeValues.attribute:id,name',
            'variations.values.attribute:id,name',
        ]);

        return Inertia::render('products/show', [
            'product' => $product,
        ]);
    }

    public function edit(Product $product): Response
    {
        $product->load([
            'categories:id,name',
            'upSells:id,name',
            'crossSells:id,name',
            'attributeValues',
            'variations.values',
        ]);

        return Inertia::render('products/edit', [
            'product'          => $product,
            'categories'       => Category::orderBy('name')->get(['id', 'name']),
            'productOptions'   => Product::where('id', '!=', $product->id)
                ->orderBy('name')
                ->get(['id', 'name']),
            'attributeOptions' => $this->attributeOptions(),
        ]);
    }

    public function update(Request $request, Product $product): RedirectResponse
    {
        $data = $request->validate([
            'name'                     => ['required', 'string', 'max:255'],
            'sku'                      => ['nullable', 'string', 'max:100', Rule::unique('products', 'sku')->ignore($product->id)],
            'description'              => ['nullable', 'string'],
            'price'                    => ['required', 'numeric', 'min:0'],
            'stock'                    => ['required', 'integer', 'min:0'],
            'image'                    => ['nullable', 'image', 'max:2048'],
            'is_active'                => ['boolean'],
            'weight'                   => ['nullable', 'numeric', 'min:0'],
            'height'                   => ['nullable', 'numeric', 'min:0'],
            'width'                    => ['nullable', 'numeric', 'min:0'],
            'length'                   => ['nullable', 'numeric', 'min:0'],
            'tax_status'               => ['sometimes', Rule::in(['taxable', 'shipping', 'none'])],
            'tax_class'                => ['sometimes', Rule::in(['standard', 'reduced', 'zero'])],
            'category_ids'             => ['nullable', 'array'],
            'category_ids.*'           => ['integer', 'exists:categories,id'],
            'up_sell_ids'              => ['nullable', 'array'],
            'up_sell_ids.*'            => ['integer', 'exists:products,id', Rule::notIn([$product->id])],
            'cross_sell_ids'           => ['nullable', 'array'],
            'cross_sell_ids.*'         => ['integer', 'exists:products,id', Rule::notIn([$product->id])],
            'use_for_variation'        => ['boolean'],
            'attribute_value_ids'      => ['nullable', 'array'],
            'attribute_value_ids.*'    => ['integer', 'exists:attribute_values,id'],
            'variations'               => ['nullable', 'array'],
            'variations.*.sku'         => [
                'nullable',
                'string',
                'max:100',
                Rule::unique('product_variations', 'sku')
                    ->where(fn ($query) => $query->where('product_id', '!=', $product->id)),
            ],
            'variations.*.price'       => ['nullable', 'numeric', 'min:0'],
            'variations.*.stock'       => ['nullable', 'integer', 'min:0'],
            'variations.*.value_ids'   => ['required', 'array', 'min:1'],
            'variations.*.value_ids.*' => ['integer', 'exists:attribute_values,id'],
        ]);

        foreach (['weight', 'height', 'width', 'length'] as $field) {
            if (array_key_exists($field, $data)) {
                $data[$field] = $data[$field] ?? 0;
            }
        }

        $categoryIds       = $data['category_ids'] ?? [];
        $upSellIds         = $data['up_sell_ids'] ?? [];
        $crossSellIds      = $data['cross_sell_ids'] ?? [];
        $attributeValueIds = $data['attribute_value_ids'] ?? [];
        $useForVariation   = (bool) ($data['use_for_variation'] ?? false);
        $variations        = $useForVariation ? array_values($data['variations'] ?? []) : [];
        unset(
            $data['category_ids'],
            $data['up_sell_ids'],
            $data['cross_sell_ids'],
            $data['attribute_value_ids'],
            $data['variations']
        );
        $data['use_for_variation'] = $useForVariation;

        $this->assertValidVariations($attributeValueIds, $variations);

        if ($request->hasFile('image')) {
            if ($product->image) {
                Storage::disk('public')->delete($product->image);
            }
            $data['image'] = $request->file('image')->store('products', 'public');
        } else {
            unset($data['image']);
        }

        $product->update($data);
        $product->categories()->sync($categoryIds);
        $product->upSells()->sync($upSellIds);
        $product->crossSells()->sync($crossSellIds);
        $product->attributeValues()->sync($attributeValueIds);
        $this->syncVariations($product, $variations);

        return redirect()->route('products.index')
            ->with('success', 'Produk berhasil diperbarui.');
    }

    public function destroy(Product $product): RedirectResponse
    {
        if ($product->image) {
            Storage::disk('public')->delete($product->image);
        }

        $product->delete();

        return redirect()->route('products.index')
            ->with('success', 'Produk berhasil dihapus.');
    }

    private function attributeOptions()
    {
        return Attribute::with(['values' => fn ($query) => $query
                ->select('id', 'attribute_id', 'value')
                ->orderBy('value')])
            ->orderBy('name')
            ->get(['id', 'name']);
    }

    private function assertValidVariations(array $attributeValueIds, array $variations): void
    {
        if (empty($variations)) {
            return;
        }

        $attributeOf = AttributeValue::whereIn('id', $attributeValueIds)->pluck('attribute_id', 'id');
        $requiredAttributes = $attributeOf->values()->unique()->sort()->values()->all();

        $seenCombinations = [];
        $seenSkus = [];

        foreach ($variations as $index => $variation) {
            $row = $index + 1;
            $valueIds = array_map('intval', $variation['value_ids']);

            foreach ($valueIds as $valueId) {
                if (! $attributeOf->has($valueId)) {
                    throw ValidationException::withMessages([
                        'variations' => "Variasi #{$row} memakai nilai atribut yang tidak dipilih untuk produk ini.",
                    ]);
                }
            }

            $attributesInRow = collect($valueIds)
                ->map(fn ($valueId) => $attributeOf[$valueId])
                ->sort()
                ->values()
                ->all();

            if ($attributesInRow !== $requiredAttributes) {
                throw ValidationException::withMessages([
                    'variations' => "Variasi #{$row} harus memilih tepat satu nilai untuk setiap atribut.",
                ]);
            }

            $combination = collect($valueIds)->sort()->implode('-');
            if (isset($seenCombinations[$combination])) {
                throw ValidationException::withMessages([
                    'variations' => "Variasi #{$row} kembar dengan variasi #{$seenCombinations[$combination]}.",
                ]);
            }
            $seenCombinations[$combination] = $row;

            $sku = $variation['sku'] ?? null;
            if ($sku !== null && $sku !== '') {
                if (isset($seenSkus[$sku])) {
                    throw ValidationException::withMessages([
                        'variations' => "SKU variasi #{$row} kembar dengan variasi #{$seenSkus[$sku]}.",
                    ]);
                }
                $seenSkus[$sku] = $row;
            }
        }
    }

    private function syncVariations(Product $product, array $variations): void
    {
        DB::transaction(function () use ($product, $variations) {
            $product->variations()->delete();

            foreach ($variations as $variation) {
                $created = $product->variations()->create([
                    'sku'   => $variation['sku'] ?? null,
                    'price' => $variation['price'] ?? null,
                    'stock' => $variation['stock'] ?? null,
                ]);

                $created->values()->sync($variation['value_ids']);
            }
        });
    }
}