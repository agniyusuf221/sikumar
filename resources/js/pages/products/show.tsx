import ProductDetail from "@/components/product-detail";
import type { ProductDetailData } from "@/components/product-detail";
import { Head, Link } from "@inertiajs/react";
import { ArrowLeft, Pencil } from "lucide-react";

interface Props {
    product: ProductDetailData;
}

export default function ProductShow({ product }: Props) {
    return (
        <>
            <Head title={`Detail ${product.name}`} />
            <div className="flex flex-1 items-start justify-center rounded-xl bg-muted/40 p-4 md:p-8">
                <div className="w-full max-w-3xl rounded-2xl border bg-background p-6 shadow-xl">
                    <div className="mb-5 flex items-center justify-between">
                        <div>
                            <h1 className="text-lg font-semibold">Detail Produk</h1>
                            <p className="text-sm text-muted-foreground">
                                Informasi lengkap produk #{product.id}
                            </p>
                        </div>
                        <Link
                            href="/products"
                            className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm hover:bg-muted"
                        >
                            <ArrowLeft className="size-4" />
                            Kembali
                        </Link>
                    </div>

                    <ProductDetail product={product} />

                    <div className="mt-6 flex justify-end gap-2 border-t pt-4">
                        <Link
                            href="/products"
                            className="inline-flex items-center rounded-lg border px-4 py-2 text-sm hover:bg-muted"
                        >
                            Tutup
                        </Link>
                        <Link
                            href={`/products/${product.id}/edit`}
                            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                        >
                            <Pencil className="size-4" />
                            Edit
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}

ProductShow.layout = {
    breadcrumbs: [
        { title: "Produk Management", href: "/products" },
        { title: "Detail Produk", href: "#" },
    ],
};