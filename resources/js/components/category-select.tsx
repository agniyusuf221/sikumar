export type Category = {
    id: number;
    name: string;
};

interface Props {
    categories: Category[];
    value: number[];
    onChange: (ids: number[]) => void;
    error?: string;
}

export default function CategorySelect({ categories, value, onChange, error }: Props) {
    const selected = categories.filter((c) => value.includes(c.id));
    const available = categories.filter((c) => !value.includes(c.id));

    return (
        <div className="grid gap-1">
            <label htmlFor="category" className="text-sm font-medium">Select Category</label>

            <div className="flex min-h-9 flex-wrap items-center gap-1.5 rounded-md border border-input px-2 py-1">
                {selected.map((category) => (
                    <span
                        key={category.id}
                        className="inline-flex items-center gap-1 rounded bg-blue-600 px-2 py-0.5 text-xs font-medium text-white"
                    >
                        {category.name}
                        <button
                            type="button"
                            aria-label={`Hapus ${category.name}`}
                            onClick={() => onChange(value.filter((id) => id !== category.id))}
                            className="hover:text-red-200"
                        >
                            ×
                        </button>
                    </span>
                ))}

                <select
                    id="category"
                    value=""
                    disabled={available.length === 0}
                    onChange={(e) => {
                        const id = Number(e.target.value);
                        if (id) {
                            onChange([...value, id]);
                        }
                    }}
                    className="min-w-24 flex-1 bg-transparent py-1 text-sm outline-none disabled:opacity-50"
                >
                    <option value="">
                        {available.length === 0
                            ? "Semua dipilih"
                            : selected.length === 0
                              ? "Pilih kategori..."
                              : "Tambah..."}
                    </option>
                    {available.map((category) => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}
        </div>
    );
}