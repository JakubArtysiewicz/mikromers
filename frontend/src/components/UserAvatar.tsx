import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LoginButton from "./LoginButton.tsx";
import LogoutButton from "./LogoutButton.tsx";

type User = {
    id: number;
    username: string;
    avatarUrl: string | null;
};

export default function UserAvatar() {

    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {

        fetch("/api/auth/me", {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        })
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Unauthorized");
                }

                return res.json();
            })
            .then((data) => setUser(data))
            .catch(() => setUser(null));

    }, []);

    if (!user) {
        return (
            <LoginButton/>
        );
    }

    if (!user.avatarUrl) {
        return (
            <div className="flex items-center gap-2">
                <Link to={`/users/${user.id}`}>
                    <div
                        className="
                        flex
                        h-10
                        w-10
                        items-center
                        justify-center
                        rounded-full
                        bg-black
                        text-sm
                        font-semibold
                        text-white
                        hover:opacity-80
                    "
                    >
                        {user.username?.[0]?.toUpperCase() || "?"}
                    </div>
                </Link>
                <LogoutButton />
            </div>
        );
    }

    return (
        <div className="flex items-center gap-2">
            <Link to={`/users/${user.id}`}>
                <img
                    src={user.avatarUrl}
                    alt="User avatar"
                    className="
                    h-10
                    w-10
                    rounded-full
                    object-cover
                    hover:opacity-80
                "
                />
            </Link>
            <LogoutButton />
        </div>
    );
}