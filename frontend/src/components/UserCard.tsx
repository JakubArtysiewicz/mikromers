type UserProps = {
    user: {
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
};

export default function UserCard({ user }: UserProps) {

    return (
        <div
            style={{
                border: "1px solid #ccc",
                padding: "12px",
                marginBottom: "12px",
                borderRadius: "8px",
            }}
        >
            <h2>
                {user.account.name} {user.account.surname}
            </h2>

            <p>
                Username: {user.account.username}
            </p>

            <p>
                Email: {user.account.email}
            </p>

            <p>
                Role: {user.account.role}
            </p>

            <p>
                Bio: {user.bio}
            </p>
        </div>
    );
}