import { useEffect, useState } from "react";
import SearchInput from "../components/SearchInput.tsx";

type Category = {
    id: number;
    name: string;
    parentId: number | null;
    childrenId: number[];
};

type Item = {
    id: number;
    title: string;
    description: string;
    price: number;
    imagesUrl: string[];
    itemCondition: string;
    category: Category;
};

type ItemsResponse = {
    content: Item[];
    totalPages: number;
    totalElements: number;
    number: number;
    size: number;
};

export default function ItemsPage() {

    const [items, setItems] = useState<Item[]>([]);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [loading, setLoading] = useState(false);

    useEffect(() => {

        setLoading(true);

        fetch(
            `/api/items?page=${page}&size=6&title=${search}`,
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }
        )
            .then(res => res.json())
            .then((data: ItemsResponse) => {

                setItems(data.content);
                setTotalPages(data.totalPages);

            })
            .finally(() => {
                setLoading(false);
            });

    }, [page, search]);

    return (
        <div className="min-h-screen bg-gray-100">

            {/* HEADER */}
            <div className="bg-white shadow-sm sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row gap-4 items-center justify-between">

                    <h1 className="text-3xl font-bold text-indigo-600">
                        Mikromers
                    </h1>
                    <SearchInput
                        value={search}
                        onChange={(value) => {
                            setSearch(value);

                            setPage(0);
                        }}
                        placeholder="Search items..."
                    />
                </div>
            </div>

            {/* CONTENT */}
            <div className="max-w-7xl mx-auto px-4 py-8">

                {loading ? (

                    <div className="text-center py-20 text-gray-500 text-lg">
                        Loading items...
                    </div>

                ) : items.length === 0 ? (

                    <div className="text-center py-20 text-gray-500 text-lg">
                        No items found
                    </div>

                ) : (

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                        {items.map(item => (

                            <div
                                key={item.id}
                                className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
                            >

                                {/* IMAGE */}
                                <div className="h-56 bg-gray-200 overflow-hidden">
                                    <img
                                        src={
                                            item.imagesUrl?.[0] ||
                                            "https://placehold.co/600x400?text=No+Image"
                                        }
                                        alt={item.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                {/* BODY */}
                                <div className="p-5 space-y-3">

                                    <div className="flex items-start justify-between gap-3">

                                        <h2 className="text-xl font-semibold text-gray-800 line-clamp-1">
                                            {item.title}
                                        </h2>

                                        <span className="text-lg font-bold text-indigo-600 whitespace-nowrap">
                                            {item.price} zł
                                        </span>
                                    </div>

                                    <p className="text-gray-600 text-sm line-clamp-2">
                                        {item.description}
                                    </p>

                                    <div className="flex items-center justify-between pt-2">

                                        <span className="px-3 py-1 text-xs font-medium bg-indigo-100 text-indigo-700 rounded-full">
                                            {item.category?.name}
                                        </span>

                                        <span className="text-sm text-gray-500">
                                            {item.itemCondition}
                                        </span>
                                    </div>

                                </div>
                            </div>

                        ))}

                    </div>

                )}

                {/* PAGINATION */}
                <div className="flex items-center justify-center gap-4 mt-10">

                    <button
                        disabled={page === 0}
                        onClick={() => setPage(prev => prev - 1)}
                        className="px-5 py-2 rounded-xl bg-white shadow disabled:opacity-50 hover:bg-gray-50"
                    >
                        Previous
                    </button>

                    <span className="font-medium text-gray-700">
                        Page {page + 1} / {totalPages || 1}
                    </span>

                    <button
                        disabled={page + 1 >= totalPages}
                        onClick={() => setPage(prev => prev + 1)}
                        className="px-5 py-2 rounded-xl bg-white shadow disabled:opacity-50 hover:bg-gray-50"
                    >
                        Next
                    </button>

                </div>

            </div>
        </div>
    );
}