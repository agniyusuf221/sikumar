import { Head, Link } from "@inertiajs/react";

type User = {
    id: number;
    name: string;
    email: string;
    role: string;
    status: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
};

interface Props {
    user: User;
}

const formatTanggal = (value: string) =>
    new Date(value).toLocaleString("id-ID", {
        dateStyle: "long",
        timeStyle: "short",
    });

export default function UserShow({ user }: Props) {
    const details = [
        { label: "Nama", value: user.name },
        { label: "Email", value: user.email },
        { label: "Role", value: user.role },
        { label: "Status", value: user.status === "aktif" ? "Aktif" : "Nonaktif" },
        {
            label: "Verifikasi Email",
            value: user.email_verified_at
                ? `Terverifikasi (${formatTanggal(user.email_verified_at)})`
                : "Belum terverifikasi",
        },
        { label: "Dibuat", value: formatTanggal(user.created_at) },
        { label: "Terakhir diubah", value: formatTanggal(user.updated_at) },
    ];

    return (
        <>
            <Head title={`Detail ${user.name}`} />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                    <h1 className="mb-6 text-lg font-semibold">Detail User</h1>

                    <dl className="grid max-w-2xl gap-3">
                        {details.map((item) => (
                            <div key={item.label}>
                                <dt className="text-xs text-muted-foreground">{item.label}</dt>
                                <dd className="text-sm font-medium">{item.value}</dd>
                            </div>
                        ))}
                    </dl>

                    <div className="mt-6 flex gap-2">
                        <Link
                            href={`/users/${user.id}/edit`}
                            className="inline-flex items-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90"
                        >
                            Edit
                        </Link>
                        <Link
                            href="/users"
                            className="inline-flex items-center rounded-lg border px-4 py-2 text-sm hover:bg-muted"
                        >
                            Kembali
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}

UserShow.layout = {
    breadcrumbs: [
        { title: "Users Management", href: "/users" },
        { title: "Detail User", href: "#" },
    ],
};