import {MainLayout} from "../layouts/MainLayout.tsx";
import CategoryMenu from "../components/CategoryMenu.tsx";
import MainItemsView from "../components/MainItemsView.tsx";
import {useState} from "react";

export default function MainItemsPage() {
    const [inputValue, setInputValue] =
        useState("");

    const [search, setSearch] =
        useState("");

    return (
        <MainLayout
            search={inputValue}
            setSearch={setInputValue}
            onSearch={() =>
                setSearch(inputValue)
            }
        >
            <CategoryMenu />
            <div>
                <h1 className="text-3xl font-bold">
                    Test Playground
                </h1>
                <MainItemsView
                    search={search}
                />
            </div>
        </MainLayout>
    );
}