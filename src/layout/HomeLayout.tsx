import { Outlet } from "react-router-dom";
import { Footer } from "../components/Footer";
import { HomeHeader } from "../components/HomeHeader";

export default function HomeLayout() {
    return (
        <div className="min-h-dvh flex flex-col">
            <HomeHeader />
            <Outlet />
            <Footer />
        </div>
    );
}
