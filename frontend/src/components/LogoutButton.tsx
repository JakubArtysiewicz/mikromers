export default function LogoutButton() {

    const handleLogout = () => {
        localStorage.removeItem("token");
        window.location.href = "/test";
    };
    return (
        <button
            type="button"
            onClick={handleLogout}
            className="
                rounded-lg
                border
                px-3
                py-2
                text-sm
                hover:bg-slate-100
            "
        >
            Logout
        </button>
    );
}