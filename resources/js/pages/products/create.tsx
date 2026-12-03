import type { AttributeOption } from "@/components/attribute-panel";
import type { Category } from "@/components/category-select";
import ProductForm from "@/components/product-form";
import type { ProductFormData } from "@/components/product-form";
import type { Option } from "@/components/tag-select";
import { Head, useForm } from "@inertiajs/react";
import type { FormEvent } from "react";

interface Props {
    categories: Category[];
    productOptions: Option[];
    attributeOptions: AttributeOption[];
}

export default function ProductCreate({ categories, productOptions, attributeOptions }: Props) {
    const form = useForm<ProductFormData>({
        name: "",
        sku: "",
        description: "",
        price: "",
        stock: "0",
        image: null,
        is_active: true,
        weight: "0",
        height: "0",
        width: "0",
        length: "0",
        tax_status: "taxable",
        tax_class: "standard",
        category_ids: [],
        up_sell_ids: [],
        cross_sell_ids: [],
        use_for_variation: false,
        attribute_value_ids: [],
        variations: [],
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        form.post("/products", { forceFormData: true });
    };

    return (
        <>
            <Head title="Tambah Produk" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <ProductForm
                    form={form}
                    onSubmit={submit}
                    title="Add Product"
                    categories={categories}
                    productOptions={productOptions}
                    attributeOptions={attributeOptions}
                />
            </div>
        </>
    );
}

ProductCreate.layout = {
    breadcrumbs: [
        { title: "Produk Management", href: "/products" },
        { title: "Tambah Produk", href: "/products/create" },
    ],
};