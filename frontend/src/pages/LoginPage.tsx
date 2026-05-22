import {MainLayout} from "../layouts/MainLayout.tsx";
import LoginInputs from "../components/LoginInputs.tsx";
import CategoryMenu from "../components/CategoryMenu.tsx";

export function LoginPage() {
    return (
            <div>
                <MainLayout>
                <LoginInputs/>
                </MainLayout>
            </div>
    );
}