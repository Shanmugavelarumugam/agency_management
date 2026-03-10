import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, Filter, Plus, ChevronLeft, ChevronRight, Briefcase, Building2, MapPin, ExternalLink, Activity } from "lucide-react";

interface Deployment {
    id: string;
    employeeName: string;
    employeeRole: string;
    companyName: string;
    location: string;
    startDate: string;
    endDate: string | null;
    status: 'Active' | 'Ending Soon' | 'Completed';
    billingRate: number;
}

export default function DeploymentsPage() {
    const [deployments, setDeployments] = useState<Deployment[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const fetchDeployments = async () => {
            try {
                // Simulated API Call
                setTimeout(() => {
                    setDeployments([
                        { id: "DPL-2041", employeeName: "Sarah Jenkins", employeeRole: "Senior Developer", companyName: "TechCorp Inc.", location: "Bangalore, KA", startDate: "15 Aug 2022", endDate: null, status: "Active", billingRate: 150000 },
                        { id: "DPL-2088", employeeName: "Rahul Sharma", employeeRole: "Logistics Manager", companyName: "Global Logistics", location: "Mumbai, MH", startDate: "10 Jan 2023", endDate: "10 Jan 2024", status: "Ending Soon", billingRate: 110000 },
                        { id: "DPL-2105", employeeName: "Anita Desai", employeeRole: "Financial Analyst", companyName: "Acme Corp", location: "Delhi, DL", startDate: "20 Feb 2024", endDate: null, status: "Active", billingRate: 125000 },
                        { id: "DPL-1980", employeeName: "David Chen", employeeRole: "Systems Admin", companyName: "CyberDyne", location: "Hyderabad, TS", startDate: "01 Sep 2020", endDate: "31 Aug 2023", status: "Completed", billingRate: 140000 },
                        { id: "DPL-2150", employeeName: "Pooja Singh", employeeRole: "UX Designer", companyName: "Innovatech", location: "Pune, MH", startDate: "05 Mar 2024", endDate: null, status: "Active", billingRate: 95000 },
                    ]);
                    setLoading(false);
                }, 800);
            } catch (error) {
                console.error("Failed to fetch deployments", error);
                setLoading(false);
            }
        };

        fetchDeployments();
    }, []);

    const filteredDeployments = deployments.filter(d =>
        d.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.employeeRole.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'Active': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
            case 'Ending Soon': return 'bg-amber-50 text-amber-700 border-amber-200';
            case 'Completed': return 'bg-slate-100 text-slate-700 border-slate-300';
            default: return 'bg-slate-50 text-slate-700 border-slate-200';
        }
    };

    return (
        <div className="space-y-6 pb-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Active Deployments</h1>
                    <p className="text-slate-500 text-sm mt-1">Track employee assignments and company allocations.</p>
                </div>
                <div className="flex gap-3 w-full sm:w-auto">
                    <button className="flex items-center justify-center gap-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-lg shadow-sm transition-colors text-sm font-medium w-full sm:w-auto">
                        Export CSV
                    </button>
                    <Link
                        to="/deployments/assign"
                        className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg shadow-sm shadow-blue-600/20 transition-colors text-sm font-medium w-full sm:w-auto"
                    >
                        <Plus size={18} />
                        New Assignment
                    </Link>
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
                        placeholder="Search by employee, company, or role..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2.5 w-full border border-slate-300 rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                    />
                </div>

                <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                    <select className="px-4 py-2.5 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors outline-none focus:ring-2 focus:ring-blue-500/50 flex-1 sm:flex-none">
                        <option>All Companies</option>
                        <option>TechCorp Inc.</option>
                        <option>Global Logistics</option>
                    </select>
                    <select className="px-4 py-2.5 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors outline-none focus:ring-2 focus:ring-blue-500/50 flex-1 sm:flex-none">
                        <option>All Statuses</option>
                        <option>Active</option>
                        <option>Ending Soon</option>
                        <option>Completed</option>
                    </select>
                    <button className="flex items-center gap-2 px-3 py-2.5 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors justify-center">
                        <Filter size={16} />
                    </button>
                </div>
            </div>

            {/* Data Table */}
            <div className="bg-white shadow-sm rounded-xl border border-slate-200 overflow-hidden">
                {loading ? (
                    <div className="p-12 text-center text-slate-500 flex flex-col items-center justify-center space-y-3">
                        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                        <p>Loading deployment records...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[1000px]">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-200">
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Reference</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Assigned Employee</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Client Company</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Duration</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {filteredDeployments.length > 0 ? (
                                    filteredDeployments.map((dep) => (
                                        <tr key={dep.id} className="hover:bg-slate-50/80 transition-colors group">
                                            {/* ID Column */}
                                            <td className="px-6 py-4">
                                                <span className="text-sm font-medium text-slate-700 font-mono bg-slate-100 px-2 py-1 rounded">{dep.id}</span>
                                            </td>

                                            {/* Employee Column */}
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <img
                                                        src={`https://ui-avatars.com/api/?name=${dep.employeeName}&background=eff6ff&color=3b82f6&size=36`}
                                                        alt={dep.employeeName}
                                                        className="w-9 h-9 rounded-full border border-blue-100 hidden sm:block"
                                                    />
                                                    <div>
                                                        <div className="font-semibold text-slate-800 text-sm hover:text-blue-600 cursor-pointer">{dep.employeeName}</div>
                                                        <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                                                            <Briefcase size={12} /> {dep.employeeRole}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>

                                            {/* Company Column */}
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col gap-1">
                                                    <div className="text-sm font-medium text-slate-800 flex items-center gap-1.5 hover:text-blue-600 cursor-pointer">
                                                        <Building2 size={14} className="text-slate-400" />
                                                        {dep.companyName}
                                                    </div>
                                                    <div className="text-xs text-slate-500 flex items-center gap-1">
                                                        <MapPin size={12} /> {dep.location}
                                                    </div>
                                                </div>
                                            </td>

                                            {/* Duration Column */}
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col gap-1">
                                                    <div className="text-sm text-slate-700">From: <span className="font-medium">{dep.startDate}</span></div>
                                                    <div className="text-xs text-slate-500">
                                                        To: {dep.endDate ? <span className="font-medium text-slate-700">{dep.endDate}</span> : <span className="italic">Present</span>}
                                                    </div>
                                                </div>
                                            </td>

                                            {/* Status Column */}
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col items-start gap-1.5">
                                                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusStyle(dep.status)}`}>
                                                        {dep.status === 'Active' && <Activity size={10} className="mr-1.5" />}
                                                        {dep.status}
                                                    </span>
                                                    <span className="text-[11px] text-slate-500 font-medium">Billing: ₹{(dep.billingRate / 1000).toFixed(0)}k/mo</span>
                                                </div>
                                            </td>

                                            {/* Actions Column */}
                                            <td className="px-6 py-4 text-right">
                                                <button className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-600 bg-blue-50 border border-transparent hover:border-blue-200 rounded-md transition-all opacity-0 group-hover:opacity-100">
                                                    Manage
                                                    <ExternalLink size={12} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                                            <div className="flex flex-col items-center justify-center">
                                                <Briefcase size={48} className="text-slate-300 mb-4" />
                                                <p className="text-lg font-medium text-slate-700">No deployments found</p>
                                                <p className="text-sm mt-1">We couldn't find any assignments matching your criteria.</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Pagination */}
                {!loading && filteredDeployments.length > 0 && (
                    <div className="px-6 py-4 border-t border-slate-200 bg-white flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="text-sm text-slate-500">
                            Showing <span className="font-medium text-slate-800">1</span> to <span className="font-medium text-slate-800">{filteredDeployments.length}</span> of <span className="font-medium text-slate-800">{filteredDeployments.length}</span> deployments
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="p-2 border border-slate-300 rounded-md text-slate-400 hover:bg-slate-50 disabled:opacity-50" disabled>
                                <ChevronLeft size={16} />
                            </button>
                            <button className="px-3 py-1 border border-blue-600 bg-blue-50 text-blue-600 rounded-md text-sm font-medium">1</button>
                            <button className="px-3 py-1 border border-transparent text-slate-600 hover:bg-slate-50 rounded-md text-sm font-medium">2</button>
                            <button className="p-2 border border-slate-300 rounded-md text-slate-600 hover:bg-slate-50">
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
