import { useState } from "react";
import {MainLayout} from "../layouts/MainLayout.tsx";
import CategoryMenu from "../components/CategoryMenu.tsx";
import MainItemsView from "../components/MainItemsView.tsx";
import MainItemsPage from "./MainItemsPage.tsx";

export function TestPage() {
    const [search, setSearch] =
        useState("");
    const [inputValue, setInputValue] =
        useState("");

    return (
        <MainItemsPage/>
    );
}