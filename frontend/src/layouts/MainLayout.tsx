import {type ReactNode, useState} from "react";
import SearchInput from "../components/SearchInput.tsx";
import UserAvatar from "../components/UserAvatar.tsx";
import Logo from "../components/Logo.tsx";
import LogoutButton from "../components/LogoutButton.tsx";

type MainLayoutProps = {
    children: ReactNode;
    search: string;
    setSearch: (
        value: string
    ) => void;
    onSearch: () => void;
};

export function MainLayout({
                               children,
                               search,
                               setSearch,
                               onSearch
                           }: MainLayoutProps) {
    return (
        <div className="min-h-screen bg-slate-100">
            <header className="border-b bg-white">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
                    <Logo/>

                    <div className="flex items-center gap-2">
                        <SearchInput
                            value={search}
                            onChange={setSearch}
                            placeholder="Search items..."
                        />
                        <button
                            onClick={() => onSearch()}
                            className="
                                rounded-xl
                              bg-black
                                px-4
                                py-3
                                text-sm
                                font-medium
                              text-white"
                        >
                            Search
                        </button>
                    </div>
                    <UserAvatar/>
                </div>
            </header>
            <main className="mx-auto max-w-7xl p-6">
                {children}
            </main>
        </div>
    );
}