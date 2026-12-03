import ToggleSwitch from "@/components/toggle-switch";
import { X } from "lucide-react";
import { useState } from "react";

export type AttributeValueOption = {
    id: number;
    attribute_id: number;
    value: string;
};

export type AttributeOption = {
    id: number;
    name: string;
    values: AttributeValueOption[];
};

interface Props {
    attributes: AttributeOption[];
    value: number[];
    onChange: (ids: number[]) => void;
    useForVariation: boolean;
    onUseForVariationChange: (checked: boolean) => void;
    error?: string;
}

export default function AttributePanel({
    attributes,
    value,
    onChange,
    useForVariation,
    onUseForVariationChange,
    error,
}: Props) {
    const [enabled, setEnabled] = useState(value.length > 0);
    const [addedIds, setAddedIds] = useState<number[]>(
        attributes
            .filter((attribute) => attribute.values.some((v) => value.includes(v.id)))
            .map((attribute) => attribute.id),
    );
    const [toAdd, setToAdd] = useState("");

    const added = attributes.filter((attribute) => addedIds.includes(attribute.id));
    const available = attributes.filter((attribute) => !addedIds.includes(attribute.id));

    const valuesOf = (attribute: AttributeOption) =>
        value.filter((id) => attribute.values.some((v) => v.id === id));

    const handleToggle = (checked: boolean) => {
        setEnabled(checked);
        if (!checked) {
            setAddedIds([]);
            onChange([]);
            onUseForVariationChange(false);
        }
    };

    const handleAdd = () => {
        const id = Number(toAdd);
        if (id && !addedIds.includes(id)) {
            setAddedIds([...addedIds, id]);
        }
        setToAdd("");
    };

    const handleRemove = (attribute: AttributeOption) => {
        setAddedIds(addedIds.filter((id) => id !== attribute.id));
        onChange(value.filter((id) => !attribute.values.some((v) => v.id === id)));
    };

    const handleValues = (attribute: AttributeOption, ids: number[]) => {
        const others = value.filter((id) => !attribute.values.some((v) => v.id === id));
        onChange([...others, ...ids]);
    };

    return (
        <div className="grid gap-3 lg:grid-cols-[18rem_1fr]">
            <div className="grid content-start gap-3 rounded-md border p-3">
                <ToggleSwitch checked={enabled} onChange={handleToggle} label="Add Attributes" />

                {enabled && (
                    <div className="flex gap-2">
                        <select
                            value={toAdd}
                            onChange={(e) => setToAdd(e.target.value)}
                            disabled={available.length === 0}
                            className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm disabled:opacity-50"
                        >
                            <option value="">
                                {available.length === 0 ? "Semua sudah ditambahkan" : "Select..."}
                            </option>
                            {available.map((attribute) => (
                                <option key={attribute.id} value={attribute.id}>
                                    {attribute.name}
                                </option>
                            ))}
                        </select>
                        <button
                            type="button"
                            onClick={handleAdd}
                            disabled={!toAdd}
                            className="inline-flex items-center rounded-md bg-blue-600 px-4 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                        >
                            Add
                        </button>
                    </div>
                )}
            </div>

            {enabled && (
                <div className="grid content-start gap-3 rounded-md border p-3">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Attributes List</span>
                        <ToggleSwitch
                            checked={useForVariation}
                            onChange={onUseForVariationChange}
                            label="Use For Variation"
                        />
                    </div>

                    {added.length === 0 ? (
                        <p className="text-sm text-muted-foreground">
                            Belum ada atribut. Pilih atribut lalu klik Add.
                        </p>
                    ) : (
                        <div className="grid gap-2">
                            {added.map((attribute) => {
                                const selectedIds = valuesOf(attribute);
                                const selectedValues = attribute.values.filter((v) =>
                                    selectedIds.includes(v.id),
                                );
                                const remaining = attribute.values.filter(
                                    (v) => !selectedIds.includes(v.id),
                                );

                                return (
                                    <div key={attribute.id} className="grid gap-1">
                                        <div className="flex flex-wrap items-center gap-2 rounded-md border p-1.5">
                                            <button
                                                type="button"
                                                aria-label={`Hapus atribut ${attribute.name}`}
                                                onClick={() => handleRemove(attribute)}
                                                className="inline-flex size-6 items-center justify-center rounded-full bg-red-100 text-red-600 hover:bg-red-200"
                                            >
                                                <X className="size-3.5" />
                                            </button>

                                            <span className="rounded bg-blue-600 px-2 py-1 text-xs font-medium text-white">
                                                {attribute.name}
                                            </span>

                                            {selectedValues.map((v) => (
                                                <span
                                                    key={v.id}
                                                    className="inline-flex items-center gap-1 rounded border px-2 py-0.5 text-xs font-medium"
                                                >
                                                    {v.value}
                                                    <button
                                                        type="button"
                                                        aria-label={`Hapus ${v.value}`}
                                                        onClick={() =>
                                                            handleValues(
                                                                attribute,
                                                                selectedIds.filter((id) => id !== v.id),
                                                            )
                                                        }
                                                        className="hover:text-destructive"
                                                    >
                                                        ×
                                                    </button>
                                                </span>
                                            ))}

                                            {remaining.length > 0 && (
                                                <select
                                                    value=""
                                                    onChange={(e) => {
                                                        const id = Number(e.target.value);
                                                        if (id) {
                                                            handleValues(attribute, [...selectedIds, id]);
                                                        }
                                                    }}
                                                    className="min-w-24 bg-transparent py-1 text-sm outline-none"
                                                >
                                                    <option value="">
                                                        {selectedIds.length === 0 ? "Pilih nilai..." : "Tambah..."}
                                                    </option>
                                                    {remaining.map((v) => (
                                                        <option key={v.id} value={v.id}>
                                                            {v.value}
                                                        </option>
                                                    ))}
                                                </select>
                                            )}
                                        </div>

                                        {selectedIds.length === 0 && (
                                            <p className="text-xs text-muted-foreground">
                                                Pilih minimal satu nilai agar atribut ini tersimpan.
                                            </p>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            )}

            {error && <p className="text-sm text-destructive lg:col-span-2">{error}</p>}
        </div>
    );
}