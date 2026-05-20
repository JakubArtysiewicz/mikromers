import { useEffect, useState } from "react";
import UserCard from "../components/UserCard";
import SearchInput from "../components/SearchInput";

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

type UsersResponse = {
    content: User[];
    totalPages: number;
    totalElements: number;
    number: number;
    size: number;
};

export default function Users() {

    const [users, setUsers] = useState<User[]>([]);

    const [search, setSearch] = useState("");

    const [page, setPage] = useState(0);

    const [totalPages, setTotalPages] = useState(0);

    const [loading, setLoading] = useState(false);

    useEffect(() => {

        setLoading(true);
        fetch(
            `/api/users?page=${page}&size=5&name=${search}`,{
                headers: {
                    Authorization:
                        `Bearer ${localStorage.getItem("token")}`
                }
            }
        )
            .then(res => res.json())
            .then((data: UsersResponse) => {

                console.log(data);

                setUsers(data.content);

                setTotalPages(data.totalPages);
            })
            .finally(() => {
                setLoading(false);
            });

    }, [page, search]);

    return (
        <div>

            <h1>Users</h1>

            <SearchInput
                value={search}
                onChange={(value) => {
                    setSearch(value);

                    setPage(0);
                }}
                placeholder="Search users..."
            />

            {loading && <p>Loading...</p>}

            {!loading && users.map(user => (
                <UserCard
                    key={user.id}
                    user={user}
                />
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