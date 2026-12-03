import AttributePanel from "@/components/attribute-panel";
import type { AttributeOption } from "@/components/attribute-panel";
import CategorySelect from "@/components/category-select";
import type { Category } from "@/components/category-select";
import ImageUpload from "@/components/image-upload";
import TagSelect from "@/components/tag-select";
import type { Option } from "@/components/tag-select";
import ToggleSwitch from "@/components/toggle-switch";
import { Input } from "@/components/ui/input";
import VariationPanel from "@/components/variation-panel";
import type { VariationInput } from "@/components/variation-panel";
import { Link } from "@inertiajs/react";
import type { useForm } from "@inertiajs/react";
import { Star, X } from "lucide-react";
import type { FormEvent } from "react";

export type ProductFormData = {
    _method?: string;
    name: string;
    sku: string;
    description: string;
    price: string;
    stock: string;
    image: File | null;
    is_active: boolean;
    weight: string;
    height: string;
    width: string;
    length: string;
    tax_status: string;
    tax_class: string;
    category_ids: number[];
    up_sell_ids: number[];
    cross_sell_ids: number[];
    use_for_variation: boolean;
    attribute_value_ids: number[];
    variations: VariationInput[];
};

type ProductFormInstance = ReturnType<typeof useForm<ProductFormData>>;

const dimensionFields = [
    { key: "weight", label: "Weight (kg)" },
    { key: "height", label: "Height (cm)" },
    { key: "width", label: "Width (cm)" },
    { key: "length", label: "Length (cm)" },
] as const;

const taxStatusOptions = [
    { value: "taxable", label: "Taxable" },
    { value: "shipping", label: "Shipping only" },
    { value: "none", label: "None" },
];

const taxClassOptions = [
    { value: "standard", label: "Standard" },
    { value: "reduced", label: "Reduced rate" },
    { value: "zero", label: "Zero rate" },
];

interface Props {
    form: ProductFormInstance;
    onSubmit: (e: FormEvent) => void;
    title: string;
    categories: Category[];
    productOptions: Option[];
    attributeOptions: AttributeOption[];
    existingImage?: string | null;
}

export default function ProductForm({
    form,
    onSubmit,
    title,
    categories,
    productOptions,
    attributeOptions,
    existingImage = null,
}: Props) {
    const { data, setData, errors, processing } = form;

    const productChoices = productOptions.map((p) => ({
        id: p.id,
        name: `${p.name} (#${p.id})`,
    }));

    return (
        <form
            onSubmit={onSubmit}
            className="mx-auto w-full max-w-5xl rounded-xl border border-sidebar-border/70 dark:border-sidebar-border"
        >
            <div className="flex items-center justify-between border-b px-6 py-4">
                <h1 className="text-lg font-semibold">{title}</h1>
                <Link
                    href="/products"
                    aria-label="Close"
                    className="text-muted-foreground hover:text-foreground"
                >
                    <X className="size-5" />
                </Link>
            </div>

            <div className="grid gap-6 p-6">
                {/* Baris atas: empat kolom */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <div className="grid content-start gap-4">
                        <div className="grid gap-1">
                            <label htmlFor="name" className="flex items-center justify-between text-sm font-medium">
                                Item Name
                                <Star className="size-3.5 fill-blue-600 text-blue-600" />
                            </label>
                            <Input
                                id="name"
                                value={data.name}
                                onChange={(e) => setData("name", e.target.value)}
                            />
                            {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                        </div>

                        <CategorySelect
                            categories={categories}
                            value={data.category_ids}
                            onChange={(ids) => setData("category_ids", ids)}
                            error={errors.category_ids}
                        />

                        <div className="grid gap-1">
                            <label htmlFor="sku" className="text-sm font-medium">SKU</label>
                            <Input
                                id="sku"
                                value={data.sku}
                                onChange={(e) => setData("sku", e.target.value)}
                            />
                            {errors.sku && <p className="text-sm text-destructive">{errors.sku}</p>}
                        </div>
                    </div>

                    <div className="grid content-start gap-4">
                        <TagSelect
                            id="up_sells"
                            label="Up Sells"
                            options={productChoices}
                            value={data.up_sell_ids}
                            onChange={(ids) => setData("up_sell_ids", ids)}
                            placeholder="Pilih produk..."
                            error={errors.up_sell_ids}
                        />
                        <TagSelect
                            id="cross_sells"
                            label="Cross Sells"
                            options={productChoices}
                            value={data.cross_sell_ids}
                            onChange={(ids) => setData("cross_sell_ids", ids)}
                            placeholder="Pilih produk..."
                            error={errors.cross_sell_ids}
                        />
                    </div>

                    <div className="flex flex-col gap-1">
                        <label htmlFor="description" className="text-sm font-medium">Description</label>
                        <textarea
                            id="description"
                            value={data.description}
                            onChange={(e) => setData("description", e.target.value)}
                            className="min-h-40 w-full flex-1 rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                        />
                        {errors.description && (
                            <p className="text-sm text-destructive">{errors.description}</p>
                        )}
                    </div>

                    <ImageUpload
                        file={data.image}
                        existingUrl={existingImage}
                        onChange={(file) => setData("image", file)}
                        error={errors.image}
                    />
                </div>

                {/* Harga, stok, dan status (tidak ada di gambar, tetapi ada di tabel) */}
                <div className="grid gap-4 md:grid-cols-3">
                    <div className="grid gap-1">
                        <label htmlFor="price" className="text-sm font-medium">Harga</label>
                        <Input
                            id="price"
                            type="number"
                            min="0"
                            value={data.price}
                            onChange={(e) => setData("price", e.target.value)}
                        />
                        {errors.price && <p className="text-sm text-destructive">{errors.price}</p>}
                    </div>
                    <div className="grid gap-1">
                        <label htmlFor="stock" className="text-sm font-medium">Stok</label>
                        <Input
                            id="stock"
                            type="number"
                            min="0"
                            value={data.stock}
                            onChange={(e) => setData("stock", e.target.value)}
                        />
                        {errors.stock && <p className="text-sm text-destructive">{errors.stock}</p>}
                    </div>
                    <div className="flex items-end pb-2">
                        <ToggleSwitch
                            checked={data.is_active}
                            onChange={(checked) => setData("is_active", checked)}
                            label="Produk aktif"
                        />
                    </div>
                </div>

                {/* Dimension and Tax */}
                <div className="rounded-lg border">
                    <div className="border-b bg-muted/50 px-4 py-2 text-sm font-medium">
                        Dimension and Tax
                    </div>
                    <div className="grid gap-4 p-4 sm:grid-cols-3 lg:grid-cols-6">
                        {dimensionFields.map(({ key, label }) => (
                            <div key={key} className="grid content-start gap-1">
                                <label htmlFor={key} className="text-sm font-medium">{label}</label>
                                <Input
                                    id={key}
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={data[key]}
                                    onChange={(e) => setData(key, e.target.value)}
                                />
                                {errors[key] && (
                                    <p className="text-sm text-destructive">{errors[key]}</p>
                                )}
                            </div>
                        ))}

                        <div className="grid content-start gap-1">
                            <label htmlFor="tax_status" className="text-sm font-medium">Tax Status</label>
                            <select
                                id="tax_status"
                                value={data.tax_status}
                                onChange={(e) => setData("tax_status", e.target.value)}
                                className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm"
                            >
                                {taxStatusOptions.map((opt) => (
                                    <option key={opt.value} value={opt.value}>
                                        {opt.label}
                                    </option>
                                ))}
                            </select>
                            {errors.tax_status && (
                                <p className="text-sm text-destructive">{errors.tax_status}</p>
                            )}
                        </div>
                        <div className="grid content-start gap-1">
                            <label htmlFor="tax_class" className="text-sm font-medium">Tax Class</label>
                            <select
                                id="tax_class"
                                value={data.tax_class}
                                onChange={(e) => setData("tax_class", e.target.value)}
                                className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm"
                            >
                                {taxClassOptions.map((opt) => (
                                    <option key={opt.value} value={opt.value}>
                                        {opt.label}
                                    </option>
                                ))}
                            </select>
                            {errors.tax_class && (
                                <p className="text-sm text-destructive">{errors.tax_class}</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Attributes dan variasi */}
                <div className="grid gap-3 rounded-lg border p-3">
                    <AttributePanel
                        attributes={attributeOptions}
                        value={data.attribute_value_ids}
                        onChange={(ids) =>
                            setData((prev) => ({
                                ...prev,
                                attribute_value_ids: ids,
                                variations: prev.variations.map((row) => ({
                                    ...row,
                                    value_ids: row.value_ids.filter((id) => ids.includes(id)),
                                })),
                            }))
                        }
                        useForVariation={data.use_for_variation}
                        onUseForVariationChange={(checked) =>
                            setData((prev) => ({
                                ...prev,
                                use_for_variation: checked,
                                variations: checked ? prev.variations : [],
                            }))
                        }
                        error={errors.attribute_value_ids}
                    />

                    {data.use_for_variation && (
                        <VariationPanel
                            attributes={attributeOptions}
                            selectedValueIds={data.attribute_value_ids}
                            value={data.variations}
                            onChange={(rows) => setData("variations", rows)}
                            errors={errors as Record<string, string | undefined>}
                        />
                    )}
                </div>
            </div>

            <div className="flex justify-end gap-2 border-t px-6 py-4">
                <Link
                    href="/products"
                    className="inline-flex items-center rounded-lg bg-gray-500 px-4 py-2 text-sm font-medium text-white hover:bg-gray-600"
                >
                    Close
                </Link>
                <button
                    type="submit"
                    disabled={processing}
                    className="inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                >
                    Save
                </button>
            </div>
        </form>
    );
}