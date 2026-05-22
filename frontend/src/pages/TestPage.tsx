import {MainLayout} from "../layouts/MainLayout.tsx";
import Pagination from "../components/Pagination.tsx";
import {useState} from "react";
import CategoryMenu from "../components/CategoryMenu.tsx";

export function TestPage() {
    const [page, setPage] = useState(0);
    return (
        <MainLayout>
            <CategoryMenu/>
            <div>
                <h1 className="text-3xl font-bold">
                    Test Playground
                </h1>

                <Pagination page={page} totalPages={5} onPageChange={setPage}/>
            </div>
        </MainLayout>
    );
}