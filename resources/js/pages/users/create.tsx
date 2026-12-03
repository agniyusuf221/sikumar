import { Input } from "@/components/ui/input";
import { Head, Link, useForm } from "@inertiajs/react";
import type { FormEvent } from "react";

export default function UserCreate() {
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
        role: "user",
        status: "aktif",
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post("/users");
    };

    return (
        <>
            <Head title="Tambah User" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                    <h1 className="mb-6 text-lg font-semibold">Tambah User</h1>

                    <form onSubmit={submit} className="grid max-w-2xl gap-4">
                        <div className="grid gap-1">
                            <label htmlFor="name" className="text-sm font-medium">Nama</label>
                            <Input
                                id="name"
                                value={data.name}
                                onChange={(e) => setData("name", e.target.value)}
                            />
                            {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                        </div>

                        <div className="grid gap-1">
                            <label htmlFor="email" className="text-sm font-medium">Email</label>
                            <Input
                                id="email"
                                type="email"
                                value={data.email}
                                onChange={(e) => setData("email", e.target.value)}
                            />
                            {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="grid gap-1">
                                <label htmlFor="password" className="text-sm font-medium">Password</label>
                                <Input
                                    id="password"
                                    type="password"
                                    value={data.password}
                                    onChange={(e) => setData("password", e.target.value)}
                                />
                                {errors.password && (
                                    <p className="text-sm text-destructive">{errors.password}</p>
                                )}
                            </div>
                            <div className="grid gap-1">
                                <label htmlFor="password_confirmation" className="text-sm font-medium">
                                    Konfirmasi Password
                                </label>
                                <Input
                                    id="password_confirmation"
                                    type="password"
                                    value={data.password_confirmation}
                                    onChange={(e) => setData("password_confirmation", e.target.value)}
                                />
                            </div>
                        </div>

                                                <div className="grid gap-1">
                            <label htmlFor="role" className="text-sm font-medium">Role</label>
                            <select
                                id="role"
                                value={data.role}
                                onChange={(e) => setData("role", e.target.value)}
                                className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm"
                            >
                                <option value="admin">admin</option>
                                <option value="manager">manager</option>
                                <option value="user">user</option>
                            </select>
                            {errors.role && <p className="text-sm text-destructive">{errors.role}</p>}
                        </div>

                        <label className="flex items-center gap-2 text-sm">
                            <input
                                type="checkbox"
                                checked={data.status === "aktif"}
                                onChange={(e) =>
                                    setData("status", e.target.checked ? "aktif" : "nonaktif")
                                }
                            />
                            User aktif
                        </label>
                        {errors.status && <p className="text-sm text-destructive">{errors.status}</p>}

                        <div className="flex gap-2">
                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90 disabled:opacity-50"
                            >
                                Simpan
                            </button>
                            <Link
                                href="/users"
                                className="inline-flex items-center rounded-lg border px-4 py-2 text-sm hover:bg-muted"
                            >
                                Batal
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}

UserCreate.layout = {
    breadcrumbs: [
        { title: "Users Management", href: "/users" },
        { title: "Tambah User", href: "/users/create" },
    ],
};