import { useEffect, useRef, useState } from "react";
import CategoryMenuItem from "./CategoryMenuItem";
import BrandMenu from "./BrandMenu.tsx";

type Category = {
    id: number;
    name: string;
    categoryBreadcrumbChild: Category[];
};

export default function CategoryMenu() {

    const [data, setData] =
        useState<Category[]>([]);

    const [open, setOpen] =
        useState(false);

    // active category path
    const [path, setPath] =
        useState<Category[]>([]);


    const wrapperRef =
        useRef<HTMLDivElement | null>(null);

    // FETCH CATEGORIES
    useEffect(() => {

        fetch("/api/category/category-menu")
            .then(res => res.json())
            .then(json => setData(json))
            .catch(err => console.error(err));

    }, []);

    // CLOSE ON OUTSIDE CLICK
    useEffect(() => {

        const handleClickOutside = (
            e: MouseEvent
        ) => {

            if (
                wrapperRef.current &&
                !wrapperRef.current.contains(
                    e.target as Node
                )
            ) {
                setOpen(false);
                setPath([]);
            }
        };

        document.addEventListener(
            "mousedown",
            handleClickOutside
        );

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );
        };

    }, []);

    // MAIN CATEGORY CLICK
    const handleMainClick = (
        cat: Category
    ) => {

        if (
            path[0]?.id === cat.id &&
            open
        ) {
            setOpen(false);
            setPath([]);
            return;
        }

        setOpen(true);
        setPath([cat]);
    };

    // CHILD CATEGORY CLICK
    const handleCategoryClick = (
        category: Category,
        level: number
    ) => {

        const newPath =
            path.slice(0, level);

        newPath[level] = category;

        setPath(newPath);
    };

    // BUILD COLUMNS
    const columns: Category[][] = [];

    if (path.length > 0) {

        columns.push(data);

        path.forEach(item => {

            if (
                item.categoryBreadcrumbChild &&
                item.categoryBreadcrumbChild.length > 0
            ) {
                columns.push(
                    item.categoryBreadcrumbChild
                );
            }
        });
    }

    return (
        <div
            ref={wrapperRef}
            className="
                w-full
                border-b
                bg-white
            "
        >

            <div
                className="
                    mx-auto
                    max-w-7xl
                    relative
                "
            >

                {/* TOP BAR */}
                <div
                    className="
                        flex
                        items-center
                        justify-between
                        gap-4
                        border-b
                        px-4
                        py-3
                    "
                >

                    {/* CATEGORY BUTTONS */}
                    <div
                        className="
                            flex
                            gap-3
                            overflow-x-auto
                            text-sm
                            font-medium
                        "
                    >

                        {data.map(cat => (

                            <button
                                key={cat.id}
                                onClick={() =>
                                    handleMainClick(cat)
                                }
                                className={`
                                    whitespace-nowrap
                                    rounded-full
                                    px-4
                                    py-2
                                    transition
                                    ${
                                    path[0]?.id === cat.id
                                        ? "bg-black text-white"
                                        : "bg-white text-slate-600 hover:bg-slate-100 hover:text-black"
                                }
                                `}
                            >
                                {cat.name}
                            </button>

                        ))}

                    </div>

                    {/* BRANDS */}
                    <div className="shrink-0">

                        <BrandMenu
                            selected={selectedBrands}
                            setSelected={
                                setSelectedBrands
                            }
                        />

                    </div>

                </div>

                {/* MEGA MENU */}
                {open && (

                    <div
                        className="
                            absolute
                            left-0
                            right-0
                            z-50
                            flex
                            overflow-x-auto
                            border
                            border-t-0
                            bg-white
                            shadow-xl
                        "
                    >

                        {columns.map(
                            (column, level) => (

                                <div
                                    key={level}
                                    className="
                                        min-w-[260px]
                                        border-r
                                        p-4
                                    "
                                >

                                    <div
                                        className="
                                            max-h-[400px]
                                            overflow-y-auto
                                            pr-1
                                        "
                                    >

                                        <div className="space-y-1">

                                            {column.map(item => {

                                                const isActive =
                                                    path[level]?.id === item.id;

                                                return (
                                                    <CategoryMenuItem
                                                        key={item.id}
                                                        item={item}
                                                        level={level}
                                                        isActive={isActive}
                                                        handleCategoryClick={
                                                            handleCategoryClick
                                                        }
                                                    />
                                                );
                                            })}

                                        </div>

                                    </div>

                                </div>

                            )
                        )}

                    </div>

                )}

            </div>

        </div>
    );
}