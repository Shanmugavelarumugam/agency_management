import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
    LayoutDashboard,
    Building2,
    Users,
    Briefcase,
    CalendarCheck,
    Banknote,
    CreditCard,
    PieChart,
    FileText,
    Bell,
    Settings,
    ChevronDown,
    ChevronRight
} from "lucide-react";

type SubMenuItem = {
    title: string;
    path: string;
};

type MenuItem = {
    title: string;
    path: string;
    icon: React.ElementType;
    subItems?: SubMenuItem[];
};

export default function Sidebar() {
    const location = useLocation();
    const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({
        Companies: false,
        Employees: false,
        Deployments: false,
        Attendance: false,
        Salary: false,
        Commission: false,
        Payments: false,
        Reports: false,
        Settings: false
    });

    const toggleMenu = (title: string) => {
        setExpandedMenus(prev => ({
            ...prev,
            [title]: !prev[title]
        }));
    };

    const isActive = (path: string) => {
        if (path === '/' && location.pathname !== '/') return false;
        return location.pathname.startsWith(path);
    };

    const isExactActive = (path: string) => location.pathname === path;

    const menuItems: MenuItem[] = [
        {
            title: "Dashboard",
            path: "/",
            icon: LayoutDashboard
        },
        {
            title: "Companies",
            path: "/companies",
            icon: Building2
        },
        {
            title: "Employees",
            path: "/employees",
            icon: Users
        },
        {
            title: "Deployments",
            path: "/deployments",
            icon: Briefcase
        },
        {
            title: "Attendance",
            path: "/attendance",
            icon: CalendarCheck
        },
        {
            title: "Salary",
            path: "/salary",
            icon: Banknote
        },
        {
            title: "Commission",
            path: "/commission",
            icon: Banknote
        },
        {
            title: "Payments",
            path: "/payments",
            icon: CreditCard
        },
        {
            title: "Reports",
            path: "/reports",
            icon: PieChart
        },
        {
            title: "Documents",
            path: "/documents",
            icon: FileText
        },
        {
            title: "Notifications",
            path: "/notifications",
            icon: Bell
        },
        {
            title: "Settings",
            path: "/settings",
            icon: Settings
        }
    ];

    return (
        <aside className="flex flex-col w-64 h-full bg-slate-900 text-slate-300 shadow-xl z-20 transition-all duration-300 overflow-hidden">
            {/* Brand Header */}
            <div className="flex items-center justify-center p-6 border-b border-slate-800 bg-slate-950">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
                        <span className="text-xl font-bold text-white">A</span>
                    </div>
                    <div>
                        <h2 className="text-xl font-bold tracking-wide text-white">ABC Agency</h2>
                        <p className="text-xs text-blue-400 font-medium">Management System</p>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto py-6 styled-scrollbar">
                <nav className="flex flex-col px-4 space-y-1.5">
                    {menuItems.map((item) => {
                        const isItemActive = isActive(item.path);
                        const isExpanded = expandedMenus[item.title];
                        const hasSubmenu = item.subItems && item.subItems.length > 0;

                        return (
                            <div key={item.title}>
                                {hasSubmenu ? (
                                    // Menu with Subitems
                                    <button
                                        onClick={() => toggleMenu(item.title)}
                                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200 group
                      ${isItemActive
                                                ? "bg-slate-800 text-white font-medium"
                                                : "hover:bg-slate-800/50 hover:text-white"
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <item.icon size={20} className={`${isItemActive ? "text-blue-500" : "text-slate-400 group-hover:text-blue-400"} transition-colors`} />
                                            <span>{item.title}</span>
                                        </div>
                                        {isExpanded ? (
                                            <ChevronDown size={16} className="text-slate-500" />
                                        ) : (
                                            <ChevronRight size={16} className="text-slate-500" />
                                        )}
                                    </button>
                                ) : (
                                    // Simple Menu Link
                                    <Link
                                        to={item.path}
                                        className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group
                      ${isExactActive(item.path)
                                                ? "bg-blue-600 text-white font-medium shadow-md shadow-blue-600/20"
                                                : "hover:bg-slate-800/50 hover:text-white"
                                            }`}
                                    >
                                        <item.icon size={20} className={`${isExactActive(item.path) ? "text-white" : "text-slate-400 group-hover:text-blue-400"} transition-colors`} />
                                        <span>{item.title}</span>
                                    </Link>
                                )}

                                {/* Submenu Items */}
                                {hasSubmenu && isExpanded && (
                                    <div className="mt-1 mb-2 ml-4 pl-4 border-l border-slate-700/50 space-y-1">
                                        {item.subItems!.map((sub) => (
                                            <Link
                                                key={sub.path}
                                                to={sub.path}
                                                className={`block px-3 py-2 text-sm rounded-md transition-all duration-200
                          ${isExactActive(sub.path)
                                                        ? "bg-slate-800 text-blue-400 font-medium"
                                                        : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                                                    }`}
                                            >
                                                {sub.title}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </nav>
            </div>

            {/* User Footer Context */}
            <div className="p-4 border-t border-slate-800 bg-slate-900">
                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer">
                    <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center border border-slate-600">
                        <span className="text-sm font-medium text-white">AD</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-medium text-white">Admin User</span>
                        <span className="text-xs text-slate-500">System Administrator</span>
                    </div>
                </div>
            </div>
        </aside>
    );
}
