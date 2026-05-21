type SearchInputProps = {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
};

export default function SearchInput({
                                        value,
                                        onChange,
                                        placeholder = "Search...",
                                    }: SearchInputProps) {
    return (
        <input
            type="text"
            value={value}
            placeholder={placeholder}
            onChange={(e) => onChange(e.target.value)}
            className="
                w-full
                max-w-sm
                rounded-xl
                border
                border-gray-300
                bg-white
                px-4
                py-3
                text-sm
                shadow-sm
                outline-none
                transition-all
                placeholder:text-gray-400
                focus:border-black
                focus:ring-2
                focus:ring-black/10
            "
        />
    );
}