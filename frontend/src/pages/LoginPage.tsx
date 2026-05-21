import {useState} from "react";
import {MainLayout} from "../layouts/MainLayout.tsx";
import CategoryMenu from "../components/CategoryMenu.tsx";

type LoginFormData = {
    email: string;
    password: string;
};

type LoginProps = {
    onSubmit: (data: LoginFormData) => void;
};

const LoginPage = ({onSubmit}: LoginProps) => {
    const [formData, setFormData] = useState<LoginFormData>({
        email: "",
        password: "",
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const {name, value} = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <MainLayout>
            <CategoryMenu>
                <div
                    className="
                flex
                min-h-screen
                items-center
                justify-center
                bg-gray-100
                px-4
            "
                >
                    <form
                        onSubmit={handleSubmit}
                        className="
                    w-full
                    max-w-md
                    rounded-3xl
                    bg-white
                    p-8
                    shadow-xl
                "
                    >
                        <div className="mb-8 text-center">
                            <h1 className="text-3xl font-bold text-gray-900">
                                Welcome Back
                            </h1>

                            <p className="mt-2 text-sm text-gray-500">
                                Login to your account
                            </p>
                        </div>

                        <div className="space-y-5">
                            <div>
                                <label
                                    className="
                                mb-2
                                block
                                text-sm
                                font-medium
                                text-gray-700
                            "
                                >
                                    Email
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                    className="
                                w-full
                                rounded-xl
                                border
                                border-gray-300
                                px-4
                                py-3
                                outline-none
                                transition-all
                                focus:border-black
                                focus:ring-2
                                focus:ring-black/10
                            "
                                    required
                                />
                            </div>

                            <div>
                                <label
                                    className="
                                mb-2
                                block
                                text-sm
                                font-medium
                                text-gray-700
                            "
                                >
                                    Password
                                </label>

                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    className="
                                w-full
                                rounded-xl
                                border
                                border-gray-300
                                px-4
                                py-3
                                outline-none
                                transition-all
                                focus:border-black
                                focus:ring-2
                                focus:ring-black/10
                            "
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="
                        mt-8
                        w-full
                        rounded-xl
                        bg-black
                        px-4
                        py-3
                        font-semibold
                        text-white
                        transition-all
                        hover:bg-gray-800
                        active:scale-[0.98]
                    "
                        >
                            Sign In
                        </button>

                        <p
                            className="
                        mt-6
                        text-center
                        text-sm
                        text-gray-500
                    "
                        >
                            Don’t have an account?{" "}
                            <span
                                className="
                            cursor-pointer
                            font-medium
                            text-black
                            hover:underline
                        "
                            >
                        Register
                    </span>
                        </p>
                    </form>
                </div>
            </CategoryMenu>
        </MainLayout>
    );
};

export default LoginPage;