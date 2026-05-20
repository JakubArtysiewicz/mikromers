import { useNavigate } from "react-router-dom";
import {logout} from "../auth/AuthHelper.ts";

export default function LogoutButton() {
    const navigate = useNavigate();

    const handleLogout = () => {
        logout(); // make sure this is defined/imported
        navigate("/login");
    };

    return (
        <button
            onClick={handleLogout}
            className="mb-4 rounded bg-red-600 px-3 py-2"
        >
            Logout
        </button>
    );
}