import { Outlet, Link } from "react-router-dom";

export default function MainLayout() {
    return (
        <div className="flex min-h-screen bg-zinc-100">

            {/* Sidebar */}
            <aside className="w-64 bg-zinc-900 text-white p-4">
                <h1 className="text-2xl font-bold mb-8">
                    MyApp
                </h1>

                <nav className="flex flex-col gap-2">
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

            {/* MainView content */}
            <div className="flex flex-1 flex-col">

                {/* Navbar */}
                <header className="h-16 border-b bg-white px-6 flex items-center">
                    <h2 className="text-lg font-semibold">
                        Admin Panel
                    </h2>
                </header>

                {/* Routed pages */}
                <main className="flex-1 p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}