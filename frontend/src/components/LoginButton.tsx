import { useNavigate } from "react-router-dom";

export default function LoginButton() {

    const navigate = useNavigate();

    return (
        <button
            onClick={() => navigate("/login")}
            className="mb-4 block rounded bg-green-600 px-3 py-2 text-center"
        >
            Login
        </button>
    );
}