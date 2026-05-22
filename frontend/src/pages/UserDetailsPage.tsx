import {useEffect, useRef, useState} from "react";
import {useParams} from "react-router-dom";
import ItemCard from "../components/ItemCard.tsx";
import ItemsGrid from "../components/ItemsRow.tsx";
import CategoryMenu from "../components/CategoryMenu.tsx";
import {MainLayout} from "../layouts/MainLayout.tsx";

type Item = {
    id: number;
    title: string;
    price: number;
    mainImageUrl: string | null;
    itemCondition: string;
    categoryId: number;
};

const UserDetailsPage = () => {
    const [inputValue, setInputValue] =
        useState("");

    const [search, setSearch] =
        useState("");

    const [items] =
        useState<Item[]>([]);

    const [user, setUser] = useState(null);

    const {id} = useParams();

    const [loading] =
        useState(false);

    const [hasMore] =
        useState(true);

    const observerRef =
        useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const loadUser = async () => {
            try {
                const res = await fetch(`/api/users/${id}`);
                if (!res.ok) {
                    throw new Error("Failed to fetch user");
                }
                const data = await res.json();
                console.log(data);
                setUser(data);
            } catch (err) {
                console.error(err);
            }
        };

        loadUser();
    }, [id]);

    if (!user) {
        return (
            <div className="h-screen flex items-center justify-center text-gray-500">
                Loading...
            </div>
        );
    }

    return (
        <MainLayout
            search={inputValue}
            setSearch={setInputValue}
            onSearch={() =>
                setSearch(inputValue)
            }
        >
            <CategoryMenu/>
            <div className="min-h-screen bg-gray-100 p-6">
                {/* USER CARD */}
                <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow p-6 mb-6">

                    <div className="flex items-center gap-4">
                        <div
                            className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold">
                            {user.username?.charAt(0)}
                        </div>

                        <div>
                            <h1 className="text-xl font-semibold">
                                {user.bio}
                            </h1>
                            <p className="text-gray-500">
                                bio:{" "}
                                {user.username}
                            </p>
                        </div>
                    </div>

                </div>

                <ItemsGrid
                    items={user.items}
                    loading={loading}
                    hasMore={hasMore}
                    observerRef={observerRef}
                    renderItem={(item) => <ItemCard item={item}/>}
                />
            </div>
        </MainLayout>
    )
        ;
};

export default UserDetailsPage;