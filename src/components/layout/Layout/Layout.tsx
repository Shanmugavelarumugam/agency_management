import { Outlet } from "react-router-dom";
import Sidebar from "../Sidebar/Sidebar.tsx";
import Header from "../Header/Header.tsx";

export default function Layout() {
    return (
        <div className="flex h-screen w-screen overflow-hidden bg-slate-50 font-sans">
            <Sidebar />
            <div className="flex flex-col flex-1 w-full min-w-0">
                <Header />
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50/50 p-6">
                    <div className="mx-auto max-w-7xl">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
}
