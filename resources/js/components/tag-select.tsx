export type Option = {
    id: number;
    name: string;
};

interface Props {
    id: string;
    label: string;
    options: Option[];
    value: number[];
    onChange: (ids: number[]) => void;
    placeholder?: string;
    error?: string;
}

export default function TagSelect({
    id,
    label,
    options,
    value,
    onChange,
    placeholder = "Pilih...",
    error,
}: Props) {
    const selected = options.filter((option) => value.includes(option.id));
    const available = options.filter((option) => !value.includes(option.id));

    return (
        <div className="grid gap-1">
            <label htmlFor={id} className="text-sm font-medium">{label}</label>

            <div className="flex min-h-9 flex-wrap items-center gap-1.5 rounded-md border border-input px-2 py-1">
                {selected.map((option) => (
                    <span
                        key={option.id}
                        className="inline-flex items-center gap-1 rounded bg-blue-600 px-2 py-0.5 text-xs font-medium text-white"
                    >
                        {option.name}
                        <button
                            type="button"
                            aria-label={`Hapus ${option.name}`}
                            onClick={() => onChange(value.filter((optionId) => optionId !== option.id))}
                            className="hover:text-red-200"
                        >
                            ×
                        </button>
                    </span>
                ))}

                <select
                    id={id}
                    value=""
                    disabled={available.length === 0}
                    onChange={(e) => {
                        const optionId = Number(e.target.value);
                        if (optionId) {
                            onChange([...value, optionId]);
                        }
                    }}
                    className="min-w-24 flex-1 bg-transparent py-1 text-sm outline-none disabled:opacity-50"
                >
                    <option value="">
                        {available.length === 0
                            ? "Tidak ada pilihan lagi"
                            : selected.length === 0
                              ? placeholder
                              : "Tambah..."}
                    </option>
                    {available.map((option) => (
                        <option key={option.id} value={option.id}>
                            {option.name}
                        </option>
                    ))}
                </select>
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}
        </div>
    );
}