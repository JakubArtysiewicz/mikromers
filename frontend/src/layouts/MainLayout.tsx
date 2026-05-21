import {type ReactNode, useState} from "react";
import SearchInput from "../components/SearchInput.tsx";

type MainLayoutProps = {
    children: ReactNode;
};

export function MainLayout({ children }: MainLayoutProps) {
    const [search, setSearch] = useState("");
    return (
        <div className="min-h-screen bg-slate-100">
            <header className="border-b bg-white">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
                    <h1 className="text-xl font-bold">
                        My App
                    </h1>
                    <SearchInput
                        value={search}
                        onChange={setSearch}
                        placeholder="Search items..."
                    />
                    <div className="font-medium">
                        Zalogowany: admin
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-7xl p-6">
                {children}
            </main>
        </div>
    );
}