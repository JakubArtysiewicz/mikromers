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
        <div
            style={{
                border: "1px solid #ccc",
                padding: "12px",
                marginBottom: "12px",
                borderRadius: "8px",
            }}
        >
            <h2>
                {user.username}
            </h2>

        </div>
    );
}