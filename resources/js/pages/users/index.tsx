import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Head, router } from "@inertiajs/react";
import { useState } from "react";

type User = {
    id: number;
    name: string;
    email: string;
    role: string;
    status: string;
    s_url: string;
    e_url: string;
    d_url: string;
};
interface Props {
    filters: {
        search?: string;
    };
    users: {
        data: User[];
        links: { url: string | null; label: string; active: boolean }[];
    };
    c_url: string;
    errors?: {
        delete?: string;
    };
}

export default function UserIndex({ users, c_url, filters = {}, errors }: Props) {
    const [search, setSearch] = useState(filters.search || "");
    const userRows = users?.data ?? [];

    const handleDelete = (url: string) => {
        if (confirm("Yakin ingin menghapus user ini?")) {
            router.delete(url, { preserveScroll: true });
        }
    };

    return (
        <>
            <Head title="Users" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                    <div className="mb-4 flex items-center justify-between p-4">
                        <h1 className="text-lg font-semibold">Daftar User</h1>

                        {c_url && (
                            <a
                                href={c_url}
                                className="inline-flex items-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                            >
                                Tambah User
                            </a>
                        )}
                    </div>

                    {errors?.delete && (
                        <p className="mb-4 px-4 text-sm text-destructive">{errors.delete}</p>
                    )}

                    <div className="mb-4">
                        <Input
                            value={search}
                            placeholder="Cari nama atau email..."
                            onChange={(e) => {
                                const value = e.target.value;
                                setSearch(value);

                                router.get(
                                    "/users",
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

                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>ID</TableHead>
                                <TableHead>Nama</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {users.data.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell>{user.id}</TableCell>
                                    <TableCell>{user.name}</TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell>{user.role}</TableCell>
                                    <TableCell>{user.status === "aktif" ? "Aktif" : "Nonaktif"}</TableCell>
                                    <TableCell>
                                        <div className="flex gap-2">
                                            {user.s_url && (
                                                <a
                                                    href={user.s_url}
                                                    className="text-primary hover:underline"
                                                >
                                                    Detail
                                                </a>
                                            )}
                                            {user.e_url && (
                                                <a
                                                    href={user.e_url}
                                                    className="text-primary hover:underline"
                                                >
                                                    Edit
                                                </a>
                                            )}
                                            {user.d_url && (
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(user.d_url)}
                                                    className="text-destructive hover:underline"
                                                >
                                                    Hapus
                                                </button>
                                            )}
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>

                    <div className="flex justify-end gap-2 p-4">
                        <button
                            type="button"
                            disabled={!users.links[0]?.url}
                            onClick={() =>
                                router.get(users.links[0].url!, {}, { preserveState: true })
                            }
                            className="rounded-lg border px-3 py-1 text-sm hover:bg-muted disabled:opacity-50"
                        >
                            Sebelumnya
                        </button>
                        <button
                            type="button"
                            disabled={!users.links[users.links.length - 1]?.url}
                            onClick={() =>
                                router.get(
                                    users.links[users.links.length - 1].url!,
                                    {},
                                    { preserveState: true },
                                )
                            }
                            className="rounded-lg border px-3 py-1 text-sm hover:bg-muted disabled:opacity-50"
                        >
                            Berikutnya
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}

UserIndex.layout = {
    breadcrumbs: [
        {
            title: "Users Management",
            href: "users",
        },
    ],
};