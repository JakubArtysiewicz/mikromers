import Logo from "../components/Logo.tsx";

export default function NotFoundPage() {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-6xl font-bold">
                    404
                </h1>
                <p className="mt-4 text-slate-500">
                    Page not found
                </p>
                <p> click to go back to: </p>
                <Logo/>
            </div>
        </div>
    );
}