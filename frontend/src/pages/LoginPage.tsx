import { useNavigate }
    from "react-router-dom";

import { MainLayout }
    from "../layouts/MainLayout.tsx";

import LoginInputs
    from "../components/LoginInputs.tsx";

import {useState} from "react";

export function LoginPage() {

    const [error, setError] =
        useState("");

    const navigate =
        useNavigate();

    const handleLogin = async (
        data: {
            username: string;
            password: string;
        }
    ) => {

        try {

            setError("");

            const res = await fetch(
                "/api/auth/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify(data)
                }
            );

            if (!res.ok) {

                if (res.status === 401) {

                    setError(
                        "Invalid username or password"
                    );

                    return;
                }

                throw new Error(
                    "Server error"
                );
            }

            const result =
                await res.json();

            localStorage.setItem(
                "token",
                result.token
            );

            navigate("/test");

        } catch (e) {

            console.error(e);

            setError(
                "Something went wrong"
            );
        }
    };

    return (
        <MainLayout>

            <LoginInputs
                onSubmit={handleLogin}
                error = {error}
            />

        </MainLayout>
    );
}