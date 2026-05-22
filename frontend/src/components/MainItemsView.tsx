// import ItemCard from "./ItemCard.tsx";
//
// import {
//     useEffect,
//     useRef,
//     useState
// } from "react";
//
// type Item = {
//     id: number;
//     title: string;
//     price: number;
//     mainImageUrl: string | null;
//     itemCondition: string;
//     categoryId: number;
// };
//
// type ItemsResponse = {
//     content: Item[];
//     last: boolean;
// };
//
// type Props = {
//     search: string;
// };
//
// export default function MainItemsView({
//                                           search
//                                       }: Props){
//
//     const [items, setItems] =
//         useState<Item[]>([]);
//
//     const [loading, setLoading] =
//         useState(false);
//
//     const [hasMore, setHasMore] =
//         useState(true);
//
//     const observerRef =
//         useRef<HTMLDivElement | null>(null);
//
//     // prevents duplicate fetches
//     const isFetchingRef =
//         useRef(false);
//
//     // current page
//     const pageRef =
//         useRef(0);
//
//     const fetchItems = async () => {
//
//         if (
//             loading ||
//             !hasMore ||
//             isFetchingRef.current
//         ) {
//             return;
//         }
//
//         isFetchingRef.current = true;
//
//         setLoading(true);
//
//         try {
//
//             const currentPage =
//                 pageRef.current;
//
//             const res = await fetch(
//                 `/api/items?page=${currentPage}&size=20`
//             );
//
//             if (!res.ok) {
//                 throw new Error(
//                     "Failed to fetch items"
//                 );
//             }
//
//             const data: ItemsResponse =
//                 await res.json();
//
//             setItems((prev) => {
//
//                 // prevent duplicates
//                 const existingIds =
//                     new Set(
//                         prev.map((i) => i.id)
//                     );
//
//                 const newItems =
//                     data.content.filter(
//                         (i) =>
//                             !existingIds.has(i.id)
//                     );
//
//                 return [
//                     ...prev,
//                     ...newItems
//                 ];
//             });
//
//             setHasMore(!data.last);
//
//             // next page
//             pageRef.current += 1;
//
//         } catch (e) {
//
//             console.error(e);
//
//         } finally {
//
//             setLoading(false);
//
//             isFetchingRef.current = false;
//         }
//     };
//
//     // INITIAL FETCH
//     useEffect(() => {
//         fetchItems();
//     }, []);
//
//     // INFINITE SCROLL
//     useEffect(() => {
//
//         const observer =
//             new IntersectionObserver(
//                 (entries) => {
//
//                     if (
//                         entries[0].isIntersecting
//                     ) {
//                         fetchItems();
//                     }
//
//                 },
//                 {
//                     threshold: 0.1
//                 }
//             );
//
//         if (observerRef.current) {
//             observer.observe(
//                 observerRef.current
//             );
//         }
//
//         return () => observer.disconnect();
//
//     }, [loading, hasMore]);
//
//     return (
//         <div className="space-y-4">
//
//             {/* GRID */}
//             <div
//                 className="
//                     grid
//                     grid-cols-2
//                     gap-2
//                     md:grid-cols-3
//                     lg:grid-cols-5
//                 "
//             >
//
//                 {items.map((item) => (
//
//                     <ItemCard
//                         key={item.id}
//                         item={item}
//                     />
//
//                 ))}
//
//             </div>
//
//             {/* OBSERVER TARGET */}
//             {hasMore && (
//                 <div
//                     ref={observerRef}
//                     className="h-10"
//                 />
//             )}
//
//             {/* LOADING */}
//             {loading && (
//                 <div className="text-center text-sm text-slate-500">
//                     Ładowanie...
//                 </div>
//             )}
//
//             {/* EMPTY */}
//             {!loading &&
//                 items.length === 0 && (
//                     <div className="text-center text-sm text-slate-500">
//                         Brak przedmiotów
//                     </div>
//                 )}
//
//         </div>
//     );
// }
import ItemCard from "./ItemCard.tsx";

import {
    useEffect,
    useRef,
    useState
} from "react";

type Item = {
    id: number;
    title: string;
    price: number;
    mainImageUrl: string | null;
    itemCondition: string;
    categoryId: number;
};

type ItemsResponse = {
    content: Item[];
    last: boolean;
};

type Props = {
    search: string;
};

export default function MainItemsView({
                                          search
                                      }: Props) {

    const [items, setItems] =
        useState<Item[]>([]);

    const [loading, setLoading] =
        useState(false);

    const [hasMore, setHasMore] =
        useState(true);

    const observerRef =
        useRef<HTMLDivElement | null>(null);

    // prevents duplicate fetches
    const isFetchingRef =
        useRef(false);

    // current page
    const pageRef =
        useRef(0);

    const fetchItems = async () => {

        if (
            loading ||
            !hasMore ||
            isFetchingRef.current
        ) {
            return;
        }

        isFetchingRef.current = true;

        setLoading(true);

        try {

            const currentPage =
                pageRef.current;

            const params =
                new URLSearchParams({
                    title: search,
                    page: currentPage.toString(),
                    size: "20"
                });

            const token =
                localStorage.getItem("token");

            const res = await fetch(
                `/api/items?${params}`
            );

            if (!res.ok) {
                throw new Error(
                    "Failed to fetch items"
                );
            }

            const data: ItemsResponse =
                await res.json();

            setItems((prev) => {

                // prevent duplicates
                const existingIds =
                    new Set(
                        prev.map((i) => i.id)
                    );

                const newItems =
                    data.content.filter(
                        (i) =>
                            !existingIds.has(i.id)
                    );

                return [
                    ...prev,
                    ...newItems
                ];
            });

            setHasMore(!data.last);

            // next page
            pageRef.current += 1;

        } catch (e) {

            console.error(e);

        } finally {

            setLoading(false);

            isFetchingRef.current = false;
        }
    };

    // RESET + FETCH ON SEARCH
    useEffect(() => {

        setItems([]);

        setHasMore(true);

        pageRef.current = 0;

        fetchItems();

    }, [search]);

    // INFINITE SCROLL
    useEffect(() => {

        const observer =
            new IntersectionObserver(
                (entries) => {

                    if (
                        entries[0].isIntersecting
                    ) {
                        fetchItems();
                    }

                },
                {
                    threshold: 0.1
                }
            );

        if (observerRef.current) {
            observer.observe(
                observerRef.current
            );
        }

        return () => observer.disconnect();

    }, [loading, hasMore, search]);

    return (
        <div className="space-y-4">

            {/* GRID */}
            <div
                className="
                    grid
                    grid-cols-2
                    gap-2
                    md:grid-cols-3
                    lg:grid-cols-5
                "
            >

                {items.map((item) => (

                    <ItemCard
                        key={item.id}
                        item={item}
                    />

                ))}

            </div>

            {/* OBSERVER TARGET */}
            {hasMore && (
                <div
                    ref={observerRef}
                    className="h-10"
                />
            )}

            {/* LOADING */}
            {loading && (
                <div className="text-center text-sm text-slate-500">
                    Ładowanie...
                </div>
            )}

            {/* EMPTY */}
            {!loading &&
                items.length === 0 && (
                    <div className="text-center text-sm text-slate-500">
                        Brak przedmiotów
                    </div>
                )}

        </div>
    );
}