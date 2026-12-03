import { Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Props {
    file: File | null;
    existingUrl?: string | null;
    onChange: (file: File | null) => void;
    error?: string;
}

export default function ImageUpload({ file, existingUrl = null, onChange, error }: Props) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState<string | null>(null);

    useEffect(() => {
        if (!file) {
            setPreview(null);
            return;
        }

        const url = URL.createObjectURL(file);
        setPreview(url);

        return () => URL.revokeObjectURL(url);
    }, [file]);

    const shown = preview ?? existingUrl;

    const clear = () => {
        onChange(null);
        if (inputRef.current) {
            inputRef.current.value = "";
        }
    };

    return (
        <div className="grid content-start gap-2">
            <span className="text-sm font-medium">Feature Image</span>

            <div className="flex h-28 w-full max-w-56 items-center justify-center overflow-hidden rounded-md border bg-muted text-xs text-muted-foreground">
                {shown ? (
                    <img src={shown} alt="Feature" className="h-full w-full object-cover" />
                ) : (
                    "Belum ada gambar"
                )}
            </div>

            <div className="flex items-center gap-3">
                <button
                    type="button"
                    aria-label="Pilih gambar"
                    onClick={() => inputRef.current?.click()}
                    className="inline-flex size-8 items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700"
                >
                    <Plus className="size-4" />
                </button>

                {file && (
                    <>
                        <span className="max-w-32 truncate text-xs text-muted-foreground">
                            {file.name}
                        </span>
                        <button
                            type="button"
                            onClick={clear}
                            className="text-xs text-destructive hover:underline"
                        >
                            Hapus
                        </button>
                    </>
                )}
            </div>

            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => onChange(e.target.files?.[0] ?? null)}
            />

            {existingUrl && !file && (
                <p className="text-xs text-muted-foreground">
                    Kosongkan jika tidak ingin mengganti gambar.
                </p>
            )}
            {error && <p className="text-sm text-destructive">{error}</p>}
        </div>
    );
}