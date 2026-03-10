import { useState, useEffect } from "react";
import { Filter, Search, FileText, ChevronRight, Calculator, IndianRupee, CheckCircle2, Clock } from "lucide-react";

interface SalaryRecord {
    id: string;
    employeeName: string;
    companyName: string;
    baseSalary: number;
    overtime: number;
    deduction: number;
    netSalary: number;
    status: 'Paid' | 'Pending' | 'Processing';
    month: string;
}

export default function SalaryPage() {
    const [salaries, setSalaries] = useState<SalaryRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedMonth, setSelectedMonth] = useState("February 2026");

    useEffect(() => {
        // Simulated API fetch
        const fetchSalaries = () => {
            setTimeout(() => {
                setSalaries([
                    { id: "SAL-001", employeeName: "Ravi Kumar", companyName: "TCS", baseSalary: 20000, overtime: 1000, deduction: 2400, netSalary: 18600, status: "Pending", month: "Feb 2026" },
                    { id: "SAL-002", employeeName: "Mani Sharma", companyName: "Infosys", baseSalary: 18000, overtime: 500, deduction: 0, netSalary: 18500, status: "Paid", month: "Feb 2026" },
                    { id: "SAL-003", employeeName: "Sarah Jenkins", companyName: "TechCorp Inc.", baseSalary: 125000, overtime: 0, deduction: 15000, netSalary: 110000, status: "Processing", month: "Feb 2026" },
                    { id: "SAL-004", employeeName: "Priya Patel", companyName: "Stark Industries", baseSalary: 75000, overtime: 4500, deduction: 9000, netSalary: 70500, status: "Pending", month: "Feb 2026" },
                    { id: "SAL-005", employeeName: "David Chen", companyName: "CyberDyne", baseSalary: 110000, overtime: 0, deduction: 13200, netSalary: 96800, status: "Paid", month: "Feb 2026" },
                ]);
                setLoading(false);
            }, 800);
        };
        fetchSalaries();
    }, []);

    const filteredSalaries = salaries.filter(s =>
        s.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.companyName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'Paid': return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200"><CheckCircle2 size={12} /> Paid</span>;
            case 'Pending': return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200"><Clock size={12} /> Pending</span>;
            case 'Processing': return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200"><Calculator size={12} /> Processing</span>;
            default: return null;
        }
    };

    const formatINR = (amount: number) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
    };

    return (
        <div className="space-y-6 pb-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Salary Management</h1>
                    <p className="text-slate-500 text-sm mt-1">Calculate and manage monthly employee compensations.</p>
                </div>
                <div className="flex gap-3 w-full sm:w-auto">
                    <button className="flex items-center justify-center gap-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-lg shadow-sm transition-colors text-sm font-medium w-full sm:w-auto">
                        Export Report
                    </button>
                    <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg shadow-sm shadow-blue-600/20 transition-colors text-sm font-medium w-full sm:w-auto">
                        <Calculator size={18} />
                        Run Calculations
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto flex-1">
                    <div className="relative w-full sm:w-[300px]">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search size={18} className="text-slate-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search employee or company..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-2.5 w-full border border-slate-300 rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                        />
                    </div>

                    <select
                        value={selectedMonth}
                        onChange={(e) => setSelectedMonth(e.target.value)}
                        className="w-full sm:w-[200px] px-4 py-2.5 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors outline-none focus:ring-2 focus:ring-blue-500/50"
                    >
                        <option>March 2026</option>
                        <option>February 2026</option>
                        <option>January 2026</option>
                        <option>December 2025</option>
                    </select>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button className="flex items-center gap-2 px-4 py-2.5 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors w-full justify-center">
                        <Filter size={16} />
                        More Filters
                    </button>
                </div>
            </div>

            {/* Salary Grid */}
            <div className="bg-white shadow-sm rounded-xl border border-slate-200 overflow-hidden">
                {loading ? (
                    <div className="p-12 text-center flex flex-col items-center justify-center space-y-3">
                        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-slate-500">Loading payroll data...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[1000px]">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-200">
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Employee & Company</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Base Salary</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Overtime</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-rose-500 uppercase tracking-wider text-right">Deductions</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-800 uppercase tracking-wider text-right">Net Salary</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-center">Status</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {filteredSalaries.length > 0 ? (
                                    filteredSalaries.map((record) => (
                                        <tr key={record.id} className="hover:bg-slate-50/80 transition-colors group cursor-pointer">
                                            <td className="px-6 py-4">
                                                <div className="font-semibold text-slate-800">{record.employeeName}</div>
                                                <div className="text-xs text-slate-500 mt-0.5">{record.companyName}</div>
                                            </td>
                                            <td className="px-6 py-4 text-right text-slate-700 font-medium">
                                                {formatINR(record.baseSalary)}
                                            </td>
                                            <td className="px-6 py-4 text-right text-emerald-600 font-medium">
                                                +{formatINR(record.overtime)}
                                            </td>
                                            <td className="px-6 py-4 text-right text-rose-500 font-medium">
                                                -{formatINR(record.deduction)}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <span className="font-bold text-slate-800 text-base">{formatINR(record.netSalary)}</span>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                {getStatusBadge(record.status)}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors" title="View breakdown">
                                                        <FileText size={18} />
                                                    </button>
                                                    <button className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-md transition-colors">
                                                        <ChevronRight size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                                            <div className="flex flex-col items-center justify-center">
                                                <IndianRupee size={48} className="text-slate-300 mb-4" />
                                                <p className="text-lg font-medium text-slate-700">No records found</p>
                                                <p className="text-sm mt-1">No salary data calculated for this period.</p>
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
