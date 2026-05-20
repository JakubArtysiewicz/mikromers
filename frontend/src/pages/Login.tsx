import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {

    const navigate = useNavigate();

    const [username, setUsername] =
        useState("");

    const [password, setPassword] =
        useState("");

    const [error, setError] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    const login = async () => {

        try {

            setLoading(true);

            setError("");

            const response = await fetch(
                "/api/auth/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json",
                    },

                    body: JSON.stringify({
                        username,
                        password,
                    }),
                }
            );

            if (!response.ok) {

                throw new Error(
                    "Invalid username or password"
                );
            }

            const data = await response.json();

            localStorage.setItem(
                "token",
                data.token
            );

            navigate("/main/dashboard");

        } catch (err: any) {

            setError(err.message);

        } finally {

            setLoading(false);
        }
    };

    return (
        <div>

            <h1>Login</h1>

            <input
                placeholder="Username"
                value={username}
                onChange={(e) =>
                    setUsername(e.target.value)
                }
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) =>
                    setPassword(e.target.value)
                }
            />

            <button
                onClick={login}
                disabled={loading}
            >
                {loading ? "Loading..." : "Login"}
            </button>

            {error && (
                <p>
                    {error}
                </p>
            )}

        </div>
    );
}