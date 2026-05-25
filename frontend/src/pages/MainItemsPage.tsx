import { MainLayout } from "../layouts/MainLayout.tsx";
import CategoryMenu from "../components/CategoryMenu.tsx";
import MainItemsView from "../components/MainItemsView.tsx";
import { useEffect, useState } from "react";

export default function MainItemsPage() {

    const params = new URLSearchParams(window.location.search);

    const initialSearch =
        params.get("search") || "";

    const initialCategoryId =
        params.get("categoryId") || "";

    const [inputValue, setInputValue] =
        useState(initialSearch);

    const [search, setSearch] =
        useState(initialSearch);

    const [categoryId, setCategoryId] =
        useState(initialCategoryId);

    useEffect(() => {

        const query = new URLSearchParams();

        if (search) {
            query.set("search", search);
        }

        if (categoryId) {
            query.set("categoryId", categoryId);
        }

        window.history.replaceState(
            {},
            "",
            `/items?${query.toString()}`
        );

    }, [search, categoryId]);

    return (
        <MainLayout
            search={inputValue}
            setSearch={setInputValue}
            onSearch={() =>
                setSearch(inputValue)
            }
        >
            <CategoryMenu
                setCategoryId={setCategoryId}
            />

            <div>
                <h1 className="text-3xl font-bold">
                    Test Playground
                </h1>

                <MainItemsView
                    search={search}
                    categoryId={categoryId}
                />
            </div>
        </MainLayout>
    );
}