import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import ProductDetail from "@/components/product-detail";
import type { ProductDetailData } from "@/components/product-detail";
import { Head, Link, router } from "@inertiajs/react";
import {
    ChevronLeft,
    ChevronRight,
    Eye,
    ImageOff,
    Package,
    Pencil,
    Plus,
    Search,
    Trash2,
} from "lucide-react";
import { useState } from "react";

type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

interface Props {
    products: {
        data: ProductDetailData[];
        links: PaginationLink[];
        from: number | null;
        to: number | null;
        total: number;
        current_page: number;
        last_page: number;
    };
    filters: {
        search?: string;
    };
}

const formatRupiah = (value: string | number) =>
    Number(value).toLocaleString("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    });

const pageButton =
    "inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-sm hover:bg-muted";
const pageButtonDisabled =
    "inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-sm opacity-50";

export default function ProductIndex({ products, filters = {} }: Props) {
    const [search, setSearch] = useState(filters.search || "");
    const [detail, setDetail] = useState<ProductDetailData | null>(null);

    const rows = products?.data ?? [];
    const links = products?.links ?? [];
    const prev = links[0];
    const next = links[links.length - 1];

    const handleDelete = (productId: number) => {
        router.delete(`/products/${productId}`, { preserveScroll: true });
    };

    return (
        <>
            <Head title="Produk" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="relative overflow-hidden rounded-xl border border-sidebar-border/70 shadow-sm dark:border-sidebar-border">
                    <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                        <div>
                            <h1 className="text-xl font-semibold">Daftar Produk</h1>
                            <p className="text-sm text-muted-foreground">
                                {products.total} produk
                                {filters.search ? ` untuk "${filters.search}"` : " terdaftar"}
                            </p>
                        </div>
                        <Link
                            href="/products/create"
                            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
                        >
                            <Plus className="size-4" />
                            Tambah Produk
                        </Link>
                    </div>

                    <div className="px-5 pb-4">
                        <div className="relative">
                            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                className="pl-9"
                                value={search}
                                placeholder="Cari nama atau SKU..."
                                onChange={(e) => {
                                    const value = e.target.value;
                                    setSearch(value);

                                    router.get(
                                        "/products",
                                        { search: value || undefined },
                                        {
                                            preserveState: true,
                                            preserveScroll: true,
                                            replace: true,
                                        },
                                    );
                                }}
                            />
                        </div>
                    </div>

                    <Table>
                        <TableHeader>
                            <TableRow className="bg-muted/40">
                                <TableHead className="w-14 pl-5">ID</TableHead>
                                <TableHead>Produk</TableHead>
                                <TableHead>Kategori</TableHead>
                                <TableHead>Harga</TableHead>
                                <TableHead>Stok</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {rows.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={7} className="py-12 text-center">
                                        <div className="flex flex-col items-center gap-2 text-muted-foreground">
                                            <Package className="size-8" />
                                            <span className="text-sm">Belum ada produk.</span>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            )}
                            {rows.map((product) => (
                                <TableRow key={product.id}>
                                    <TableCell className="pl-5 text-muted-foreground">
                                        {product.id}
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            {product.image ? (
                                                <img
                                                    src={`/storage/${product.image}`}
                                                    alt={product.name}
                                                    className="size-12 rounded-lg border object-cover"
                                                />
                                            ) : (
                                                <div className="flex size-12 items-center justify-center rounded-lg border bg-muted text-muted-foreground">
                                                    <ImageOff className="size-5" />
                                                </div>
                                            )}
                                            <div className="grid">
                                                <span className="font-medium">{product.name}</span>
                                                <span className="text-xs text-muted-foreground">
                                                    {product.sku ?? "Tanpa SKU"}
                                                </span>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        {product.categories?.length ? (
                                            <div className="flex flex-wrap gap-1">
                                                {product.categories.map((category) => (
                                                    <span
                                                        key={category.id}
                                                        className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
                                                    >
                                                        {category.name}
                                                    </span>
                                                ))}
                                            </div>
                                        ) : (
                                            <span className="text-muted-foreground">-</span>
                                        )}
                                    </TableCell>
                                    <TableCell className="font-medium">
                                        {formatRupiah(product.price)}
                                    </TableCell>
                                    <TableCell
                                        className={
                                            product.stock === 0
                                                ? "font-semibold text-red-600"
                                                : product.stock <= 10
                                                  ? "font-semibold text-amber-600"
                                                  : ""
                                        }
                                    >
                                        {product.stock}
                                    </TableCell>
                                    <TableCell>
                                        <span
                                            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                                product.is_active
                                                    ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                                                    : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                                            }`}
                                        >
                                            {product.is_active ? "Aktif" : "Nonaktif"}
                                        </span>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Button
                                                variant="outline"
                                                size="icon"
                                                className="size-8 text-blue-600 hover:text-blue-700"
                                                title="Detail"
                                                aria-label={`Detail ${product.name}`}
                                                onClick={() => setDetail(product)}
                                            >
                                                <Eye className="size-4" />
                                            </Button>

                                            <Link
                                                href={`/products/${product.id}/edit`}
                                                title="Edit"
                                                aria-label={`Edit ${product.name}`}
                                                className="inline-flex size-8 items-center justify-center rounded-md border text-amber-600 hover:bg-muted hover:text-amber-700"
                                            >
                                                <Pencil className="size-4" />
                                            </Link>

                                            <AlertDialog>
                                                <AlertDialogTrigger asChild>
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="size-8 text-red-600 hover:bg-red-50 hover:text-red-700"
                                                        title="Hapus"
                                                        aria-label={`Hapus ${product.name}`}
                                                    >
                                                        <Trash2 className="size-4" />
                                                    </Button>
                                                </AlertDialogTrigger>
                                                <AlertDialogContent>
                                                    <AlertDialogHeader>
                                                        <AlertDialogTitle>Konfirmasi Hapus</AlertDialogTitle>
                                                        <AlertDialogDescription>
                                                            Apakah Anda yakin ingin menghapus produk{" "}
                                                            <strong>{product.name}</strong>?
                                                        </AlertDialogDescription>
                                                    </AlertDialogHeader>
                                                    <AlertDialogFooter>
                                                        <AlertDialogCancel>Batal</AlertDialogCancel>
                                                        <AlertDialogAction
                                                            onClick={() => handleDelete(product.id)}
                                                            className="bg-destructive text-white hover:bg-destructive/90"
                                                        >
                                                            Hapus
                                                        </AlertDialogAction>
                                                    </AlertDialogFooter>
                                                </AlertDialogContent>
                                            </AlertDialog>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t p-4">
                        <p className="text-sm text-muted-foreground">
                            {products.total > 0
                                ? `Menampilkan ${products.from}-${products.to} dari ${products.total} produk`
                                : "Tidak ada data"}
                        </p>

                        <div className="flex items-center gap-2">
                            {prev?.url ? (
                                <Link href={prev.url} className={pageButton}>
                                    <ChevronLeft className="size-4" />
                                    Sebelumnya
                                </Link>
                            ) : (
                                <span className={pageButtonDisabled}>
                                    <ChevronLeft className="size-4" />
                                    Sebelumnya
                                </span>
                            )}

                            <span className="px-2 text-sm text-muted-foreground">
                                Halaman {products.current_page} dari {products.last_page}
                            </span>

                            {next?.url ? (
                                <Link href={next.url} className={pageButton}>
                                    Berikutnya
                                    <ChevronRight className="size-4" />
                                </Link>
                            ) : (
                                <span className={pageButtonDisabled}>
                                    Berikutnya
                                    <ChevronRight className="size-4" />
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {}
            <Dialog
                open={detail !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setDetail(null);
                    }
                }}
            >
                <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
                    <DialogHeader>
                        <DialogTitle>Detail Produk</DialogTitle>
                        <DialogDescription>
                            Informasi lengkap produk {detail ? `#${detail.id}` : ""}
                        </DialogDescription>
                    </DialogHeader>

                    {detail && <ProductDetail product={detail} />}

                    <DialogFooter>
                        {detail && (
                            <Link
                                href={`/products/${detail.id}/edit`}
                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                            >
                                <Pencil className="size-4" />
                                Edit
                            </Link>
                        )}
                        <DialogClose asChild>
                            <Button variant="outline">Tutup</Button>
                        </DialogClose>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}

ProductIndex.layout = {
    breadcrumbs: [
        {
            title: "Produk Management",
            href: "/products",
        },
    ],
};