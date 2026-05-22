import {MainLayout} from "../layouts/MainLayout.tsx";
import CategoryMenu from "../components/CategoryMenu.tsx";
import MainItemsView from "../components/MainItemsView.tsx";

export default function MainItemsPage() {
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