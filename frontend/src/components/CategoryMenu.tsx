import { useEffect, useRef, useState } from "react";

export default function CategoryMenu() {

    const [data, setData] = useState([]);
    const [open, setOpen] = useState(false);

    // active path
    const [path, setPath] = useState([]);

    const wrapperRef = useRef(null);

    useEffect(() => {
        fetch("api/category/category-menu")
            .then(res => res.json())
            .then(json => setData(json));
    }, []);

    // close outside
    useEffect(() => {

        const handleClickOutside = (e) => {
            if (
                wrapperRef.current &&
                !wrapperRef.current.contains(e.target)
            ) {
                setOpen(false);
                setPath([]);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () =>
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );

    }, []);

    const handleMainClick = (cat) => {

        if (path[0]?.id === cat.id && open) {
            setOpen(false);
            setPath([]);
            return;
        }

        setOpen(true);
        setPath([cat]);
    };

    const handleCategoryClick = (category, level) => {

        const newPath = path.slice(0, level);

        newPath[level] = category;

        setPath(newPath);
    };

    // build columns dynamically
    const columns = [];

    if (path.length > 0) {

        // first column
        columns.push(data);

        // next columns
        path.forEach((item) => {

            if (
                item.categoryBreadcrumbChild &&
                item.categoryBreadcrumbChild.length > 0
            ) {
                columns.push(item.categoryBreadcrumbChild);
            }

        });
    }

    return (
        <div
            className="w-full border-b bg-white"
            ref={wrapperRef}
        >

            <div className="mx-auto max-w-7xl relative">

                {/* TOP NAV */}
                <div className="flex gap-6 overflow-x-auto border-b px-4 py-3 text-sm font-medium">

                    {data.map((cat) => (

                        <button
                            key={cat.id}
                            onClick={() => handleMainClick(cat)}
                            className={`whitespace-nowrap rounded-full px-3 py-1 transition ${
                                path[0]?.id === cat.id
                                    ? "bg-black text-white"
                                    : "text-slate-600 hover:text-black"
                            }`}
                        >
                            {cat.name}
                        </button>

                    ))}

                </div>

                {/* MEGA MENU */}
                {open && (

                    <div className="absolute left-0 right-0 z-50 flex border bg-white shadow-lg overflow-x-auto">

                        {columns.map((column, level) => (

                            <div
                                key={level}
                                className="min-w-[250px] border-r p-4"
                            >

                                <div className="space-y-1">

                                    {column.map((item) => {

                                        const isActive =
                                            path[level]?.id === item.id;
                                        return (
                                            <div
                                                key={item.id}
                                                className={`flex items-center justify-between rounded-lg text-sm transition ${
                                                    isActive
                                                        ? "bg-slate-100 font-semibold"
                                                        : "hover:bg-slate-50"
                                                }`}
                                            >

                                                {/* LINK TO CATEGORY */}
                                                <a
                                                    href={`/category/${item.id}`}
                                                    className="flex-1 px-3 py-2 text-left"
                                                >
                                                    {item.name}
                                                </a>

                                                {/* OPEN CHILDREN */}
                                                {item.categoryBreadcrumbChild?.length > 0 && (
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleCategoryClick(item, level)
                                                        }
                                                        className="px-3 py-2 text-slate-500 hover:text-black"
                                                    >
                                                        →
                                                    </button>
                                                )}

                                            </div>
                                        );
                                    })}

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}