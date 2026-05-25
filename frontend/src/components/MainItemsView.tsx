import {useEffect, useRef, useState} from "react";
import ItemsGrid from "./ItemsRow.tsx";
import ItemCard from "./ItemCard.tsx";

type Item = {
    id: number;
    title: string;
    price: number;
};

type Props = {
    search: string;
    categoryId: string;
};

export default function MainItemsView({
                                          search,
                                          categoryId
                                      }: Props) {

    const [items, setItems] = useState<Item[]>([]);
    const [loading, setLoading] = useState(false);
    const [hasMore] =
        useState(true);
    const observerRef =
        useRef<HTMLDivElement | null>(null);

    const isFetchingRef =
        useRef(false);

    // current page
    const pageRef =
        useRef(0);

    useEffect(() => {
        const query = new URLSearchParams();
        if (search) {
            query.set("title", search);
        }
        if (categoryId) {
            query.set("categoryId", categoryId);
        }
        const token =
            localStorage.getItem("token");
        setLoading(true);
        fetch(
            `/api/items?${query.toString()}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        )
            .then(res => res.json())
            .then(data => {
                setItems(data.content || []);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [search, categoryId]);
    if (loading) {
        return (
            <div className="mt-6">
                Loading...
            </div>
        );
    }
    if (items.length === 0) {
        return (
            <div className="mt-6">
                No items found
            </div>
        );
    }
    return (
        <ItemsGrid
            items={items}
            loading={loading}
            hasMore={hasMore}
            observerRef={observerRef}
            renderItem={(item) => <ItemCard key={item.id} item={item} />}
        />
    );
}