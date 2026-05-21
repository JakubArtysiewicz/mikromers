import LoginButton from "../components/LoginButton.tsx";
import LogoutButton from "../components/LogoutButton.tsx";
import UserCard from "../components/UserCard.tsx";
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

                <LoginButton></LoginButton>

                <LogoutButton></LogoutButton>

                <UserCard
                    user={{
                        id: 1,
                        name: "John",
                        surname: "Doe",
                        username: "johndoe",
                    }}
                />
                <Pagination page={page} totalPages={5} onPageChange={setPage}/>
            </div>
        </MainLayout>
    );
}