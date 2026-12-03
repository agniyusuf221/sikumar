interface Props {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label?: string;
}

export default function ToggleSwitch({ checked, onChange, label }: Props) {
    return (
        <span className="inline-flex items-center gap-2 text-sm">
            <button
                type="button"
                role="switch"
                aria-checked={checked}
                aria-label={label}
                onClick={() => onChange(!checked)}
                className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                    checked ? "bg-blue-600" : "bg-gray-300 dark:bg-gray-600"
                }`}
            >
                <span
                    className={`inline-block size-4 rounded-full bg-white shadow transition-transform ${
                        checked ? "translate-x-4" : "translate-x-0.5"
                    }`}
                />
            </button>
            {label && (
                <span className="cursor-pointer select-none" onClick={() => onChange(!checked)}>
                    {label}
                </span>
            )}
        </span>
    );
}