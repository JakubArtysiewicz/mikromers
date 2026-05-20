import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const login = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ username, password }),
            });

            if (!response.ok) {
                throw new Error("Invalid username or password");
            }

            const data = await response.json();

            localStorage.setItem("token", data.token);
            navigate("/main/dashboard");
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 px-4">

            <div className="w-full max-w-md">

                {/* APP NAME TOP */}
                <Link
                    to="/"
                    className="block text-center text-white text-2xl font-bold mb-6 hover:opacity-80 transition"
                >
                    MyApp
                </Link>

                {/* LOGIN CARD */}
                <div className="bg-white/90 backdrop-blur-lg shadow-2xl rounded-2xl p-8">

                    <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
                        Welcome back 👋
                    </h1>

                    <div className="space-y-4">
                        <input
                            className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
                            placeholder="Username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />

                        <input
                            type="password"
                            className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        {error && (
                            <div className="text-red-500 text-sm text-center">
                                {error}
                            </div>
                        )}

                        <button
                            onClick={login}
                            disabled={loading}
                            className="w-full py-3 rounded-xl font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>
                    </div>
                </div>

                <p className="text-center text-xs text-white/70 mt-6">
                    Secure login area 🔒
                </p>
            </div>
        </div>
    );
}