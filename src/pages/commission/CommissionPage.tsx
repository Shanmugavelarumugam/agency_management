import { useState, useEffect } from "react";
import { Filter, Search, TrendingUp, IndianRupee, Building2, Users } from "lucide-react";

interface CommissionRecord {
    id: string;
    companyName: string;
    employeeName: string;
    companyPayment: number;
    employeeSalary: number;
    commission: number;
    month: string;
}

export default function CommissionPage() {
    const [commissions, setCommissions] = useState<CommissionRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        // Simulated API fetch
        const fetchCommissions = () => {
            setTimeout(() => {
                setCommissions([
                    { id: "COM-001", companyName: "TCS", employeeName: "Ravi Kumar", companyPayment: 25000, employeeSalary: 20000, commission: 5000, month: "Feb 2026" },
                    { id: "COM-002", companyName: "Infosys", employeeName: "Mani Sharma", companyPayment: 22000, employeeSalary: 18000, commission: 4000, month: "Feb 2026" },
                    { id: "COM-003", companyName: "TechCorp Inc.", employeeName: "Sarah Jenkins", companyPayment: 150000, employeeSalary: 125000, commission: 25000, month: "Feb 2026" },
                    { id: "COM-004", companyName: "Stark Industries", employeeName: "Priya Patel", companyPayment: 90000, employeeSalary: 75000, commission: 15000, month: "Feb 2026" },
                    { id: "COM-005", companyName: "CyberDyne", employeeName: "David Chen", companyPayment: 130000, employeeSalary: 110000, commission: 20000, month: "Feb 2026" },
                ]);
                setLoading(false);
            }, 800);
        };
        fetchCommissions();
    }, []);

    const filteredCommissions = commissions.filter(c =>
        c.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.companyName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const formatINR = (amount: number) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
    };

    // Calculate Summary Metrics
    const totalCompanyRevenue = commissions.reduce((sum, record) => sum + record.companyPayment, 0);
    const totalEmployeeSalary = commissions.reduce((sum, record) => sum + record.employeeSalary, 0);
    const totalAgencyProfit = commissions.reduce((sum, record) => sum + record.commission, 0);

    return (
        <div className="space-y-6 pb-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Agency Commission</h1>
                    <p className="text-slate-500 text-sm mt-1">Track company billing, employee payouts, and agency profit margins.</p>
                </div>
                <div className="flex gap-3 w-full sm:w-auto">
                    <button className="flex items-center justify-center gap-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-lg shadow-sm transition-colors text-sm font-medium w-full sm:w-auto">
                        Export Report
                    </button>
                    <select className="px-4 py-2.5 bg-blue-50 border border-blue-200 text-blue-700 rounded-lg text-sm font-semibold hover:bg-blue-100 transition-colors outline-none cursor-pointer w-full sm:w-auto">
                        <option>February 2026</option>
                        <option>January 2026</option>
                        <option>December 2025</option>
                    </select>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                        <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                            <Building2 size={20} />
                        </div>
                        <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">+12.5%</span>
                    </div>
                    <div className="pt-4">
                        <p className="text-sm font-medium text-slate-500 mb-1">Total Company Revenue</p>
                        <h3 className="text-2xl font-bold text-slate-800">{formatINR(totalCompanyRevenue)}</h3>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                        <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                            <Users size={20} />
                        </div>
                        <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">+8.2%</span>
                    </div>
                    <div className="pt-4">
                        <p className="text-sm font-medium text-slate-500 mb-1">Total Employee Payouts</p>
                        <h3 className="text-2xl font-bold text-slate-800">{formatINR(totalEmployeeSalary)}</h3>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl shadow-md border border-blue-500 p-6 relative overflow-hidden">
                    <div className="absolute right-0 top-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-10 -mt-10 pointer-events-none"></div>
                    <div className="absolute left-10 bottom-0 w-24 h-24 bg-white opacity-10 rounded-full -mb-10 pointer-events-none"></div>

                    <div className="flex items-center justify-between pb-4 border-b border-blue-500/30 relative z-10">
                        <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center text-white backdrop-blur-sm">
                            <TrendingUp size={20} />
                        </div>
                        <span className="text-xs font-semibold text-blue-100 bg-black/20 px-2 py-1 rounded-full backdrop-blur-sm">+15.3%</span>
                    </div>
                    <div className="pt-4 relative z-10">
                        <p className="text-sm font-medium text-blue-100 mb-1">Total Agency Commission</p>
                        <h3 className="text-2xl font-bold text-white">{formatINR(totalAgencyProfit)}</h3>
                    </div>
                </div>
            </div>

            {/* Filter Bar */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="relative w-full sm:w-[400px]">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search size={18} className="text-slate-400" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search by employee or company..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2.5 w-full border border-slate-300 rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                    />
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button className="flex items-center gap-2 px-4 py-2.5 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors w-full justify-center">
                        <Filter size={16} />
                        Filters
                    </button>
                </div>
            </div>

            {/* Commission Grid */}
            <div className="bg-white shadow-sm rounded-xl border border-slate-200 overflow-hidden">
                {loading ? (
                    <div className="p-12 text-center flex flex-col items-center justify-center space-y-3">
                        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-slate-500">Calculating profit margins...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[1000px]">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-200">
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Client Company</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Deployed Employee</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Company Payment</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Employee Salary</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-800 uppercase tracking-wider text-right">Agency Commission</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {filteredCommissions.length > 0 ? (
                                    filteredCommissions.map((record) => (
                                        <tr key={record.id} className="hover:bg-slate-50/80 transition-colors group">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <Building2 size={16} className="text-slate-400" />
                                                    <span className="font-semibold text-slate-800">{record.companyName}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <Users size={16} className="text-slate-400" />
                                                    <span className="font-medium text-slate-700">{record.employeeName}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-right text-slate-700 font-medium">
                                                {formatINR(record.companyPayment)}
                                            </td>
                                            <td className="px-6 py-4 text-right text-slate-700 font-medium whitespace-nowrap">
                                                - {formatINR(record.employeeSalary)}
                                            </td>
                                            <td className="px-6 py-4 text-right bg-indigo-50/30">
                                                <span className="font-bold text-indigo-700 text-base">{formatINR(record.commission)}</span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                                            <div className="flex flex-col items-center justify-center">
                                                <IndianRupee size={48} className="text-slate-300 mb-4" />
                                                <p className="text-lg font-medium text-slate-700">No records found</p>
                                                <p className="text-sm mt-1">No commission data available for this criteria.</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
