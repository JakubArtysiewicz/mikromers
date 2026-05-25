// CategoryMenuItem.tsx

type Category = {
    id: number;
    name: string;
    categoryBreadcrumbChild: Category[];
};

type Props = {
    item: Category;
    level: number;
    isActive: boolean;
    handleCategoryClick: (
        category: Category,
        level: number
    ) => void;
};

export default function CategoryMenuItem({
                                             item,
                                             level,
                                             isActive,
                                             handleCategoryClick
                                         }: Props) {

    return (
        <div
            className={`flex items-center justify-between rounded-lg text-sm transition ${
                isActive
                    ? "bg-slate-100 font-semibold"
                    : "hover:bg-slate-50"
            }`}
        >

            {/* CATEGORY PAGE */}
            <a
                href={`/items?categoryId=${item.id}`}
                // href={`/category/${item.id}`}
                className="flex-1 px-3 py-2 text-left hover:text-white hover:bg-black rounded-lg"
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
                    className="px-3 py-2 text-slate-500 hover:text-white hover:bg-black rounded-lg"
                >
                    →
                </button>
            )}

        </div>
    );
}