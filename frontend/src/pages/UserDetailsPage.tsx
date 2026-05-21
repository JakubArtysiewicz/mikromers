import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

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

type User = {
    id: number;
    name: string;
    surname: string;
    username: string;
    items: Item[];
};

export default function UserDetailsPage() {

    const { id } = useParams();

    const [user, setUser] = useState<User | null>(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetch(`/api/users/${id}`,{
            headers: {
                Authorization:
                    `Bearer ${localStorage.getItem("token")}`
            }
        })
            .then(res => res.json())
            .then(data => {
                setUser(data);
            })
            .finally(() => {
                setLoading(false);
            });

    }, [id]);

    if (loading) {
        return <p>Loading...</p>;
    }

    if (!user) {
        return <p>User not found</p>;
    }

    return (
        <div>

            <h1>
                {user.name} {user.surname}
            </h1>

            <p>
                {user.username}
            </p>

            <h2>
                Items
            </h2>

            {user.items.map(item => (
                <div
                    key={item.id}
                    style={{
                        border: "1px solid #ccc",
                        padding: "10px",
                        marginBottom: "10px",
                    }}
                >
                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                    <p>
                        Price: {item.price}
                    </p>

                    <p>
                        Category: {item.category.name}
                    </p>
                </div>
            ))}

        </div>
    );
}