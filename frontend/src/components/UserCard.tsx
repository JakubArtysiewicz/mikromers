import { Link } from "react-router-dom";

type UserProps = {
    user: {
        id: number;
        name: string;
        surname: string;
        username: string;
    };
};

export default function UserCard({ user }: UserProps) {
    return (
        <Link
            to={`/main/users/${user.id}`}
            className="block"
        >
            <div
                className="
                    mb-4
                    rounded-2xl
                    border
                    border-gray-200
                    bg-white
                    p-5
                    shadow-sm
                    transition-all
                    duration-200
                    hover:-translate-y-1
                    hover:border-black
                    hover:shadow-lg
                    active:scale-[0.99]
                "
            >
                <h2
                    className="
                        text-lg
                        font-semibold
                        text-gray-900
                    "
                >
                    {user.name} {user.surname}
                </h2>

                <p
                    className="
                        mt-1
                        text-sm
                        text-gray-500
                    "
                >
                    @{user.username}
                </p>
            </div>
        </Link>
    );
}