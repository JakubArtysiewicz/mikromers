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
            style={{
                textDecoration: "none",
                color: "inherit"
            }}
        >

            <div
                style={{
                    border: "1px solid #ccc",
                    padding: "12px",
                    marginBottom: "12px",
                    borderRadius: "8px",
                    cursor: "pointer"
                }}
            >
                <h2>
                    {user.name} {user.surname}
                </h2>

                <p>
                    @{user.username}
                </p>
            </div>

        </Link>
    );
}