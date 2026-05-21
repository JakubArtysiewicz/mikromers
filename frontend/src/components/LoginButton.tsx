import { useNavigate } from "react-router-dom";

export default function LoginButton() {

    const navigate = useNavigate();

    return (
        <button
            onClick={() => navigate("/login")}
            className="
                inline-flex items-center justify-center
                rounded-xl
                bg-black
                px-5 py-2.5
                text-sm font-semibold text-white
                shadow-sm
                transition
                hover:scale-[1.02]
                hover:bg-white
                hover:text-black
                active:scale-[0.98]
            "
        >
            Login/Register
        </button>
    );
}