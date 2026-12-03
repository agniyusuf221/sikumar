import type { AttributeOption, AttributeValueOption } from "@/components/attribute-panel";
import type { Category } from "@/components/category-select";
import ProductForm from "@/components/product-form";
import type { ProductFormData } from "@/components/product-form";
import type { Option } from "@/components/tag-select";
import { Head, useForm } from "@inertiajs/react";
import type { FormEvent } from "react";

type StoredVariation = {
    id: number;
    sku: string | null;
    price: string | null;
    stock: number | null;
    values: AttributeValueOption[];
};

type Product = {
    id: number;
    name: string;
    sku: string | null;
    description: string | null;
    price: string;
    stock: number;
    image: string | null;
    is_active: boolean;
    use_for_variation: boolean;
    weight: string;
    height: string;
    width: string;
    length: string;
    tax_status: string;
    tax_class: string;
    categories: Category[];
    up_sells: Option[];
    cross_sells: Option[];
    attribute_values: AttributeValueOption[];
    variations: StoredVariation[];
};

interface Props {
    product: Product;
    categories: Category[];
    productOptions: Option[];
    attributeOptions: AttributeOption[];
}

export default function ProductEdit({ product, categories, productOptions, attributeOptions }: Props) {
    const form = useForm<ProductFormData>({
        _method: "put",
        name: product.name,
        sku: product.sku ?? "",
        description: product.description ?? "",
        price: String(product.price),
        stock: String(product.stock),
        image: null,
        is_active: product.is_active,
        weight: String(product.weight),
        height: String(product.height),
        width: String(product.width),
        length: String(product.length),
        tax_status: product.tax_status,
        tax_class: product.tax_class,
        category_ids: (product.categories ?? []).map((c) => c.id),
        up_sell_ids: (product.up_sells ?? []).map((p) => p.id),
        cross_sell_ids: (product.cross_sells ?? []).map((p) => p.id),
        use_for_variation: product.use_for_variation,
        attribute_value_ids: (product.attribute_values ?? []).map((v) => v.id),
        variations: (product.variations ?? []).map((variation) => ({
            sku: variation.sku ?? "",
            price: variation.price ?? "",
            stock: variation.stock === null ? "" : String(variation.stock),
            value_ids: (variation.values ?? []).map((v) => v.id),
        })),
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        form.post(`/products/${product.id}`, { forceFormData: true });
    };

    return (
        <>
            <Head title="Edit Produk" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <ProductForm
                    form={form}
                    onSubmit={submit}
                    title="Edit Product"
                    categories={categories}
                    productOptions={productOptions}
                    attributeOptions={attributeOptions}
                    existingImage={product.image ? `/storage/${product.image}` : null}
                />
            </div>
        </>
    );
}

ProductEdit.layout = {
    breadcrumbs: [
        { title: "Produk Management", href: "/products" },
        { title: "Edit Produk", href: "#" },
    ],
};