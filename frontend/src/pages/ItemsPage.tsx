import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

type Category = {
    id: number;
    name: string;
    parentId: number;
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

export default function ItemsPage() {

    const { id } = useParams();

    const [item, setItem] = useState<Item | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {

        if (!id) return;

        setLoading(true);

        fetch(`/api/items/${id}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        })
            .then(async res => {

                if (!res.ok) {

                    const message = await res.text();

                    throw new Error(message);
                }

                return res.json();
            })
            .then((data: Item) => {

                setItem(data);
            })
            .catch(err => {

                console.error(err);

                setError(err.message || "Failed to load item");
            })
            .finally(() => {
                setLoading(false);
            });

    }, [id]);

    return (
        <div className="min-h-screen bg-gray-100">

            {/* HEADER */}
            <div className="sticky top-0 z-20 bg-white border-b shadow-sm">

                <div className="max-w-7xl mx-auto px-4 py-5">

                    <h1 className="text-4xl font-black text-indigo-600">
                        Mikromers
                    </h1>

                    <p className="text-sm text-gray-500 mt-1">
                        Item details
                    </p>
                </div>
            </div>

            {/* CONTENT */}
            <div className="max-w-7xl mx-auto px-4 py-10">

                {/* ERROR */}
                {error && (
                    <div className="mb-6 bg-red-100 border border-red-200 text-red-600 px-5 py-4 rounded-2xl">
                        {error}
                    </div>
                )}

                {/* LOADING */}
                {loading ? (

                    <div className="text-center py-20 text-gray-500 text-lg">
                        Loading item...
                    </div>

                ) : !item ? (

                    <div className="bg-white rounded-3xl shadow-sm py-24 text-center">

                        <div className="text-7xl mb-4">
                            ?
                        </div>

                        <h2 className="text-2xl font-bold text-gray-800">
                            Item not found
                        </h2>
                    </div>

                ) : (

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

                        {/* IMAGES */}
                        <div className="space-y-4">

                            {item.imagesUrl?.length > 0 ? (

                                item.imagesUrl.map((image, index) => (

                                    <div
                                        key={index}
                                        className="bg-white rounded-3xl overflow-hidden shadow-sm"
                                    >

                                        <img
                                            src={image}
                                            alt={item.title}
                                            className="w-full h-[500px] object-cover"
                                        />
                                    </div>

                                ))

                            ) : (

                                <div className="bg-white rounded-3xl overflow-hidden shadow-sm">

                                    <img
                                        src="https://placehold.co/800x600?text=No+Image"
                                        alt="No image"
                                        className="w-full h-[500px] object-cover"
                                    />
                                </div>
                            )}
                        </div>

                        {/* INFO */}
                        <div className="bg-white rounded-3xl shadow-sm p-8 h-fit">

                            <div className="flex items-start justify-between gap-4">

                                <div>
                                    <h1 className="text-4xl font-black text-gray-800">
                                        {item.title}
                                    </h1>

                                    <p className="text-gray-500 mt-3">
                                        Condition: {item.itemCondition}
                                    </p>
                                </div>

                                <div className="bg-indigo-600 text-white px-6 py-3 rounded-2xl text-2xl font-bold shadow">
                                    {item.price} zł
                                </div>
                            </div>

                            <div className="mt-8">

                                <h2 className="text-xl font-bold text-gray-800 mb-3">
                                    Description
                                </h2>

                                <p className="text-gray-600 leading-7 whitespace-pre-line">
                                    {item.description}
                                </p>
                            </div>

                            <div className="mt-8 flex flex-wrap gap-3">

                                <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold">
                                    {item.category.name}
                                </span>

                                <span className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-semibold">
                                    Category #{item.category.id}
                                </span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}