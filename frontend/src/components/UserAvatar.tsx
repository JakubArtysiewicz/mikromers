import { useEffect, useState } from "react";

type User = {
    id: number;
    username: string;
    avatarUrl: string | null;
};

export default function UserAvatar() {

    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {

        fetch("api/auth/me", {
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

    // NO USER
    if (!user) {

        return (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 text-sm font-semibold text-slate-600">
                ?
            </div>
        );
    }

    // USER WITHOUT AVATAR
    if (!user.avatarUrl) {

        return (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-sm font-semibold text-white">
                {user.username?.[0]?.toUpperCase() || "?"}
            </div>
        );
    }

    // USER WITH AVATAR
    return (
        <img
            src={user.avatarUrl}
            alt="User avatar"
            className="h-10 w-10 rounded-full object-cover"
        />
    );
}