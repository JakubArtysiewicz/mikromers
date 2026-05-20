import { Outlet, Link } from "react-router-dom";
import LogoutButton from "../components/LogoutButton.tsx";
import LoginButton from "../components/LoginButton.tsx";

export default function MainLayout() {
    return (
        <div className="flex min-h-screen bg-zinc-100">

            <aside className="w-64 bg-zinc-900 text-white p-4">
                <h1 className="text-2xl font-bold mb-8">
                    <Link
                        to="/main"
                        className="rounded-lg px-3 py-2 hover:bg-zinc-800"
                    >
                        MyApp
                    </Link>
                </h1>

                <LoginButton />
                <LogoutButton />

                <nav className="flex flex-col gap-2">
                    <Link
                        to="/main"
                        className="rounded-lg px-3 py-2 hover:bg-zinc-800"
                    >
                        Main
                    </Link>
                    <Link
                        to="/main/dashboard"
                        className="rounded-lg px-3 py-2 hover:bg-zinc-800"
                    >
                        Dashboard
                    </Link>

                    <Link
                        to="/main/users"
                        className="rounded-lg px-3 py-2 hover:bg-zinc-800"
                    >
                        Users
                    </Link>
                </nav>
            </aside>

            <div className="flex flex-1 flex-col">
                <main className="flex-1 p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}