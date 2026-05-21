import LoginButton from "../components/LoginButton.tsx";
import LogoutButton from "../components/LogoutButton.tsx";
import SearchInput from "../components/SearchInput.tsx";
import {useState} from "react";
import UserCard from "../components/UserCard.tsx";

export default function TestPage() {
    const [search, setSearch] = useState("")
    ;
    return (
        <div>
            <h1 className="text-3xl font-bold">
                Test Playground
            </h1>

            <LoginButton></LoginButton>

            <LogoutButton></LogoutButton>


            <SearchInput
                value={search}
                onChange={setSearch}
                placeholder="Search users..."
            />

            <UserCard
                user={{
                    id: 1,
                    name: "John",
                    surname: "Doe",
                    username: "johndoe",
                }}
            />

        </div>
    );
}