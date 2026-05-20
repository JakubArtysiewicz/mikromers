import { Outlet, NavLink, Link } from "react-router-dom";
import LogoutButton from "../components/LogoutButton";
import LoginButton from "../components/LoginButton";
import {isLoggedIn} from "../auth/AuthHelper.ts";

const linkClass =
    "rounded-lg px-3 py-2 hover:bg-zinc-800";

export default function MainLayout() {


    return (
        <div className="flex min-h-screen bg-zinc-100">

            <aside className="w-64 bg-zinc-900 text-white p-4">
                <h1 className="text-2xl font-bold mb-8">
                    <Link to="/main" className={linkClass}>
                        MyApp
                    </Link>
                </h1>

                {isLoggedIn() ? <LogoutButton /> : <LoginButton />}

                <nav className="flex flex-col gap-2 mt-4">
                    <NavLink to="/main" className={linkClass}>
                        Main
                    </NavLink>

                    <NavLink to="/main/dashboard" className={linkClass}>
                        Dashboard
                    </NavLink>

                    <NavLink to="/main/users" className={linkClass}>
                        Users
                    </NavLink>

                    <NavLink to="/items" className={linkClass}>
                        Items
                    </NavLink>
                </nav>
            </aside>

            <main className="flex flex-1 flex-col p-6">
                <Outlet />
            </main>
        </div>
    );
}