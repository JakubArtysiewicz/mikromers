import { useEffect, useRef, useState } from "react";

const DATA = [
    {
        name: "Kobiety",
        sub: [
            { name: "Ubrania", items: ["Sukienki", "Bluzy", "Spódnice", "Spodnie"] },
            { name: "Buty", items: ["Sneakersy", "Botki", "Sandały"] },
            { name: "Akcesoria", items: ["Torebki", "Biżuteria", "Paski"] }
        ]
    },
    {
        name: "Mężczyźni",
        sub: [
            { name: "Ubrania", items: ["T-shirty", "Bluzy", "Kurtki", "Spodnie"] },
            { name: "Buty", items: ["Sneakersy", "Eleganckie", "Sportowe"] }
        ]
    },
    {
        name: "Dzieci",
        sub: [
            { name: "Ubrania dla dziewczynek", items: ["Sukienki", "Bluzy", "Spódniczki"] },
            { name: "Ubrania dla chłopców", items: ["T-shirty", "Spodnie", "Bluzy"] },
            { name: "Zabawki", items: ["Klocki", "Lalki", "Edukacyjne"] }
        ]
    }
];

export default function CategoryMenu() {
    const [activeMain, setActiveMain] = useState(null);
    const [activeSub, setActiveSub] = useState(null);
    const [open, setOpen] = useState(false);

    const wrapperRef = useRef(null);

    // klik poza menu = zamknij
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
                setOpen(false);
                setActiveMain(null);
                setActiveSub(null);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleMainClick = (cat) => {
        if (activeMain?.name === cat.name && open) {
            setOpen(false);
            return;
        }

        setActiveMain(cat);
        setActiveSub(cat.sub[0]);
        setOpen(true);
    };

    return (
        <div className="w-full border-b bg-white" ref={wrapperRef}>
            <div className="mx-auto max-w-7xl relative">

                {/* TOP NAV */}
                <div className="flex gap-6 overflow-x-auto border-b px-4 py-3 text-sm font-medium">
                    {DATA.map((cat) => (
                        <button
                            key={cat.name}
                            onClick={() => handleMainClick(cat)}
                            className={`whitespace-nowrap rounded-full px-3 py-1 transition ${
                                activeMain?.name === cat.name
                                    ? "bg-black text-white"
                                    : "text-slate-600 hover:text-black"
                            }`}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>

                {/* MEGA MENU */}
                {open && activeMain && (
                    <div className="absolute left-0 right-0 z-50 grid grid-cols-3 gap-8 border bg-white p-6 shadow-lg">

                        {/* LEFT */}
                        <div className="border-r pr-6">
                            <h3 className="mb-3 text-sm font-semibold text-slate-500">
                                Kategorie
                            </h3>

                            <div className="space-y-2">
                                {activeMain.sub.map((sub) => (
                                    <button
                                        key={sub.name}
                                        onClick={() => setActiveSub(sub)}
                                        className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                                            activeSub?.name === sub.name
                                                ? "bg-slate-100 font-semibold"
                                                : "hover:bg-slate-50"
                                        }`}
                                    >
                                        {sub.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* MIDDLE */}
                        <div className="col-span-2">
                            <h3 className="mb-3 text-sm font-semibold text-slate-500">
                                Podkategorie
                            </h3>

                            <div className="grid grid-cols-2 gap-3">
                                {activeSub?.items?.map((item) => (
                                    <div
                                        key={item}
                                        className="rounded-xl border bg-slate-50 px-4 py-3 text-sm hover:bg-slate-100"
                                    >
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                )}
            </div>
        </div>
    );
}