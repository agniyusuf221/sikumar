import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { ImageOff } from "lucide-react";
import type { ReactNode } from "react";

type Related = { id: number; name: string };

type AttributeValue = {
    id: number;
    value: string;
    attribute: { id: number; name: string } | null;
};

type Variation = {
    id: number;
    sku: string | null;
    price: string | null;
    stock: number | null;
    values: AttributeValue[];
};

export type ProductDetailData = {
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
    created_at: string;
    updated_at: string;
    categories: Related[];
    up_sells: Related[];
    cross_sells: Related[];
    attribute_values: AttributeValue[];
    variations: Variation[];
};

const taxStatusLabel: Record<string, string> = {
    taxable: "Taxable",
    shipping: "Shipping only",
    none: "None",
};

const taxClassLabel: Record<string, string> = {
    standard: "Standard",
    reduced: "Reduced rate",
    zero: "Zero rate",
};

const formatRupiah = (value: string | number) =>
    Number(value).toLocaleString("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    });

const formatTanggal = (value: string) =>
    new Date(value).toLocaleString("id-ID", {
        dateStyle: "long",
        timeStyle: "short",
    });

const variationLabel = (variation: Variation) =>
    [...(variation.values ?? [])]
        .sort((a, b) => (a.attribute?.id ?? 0) - (b.attribute?.id ?? 0))
        .map((v) => `${v.attribute?.name ?? "-"}: ${v.value}`)
        .join(" / ");

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className="overflow-hidden rounded-xl border">
            <h3 className="border-b bg-muted/50 px-4 py-2 text-sm font-semibold">{title}</h3>
            <div className="grid gap-3 p-4">{children}</div>
        </section>
    );
}

function Row({ label, value }: { label: string; value: ReactNode }) {
    return (
        <div className="flex items-start justify-between gap-4 text-sm">
            <span className="text-muted-foreground">{label}</span>
            <span className="text-right font-medium">{value}</span>
        </div>
    );
}

function Tags({ items, empty = "-" }: { items: string[]; empty?: string }) {
    if (items.length === 0) {
        return <span className="text-sm text-muted-foreground">{empty}</span>;
    }

    return (
        <div className="flex flex-wrap gap-1.5">
            {items.map((item, index) => (
                <span
                    key={`${item}-${index}`}
                    className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
                >
                    {item}
                </span>
            ))}
        </div>
    );
}

export default function ProductDetail({ product }: { product: ProductDetailData }) {
    const categories = (product.categories ?? []).map((c) => c.name);
    const upSells = (product.up_sells ?? []).map((p) => `${p.name} (#${p.id})`);
    const crossSells = (product.cross_sells ?? []).map((p) => `${p.name} (#${p.id})`);
    const variations = product.variations ?? [];

    const groups = (product.attribute_values ?? []).reduce<Record<string, string[]>>(
        (result, v) => {
            const name = v.attribute?.name ?? "-";
            result[name] = [...(result[name] ?? []), v.value];
            return result;
        },
        {},
    );
    const attributeGroups = Object.entries(groups);

    const stockClass =
        product.stock === 0
            ? "text-red-600"
            : product.stock <= 10
              ? "text-amber-600"
              : "text-foreground";

    return (
        <div className="grid gap-5">
            <div className="flex flex-col gap-5 sm:flex-row">
                <div className="size-40 shrink-0 overflow-hidden rounded-xl border bg-muted">
                    {product.image ? (
                        <img
                            src={`/storage/${product.image}`}
                            alt={product.name}
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                            <ImageOff className="size-8" />
                        </div>
                    )}
                </div>

                <div className="grid content-start gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-xl font-semibold">{product.name}</h2>
                        <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                product.is_active
                                    ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                                    : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                            }`}
                        >
                            {product.is_active ? "Aktif" : "Nonaktif"}
                        </span>
                    </div>

                    <Tags items={categories} empty="Tanpa kategori" />

                    <p className="text-2xl font-bold">{formatRupiah(product.price)}</p>

                    <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground">
                        <span>
                            SKU: <span className="font-medium text-foreground">{product.sku ?? "-"}</span>
                        </span>
                        <span>
                            Stok: <span className={`font-semibold ${stockClass}`}>{product.stock}</span>
                        </span>
                        <span>ID: #{product.id}</span>
                    </div>
                </div>
            </div>

            <Section title="Deskripsi">
                <p className="whitespace-pre-line text-sm">
                    {product.description || "Tidak ada deskripsi."}
                </p>
            </Section>

            <div className="grid gap-4 md:grid-cols-2">
                <Section title="Dimension and Tax">
                    <Row label="Weight" value={`${Number(product.weight)} kg`} />
                    <Row
                        label="Dimensi (P x L x T)"
                        value={`${Number(product.length)} x ${Number(product.width)} x ${Number(product.height)} cm`}
                    />
                    <Row
                        label="Tax Status"
                        value={taxStatusLabel[product.tax_status] ?? product.tax_status}
                    />
                    <Row
                        label="Tax Class"
                        value={taxClassLabel[product.tax_class] ?? product.tax_class}
                    />
                </Section>

                <Section title="Produk Terkait">
                    <div className="grid gap-1">
                        <span className="text-xs text-muted-foreground">Up Sells</span>
                        <Tags items={upSells} />
                    </div>
                    <div className="grid gap-1">
                        <span className="text-xs text-muted-foreground">Cross Sells</span>
                        <Tags items={crossSells} />
                    </div>
                </Section>
            </div>

            {(attributeGroups.length > 0 || variations.length > 0) && (
                <Section title="Atribut dan Variasi">
                    {attributeGroups.map(([name, values]) => (
                        <div key={name} className="flex flex-wrap items-center gap-2">
                            <span className="rounded bg-blue-600 px-2 py-0.5 text-xs font-medium text-white">
                                {name}
                            </span>
                            <Tags items={values} />
                        </div>
                    ))}

                    <p className="text-xs text-muted-foreground">
                        Use For Variation: {product.use_for_variation ? "Ya" : "Tidak"}
                    </p>

                    {variations.length > 0 && (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Variasi</TableHead>
                                    <TableHead>SKU</TableHead>
                                    <TableHead>Harga</TableHead>
                                    <TableHead>Stok</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {variations.map((variation) => (
                                    <TableRow key={variation.id}>
                                        <TableCell>{variationLabel(variation)}</TableCell>
                                        <TableCell>{variation.sku ?? "-"}</TableCell>
                                        <TableCell>
                                            {variation.price !== null
                                                ? formatRupiah(variation.price)
                                                : "Ikut produk"}
                                        </TableCell>
                                        <TableCell>{variation.stock ?? "Ikut produk"}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </Section>
            )}

            <p className="text-xs text-muted-foreground">
                Dibuat {formatTanggal(product.created_at)} · Terakhir diubah{" "}
                {formatTanggal(product.updated_at)}
            </p>
        </div>
    );
}