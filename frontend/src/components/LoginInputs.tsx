import {useState} from "react";

type LoginFormData = {
    username: string;
    password: string;
};

type LoginProps = {
    onSubmit: (
        data: LoginFormData
    ) => void;
    error?: string;
};

const LoginInputs = ({
                         onSubmit,
                         error
                     }: LoginProps) => {

    const [formData, setFormData] =
        useState<LoginFormData>({
            username: "",
            password: "",
        });

    const [showPassword, setShowPassword] =
        useState(false);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {

        const {
            name,
            value
        } = e.target;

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
        <div
            className="
                flex
                min-h-screen
                items-center
                justify-center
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

                    <h1
                        className="
                            text-3xl
                            font-bold
                            text-gray-900
                        "
                    >
                        Welcome Back
                    </h1>

                    <p
                        className="
                            mt-2
                            text-sm
                            text-gray-500
                        "
                    >
                        Login to your account
                    </p>

                </div>

                <div className="space-y-5">

                    {/* USERNAME */}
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
                            Username
                        </label>

                        <input
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            placeholder="your_username"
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

                    {/* PASSWORD */}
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

                        <div className="relative">

                            <input
                                type={
                                    showPassword
                                        ? "text"
                                        : "password"
                                }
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
                pr-16
                outline-none
                transition-all
                focus:border-black
                focus:ring-2
                focus:ring-black/10
            "
                                required
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    setShowPassword(
                                        (prev) => !prev
                                    )
                                }
                                className="
                absolute
                right-3
                top-1/2
                -translate-y-1/2
                text-sm
                font-medium
                text-slate-500
                hover:text-black
            "
                            >
                                {showPassword
                                    ? "Hide"
                                    : "Show"}
                            </button>

                        </div>

                    </div>

                </div>

                {error && (

                    <div
                        className="
            rounded-xl
            border
            border-red-200
            bg-red-50
            px-4
            py-3
            text-sm
            text-red-600
        "
                    >
                        {error}
                    </div>

                )}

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
                    Don&apos;t have an account?{" "}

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
    );
};

export default LoginInputs;