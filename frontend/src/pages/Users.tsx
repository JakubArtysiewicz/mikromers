import { useEffect, useState } from "react";
import UserCard from "../components/UserCard";

type User = {
    id: number;
    bio: string;
    avatarUrl: string | null;

    account: {
        name: string;
        surname: string;
        username: string;
        email: string;
        role: string;
    };
};

export default function Users() {

    const [users, setUsers] = useState<User[]>([]);

    useEffect(() => {

        fetch("/api/users")
            .then(res => res.json())
            .then(data => setUsers(data));

    }, []);

    return (
        <div>
            <h1>Users</h1>

            {users.map(user => (
                <UserCard
                    key={user.id}
                    user={user}
                />
            ))}
        </div>
    );
}