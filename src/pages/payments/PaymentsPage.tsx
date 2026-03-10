import { useState, useEffect } from "react";
import { Search, Building2, Users, IndianRupee, CheckCircle2, Clock, Download } from "lucide-react";

interface CompanyPayment {
    id: string;
    companyName: string;
    month: string;
    amount: number;
    status: 'Paid' | 'Pending';
}

interface SalaryPayment {
    id: string;
    employeeName: string;
    month: string;
    salary: number;
    status: 'Paid' | 'Pending';
}

export default function PaymentsPage() {
    const [activeTab, setActiveTab] = useState<'company' | 'employee'>('company');
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    // Mock Data
    const [companyPayments, setCompanyPayments] = useState<CompanyPayment[]>([]);
    const [salaryPayments, setSalaryPayments] = useState<SalaryPayment[]>([]);

    useEffect(() => {
        const fetchData = () => {
            setLoading(true);
            setTimeout(() => {
                setCompanyPayments([
                    { id: "CP-101", companyName: "TCS", month: "Feb 2026", amount: 250000, status: "Paid" },
                    { id: "CP-102", companyName: "Infosys", month: "Feb 2026", amount: 180000, status: "Pending" },
                    { id: "CP-103", companyName: "TechCorp Inc.", month: "Feb 2026", amount: 450000, status: "Paid" },
                ]);

                setSalaryPayments([
                    { id: "SP-201", employeeName: "Ravi Kumar", month: "Feb 2026", salary: 18600, status: "Paid" },
                    { id: "SP-202", employeeName: "Mani Sharma", month: "Feb 2026", salary: 18500, status: "Pending" },
                    { id: "SP-203", employeeName: "Sarah Jenkins", month: "Feb 2026", salary: 110000, status: "Pending" },
                ]);

                setLoading(false);
            }, 800);
        };
        fetchData();
    }, []);

    const formatINR = (amount: number) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
    };

    const getStatusBadge = (status: string) => {
        if (status === 'Paid') {
            return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200"><CheckCircle2 size={12} /> Paid</span>;
        }
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200"><Clock size={12} /> Pending</span>;
    };

    const filteredCompanyPayments = companyPayments.filter(p => p.companyName.toLowerCase().includes(searchTerm.toLowerCase()));
    const filteredSalaryPayments = salaryPayments.filter(p => p.employeeName.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className="space-y-6 pb-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Payments</h1>
                    <p className="text-slate-500 text-sm mt-1">Track incoming client receivables and outgoing employee salaries.</p>
                </div>
                <div className="flex gap-3 w-full sm:w-auto">
                    <button className="flex items-center justify-center gap-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-lg shadow-sm transition-colors text-sm font-medium w-full sm:w-auto">
                        Payment History
                    </button>
                    <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg shadow-sm shadow-blue-600/20 transition-colors text-sm font-medium w-full sm:w-auto">
                        <IndianRupee size={18} />
                        Record Payment
                    </button>
                </div>
            </div>

            {/* Tabs & Search */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-4">
                <div className="flex items-center gap-2 w-full sm:w-auto p-1 bg-slate-100 rounded-lg border border-slate-200">
                    <button
                        onClick={() => setActiveTab('company')}
                        className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'company' ? 'bg-white text-blue-700 shadow-sm border border-slate-200/60' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'}`}
                    >
                        <Building2 size={16} />
                        Incoming (Companies)
                    </button>
                    <button
                        onClick={() => setActiveTab('employee')}
                        className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'employee' ? 'bg-white text-blue-700 shadow-sm border border-slate-200/60' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'}`}
                    >
                        <Users size={16} />
                        Outgoing (Salaries)
                    </button>
                </div>

                <div className="relative w-full sm:w-[300px]">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search size={18} className="text-slate-400" />
                    </div>
                    <input
                        type="text"
                        placeholder={activeTab === 'company' ? "Search companies..." : "Search employees..."}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 w-full border border-slate-300 rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                    />
                </div>
            </div>

            {/* Data Tables */}
            <div className="bg-white shadow-sm rounded-xl border border-slate-200 overflow-hidden">
                {loading ? (
                    <div className="p-12 text-center flex flex-col items-center justify-center space-y-3">
                        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-slate-500">Loading payment records...</p>
                    </div>
                ) : activeTab === 'company' ? (
                    /* Company Payments Table */
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-200">
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Company</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Billing Month</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Invoice Amount</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-center">Status</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {filteredCompanyPayments.length > 0 ? (
                                    filteredCompanyPayments.map((record) => (
                                        <tr key={record.id} className="hover:bg-slate-50/80 transition-colors">
                                            <td className="px-6 py-4 font-semibold text-slate-800 flex items-center gap-2">
                                                <Building2 size={16} className="text-slate-400" />
                                                {record.companyName}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-600">{record.month}</td>
                                            <td className="px-6 py-4 text-right font-bold text-slate-800">{formatINR(record.amount)}</td>
                                            <td className="px-6 py-4 text-center">{getStatusBadge(record.status)}</td>
                                            <td className="px-6 py-4 text-right space-x-2">
                                                {record.status === 'Pending' ? (
                                                    <button className="text-xs font-medium text-emerald-600 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-md transition-colors border border-emerald-200">
                                                        Mark Received
                                                    </button>
                                                ) : (
                                                    <button className="text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-md transition-colors flex items-center gap-1.5 inline-flex">
                                                        <Download size={12} /> Invoice
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-slate-500">No company payments found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    /* Employee Salaries Table */
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-200">
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Employee</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Payroll Month</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Net Salary</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-center">Status</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {filteredSalaryPayments.length > 0 ? (
                                    filteredSalaryPayments.map((record) => (
                                        <tr key={record.id} className="hover:bg-slate-50/80 transition-colors">
                                            <td className="px-6 py-4 font-semibold text-slate-800 flex items-center gap-2">
                                                <Users size={16} className="text-slate-400" />
                                                {record.employeeName}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-600">{record.month}</td>
                                            <td className="px-6 py-4 text-right font-bold text-slate-800">{formatINR(record.salary)}</td>
                                            <td className="px-6 py-4 text-center">{getStatusBadge(record.status)}</td>
                                            <td className="px-6 py-4 text-right space-x-2">
                                                {record.status === 'Pending' ? (
                                                    <button className="text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-md transition-colors border border-blue-200">
                                                        Mark Paid
                                                    </button>
                                                ) : (
                                                    <button className="text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-md transition-colors flex items-center gap-1.5 inline-flex">
                                                        <Download size={12} /> Payslip
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-slate-500">No salary payments found.</td>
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
