import type { AttributeOption } from "@/components/attribute-panel";
import { Input } from "@/components/ui/input";
import { ChevronDown, ChevronUp, X } from "lucide-react";
import { useState } from "react";

export type VariationInput = {
    sku: string;
    price: string;
    stock: string;
    value_ids: number[];
};

interface Props {
    attributes: AttributeOption[];
    selectedValueIds: number[];
    value: VariationInput[];
    onChange: (rows: VariationInput[]) => void;
    errors?: Record<string, string | undefined>;
}

export default function VariationPanel({
    attributes,
    selectedValueIds,
    value,
    onChange,
    errors = {},
}: Props) {
    const [expanded, setExpanded] = useState<number[]>([]);

    // Hanya atribut dan nilai yang dipilih di bagian Attributes yang boleh dipakai di variasi
    const active = attributes
        .map((attribute) => ({
            ...attribute,
            values: attribute.values.filter((v) => selectedValueIds.includes(v.id)),
        }))
        .filter((attribute) => attribute.values.length > 0);

    const chosenFor = (row: VariationInput, attribute: AttributeOption) =>
        row.value_ids.find((id) => attribute.values.some((v) => v.id === id)) ?? "";

    const updateRow = (index: number, changes: Partial<VariationInput>) =>
        onChange(value.map((row, i) => (i === index ? { ...row, ...changes } : row)));

    const handleChoose = (index: number, attribute: AttributeOption, raw: string) => {
        const row = value[index];
        const others = row.value_ids.filter(
            (id) => !attribute.values.some((v) => v.id === id),
        );
        updateRow(index, { value_ids: raw ? [...others, Number(raw)] : others });
    };

    const handleAdd = () => {
        onChange([
            ...value,
            {
                sku: "",
                price: "",
                stock: "",
                value_ids: active.map((attribute) => attribute.values[0].id),
            },
        ]);
    };

    const handleRemove = (index: number) => {
        onChange(value.filter((_, i) => i !== index));
        setExpanded(
            expanded.filter((i) => i !== index).map((i) => (i > index ? i - 1 : i)),
        );
    };

    const toggleExpanded = (index: number) =>
        setExpanded(
            expanded.includes(index)
                ? expanded.filter((i) => i !== index)
                : [...expanded, index],
        );

    if (active.length === 0) {
        return (
            <p className="text-sm text-muted-foreground">
                Pilih minimal satu nilai atribut di Attributes List terlebih dahulu.
            </p>
        );
    }

    return (
        <div className="grid gap-2">
            {value.length === 0 && (
                <p className="text-sm text-muted-foreground">Belum ada variasi.</p>
            )}

            {value.map((row, index) => {
                const open = expanded.includes(index);
                const incomplete = active.some((attribute) => chosenFor(row, attribute) === "");

                return (
                    <div key={index} className="rounded-md border">
                        <div className="flex flex-wrap items-center gap-3 p-2">
                            <span className="w-5 text-center text-xs text-muted-foreground">
                                {index + 1}
                            </span>

                            {active.map((attribute) => (
                                <div key={attribute.id} className="flex min-w-48 flex-1 items-stretch">
                                    <span className="flex items-center rounded-l-md bg-blue-600 px-3 text-xs font-medium text-white">
                                        {attribute.name}
                                    </span>
                                    <select
                                        value={chosenFor(row, attribute)}
                                        onChange={(e) => handleChoose(index, attribute, e.target.value)}
                                        className="h-9 w-full rounded-r-md border border-input bg-transparent px-3 text-sm"
                                    >
                                        <option value="">Pilih...</option>
                                        {attribute.values.map((v) => (
                                            <option key={v.id} value={v.id}>
                                                {v.value}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            ))}

                            <button
                                type="button"
                                aria-label={`Hapus variasi ${index + 1}`}
                                onClick={() => handleRemove(index)}
                                className="inline-flex size-6 items-center justify-center rounded-full bg-red-200 text-red-600 hover:bg-red-300"
                            >
                                <X className="size-3.5" />
                            </button>

                            <button
                                type="button"
                                aria-label={open ? "Tutup rincian" : "Buka rincian"}
                                onClick={() => toggleExpanded(index)}
                                className="text-muted-foreground hover:text-foreground"
                            >
                                {open ? (
                                    <ChevronUp className="size-5" />
                                ) : (
                                    <ChevronDown className="size-5" />
                                )}
                            </button>
                        </div>

                        {open && (
                            <div className="grid gap-3 border-t p-3 md:grid-cols-3">
                                <div className="grid gap-1">
                                    <label
                                        htmlFor={`variation_${index}_sku`}
                                        className="text-xs font-medium"
                                    >
                                        SKU
                                    </label>
                                    <Input
                                        id={`variation_${index}_sku`}
                                        value={row.sku}
                                        onChange={(e) => updateRow(index, { sku: e.target.value })}
                                    />
                                    {errors[`variations.${index}.sku`] && (
                                        <p className="text-sm text-destructive">
                                            {errors[`variations.${index}.sku`]}
                                        </p>
                                    )}
                                </div>
                                <div className="grid gap-1">
                                    <label
                                        htmlFor={`variation_${index}_price`}
                                        className="text-xs font-medium"
                                    >
                                        Harga
                                    </label>
                                    <Input
                                        id={`variation_${index}_price`}
                                        type="number"
                                        min="0"
                                        value={row.price}
                                        placeholder="Ikut produk"
                                        onChange={(e) => updateRow(index, { price: e.target.value })}
                                    />
                                    {errors[`variations.${index}.price`] && (
                                        <p className="text-sm text-destructive">
                                            {errors[`variations.${index}.price`]}
                                        </p>
                                    )}
                                </div>
                                <div className="grid gap-1">
                                    <label
                                        htmlFor={`variation_${index}_stock`}
                                        className="text-xs font-medium"
                                    >
                                        Stok
                                    </label>
                                    <Input
                                        id={`variation_${index}_stock`}
                                        type="number"
                                        min="0"
                                        value={row.stock}
                                        placeholder="Ikut produk"
                                        onChange={(e) => updateRow(index, { stock: e.target.value })}
                                    />
                                    {errors[`variations.${index}.stock`] && (
                                        <p className="text-sm text-destructive">
                                            {errors[`variations.${index}.stock`]}
                                        </p>
                                    )}
                                </div>
                            </div>
                        )}

                        {incomplete && (
                            <p className="border-t px-3 py-2 text-xs text-destructive">
                                Pilih satu nilai untuk setiap atribut.
                            </p>
                        )}
                    </div>
                );
            })}

            <div>
                <button
                    type="button"
                    onClick={handleAdd}
                    className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                    Add Variation
                </button>
            </div>

            {errors.variations && <p className="text-sm text-destructive">{errors.variations}</p>}
        </div>
    );
}