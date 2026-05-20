type SearchInputProps = {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
};

export default function SearchInput({
                                        value,
                                        onChange,
                                        placeholder
                                    }: SearchInputProps) {

    return (
        <input
            type="text"
            value={value}
            placeholder={placeholder}
            onChange={(e) => onChange(e.target.value)}
            style={{
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                width: "300px",
                marginBottom: "20px",
            }}
        />
    );
}