import { useEffect, useState } from "react";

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
            `/api/items?page=${page}&size=5&title=${search}`,
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }
        )
            .then(res => res.json())
            .then((data: ItemsResponse) => {

                console.log(data);

                setItems(data.content);

                setTotalPages(data.totalPages);
            })
            .finally(() => {
                setLoading(false);
            });

    }, [page, search]);

    return (
        <div>

            <h1>Items</h1>

            <input
                value={search}
                onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(0);
                }}
                placeholder="Search items..."
            />

            {loading && <p>Loading...</p>}

            {!loading && items.map(item => (
                <div
                    key={item.id}
                    style={{
                        border: "1px solid #ccc",
                        padding: "10px",
                        marginBottom: "10px"
                    }}
                >
                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                    <p><b>Price:</b> {item.price}</p>

                    <p><b>Condition:</b> {item.itemCondition}</p>

                    <p><b>Category:</b> {item.category?.name}</p>

                    <div style={{ display: "flex", gap: "10px" }}>
                        {item.imagesUrl?.map((img, index) => (
                            <img
                                key={index}
                                src={img}
                                alt=""
                                width="80"
                                height="80"
                                style={{ objectFit: "cover" }}
                            />
                        ))}
                    </div>
                </div>
            ))}

            <div
                style={{
                    display: "flex",
                    gap: "10px",
                    marginTop: "20px",
                    alignItems: "center"
                }}
            >

                <button
                    disabled={page === 0}
                    onClick={() => setPage(prev => prev - 1)}
                >
                    Previous
                </button>

                <span>
                    Page {page + 1} / {totalPages}
                </span>

                <button
                    disabled={page + 1 >= totalPages}
                    onClick={() => setPage(prev => prev + 1)}
                >
                    Next
                </button>

            </div>

        </div>
    );
}