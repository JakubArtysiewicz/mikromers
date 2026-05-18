import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

type Item = {
    id: number;
    name: string;
    description: string;
    price: number;
};

export default function ItemPage() {
    const { id } = useParams();

    const [item, setItem] = useState<Item | null>(null);

    useEffect(() => {
        fetch(`/api/items/${id}`)
            .then((res) => res.json())
            .then((data: Item) => setItem(data));
    }, [id]);

    if (!item) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h1>{item.name}</h1>
            <p>{item.description}</p>
            <p>{item.price}</p>
        </div>
    );
}