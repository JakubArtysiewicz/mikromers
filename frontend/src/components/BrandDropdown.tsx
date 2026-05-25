import { useEffect, useRef, useState } from "react";

type Brand = {
    id: number;
    name: string;
};

type Props = {
    brands: Brand[];
    selected: number[];
    setSelected: (ids: number[]) => void;
};

export default function BrandDropdown({
                                          brands,
                                          selected,
                                          setSelected
                                      }: Props) {

    const [open, setOpen] = useState(true);
    const ref = useRef<HTMLDivElement | null>(null);

    const toggle = (id: number) => {
        if (selected.includes(id)) {
            setSelected(selected.filter(x => x !== id));
        } else {
            setSelected([...selected, id]);
        }
    };

    // klik poza zamyka dropdown
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (
                ref.current &&
                !ref.current.contains(e.target as Node)
            ) {
                setOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () =>
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );
    }, []);

    console.log(brands);
    return (
        <div className="relative" ref={ref}>

            {/* BUTTON */}
            <button
                onClick={() => setOpen(!open)}
                className="
                    px-4 py-2 rounded-xl border bg-white text-black
                    hover:bg-black hover:text-white transition
                "
            >
                Brands {selected.length > 0 && `(${selected.length})`}
            </button>

            {/* DROPDOWN */}
            {open && (
                <div
                    className="
                        absolute left-0 mt-2 w-64
                        rounded-xl border bg-white shadow-lg
                        max-h-80 overflow-y-auto
                        z-50
                    "
                >
                    <div className="p-2 border-b text-sm font-medium">
                        Select brands
                    </div>

                    <div className="p-2 space-y-2">
                        {brands.map(brand => {
                            const active =
                                selected.includes(brand.id);

                            return (
                                <label
                                    key={brand.id}
                                    className="
                                        flex items-center gap-2
                                        cursor-pointer
                                        text-sm
                                    "
                                >
                                    <input
                                        type="checkbox"
                                        checked={active}
                                        onChange={() =>
                                            toggle(brand.id)
                                        }
                                    />

                                    {brand.name}
                                </label>
                            );
                        })}
                    </div>

                </div>
            )}
        </div>
    );
}