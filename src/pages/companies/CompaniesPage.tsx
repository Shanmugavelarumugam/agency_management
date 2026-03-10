import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Building2, Search, Filter, Plus, ChevronLeft, ChevronRight, Edit2, Trash2, Eye } from "lucide-react";
import type { Company } from "../../types/company.ts";

export default function CompaniesPage() {
    const [companies, setCompanies] = useState<Company[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const fetchCompanies = async () => {
            try {
                // Simulated API call
                setTimeout(() => {
                    setCompanies([
                        { id: "1", name: "TechCorp Inc.", industry: "Software & IT", employeesCount: 145, status: "Active" },
                        { id: "2", name: "Global Logistics Ltd", industry: "Transportation", employeesCount: 320, status: "Active" },
                        { id: "3", name: "Stark Industries", industry: "Manufacturing", employeesCount: 89, status: "Active" },
                        { id: "4", name: "Wayne Enterprises", industry: "Conglomerate", employeesCount: 450, status: "Active" },
                        { id: "5", name: "Acme Corp", industry: "Retail", employeesCount: 24, status: "Inactive" },
                        { id: "6", name: "CyberDyne Systems", industry: "Technology", employeesCount: 67, status: "Active" },
                        { id: "7", name: "Umbrella Corp", industry: "Pharmaceuticals", employeesCount: 512, status: "Inactive" },
                    ]);
                    setLoading(false);
                }, 800);
            } catch (error) {
                console.error("Failed to fetch companies", error);
                setLoading(false);
            }
        };

        fetchCompanies();
    }, []);

    const filteredCompanies: Company[] = companies.filter((c: Company) =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.industry.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6 pb-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Companies Directory</h1>
                    <p className="text-slate-500 text-sm mt-1">Manage partner companies and billing profiles.</p>
                </div>
                <Link
                    to="/companies/add"
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg shadow-sm shadow-blue-600/20 transition-colors text-sm font-medium"
                >
                    <Plus size={18} />
                    Add Company
                </Link>
            </div>

            {/* Filter Bar */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="relative w-full sm:w-96">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search size={18} className="text-slate-400" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search companies by name or industry..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2.5 w-full border border-slate-300 rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                    />
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button className="flex items-center gap-2 px-4 py-2.5 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors w-full sm:w-auto justify-center">
                        <Filter size={16} />
                        Filters
                    </button>
                    <select className="px-4 py-2.5 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors outline-none focus:ring-2 focus:ring-blue-500/50">
                        <option>All Status</option>
                        <option>Active</option>
                        <option>Inactive</option>
                    </select>
                </div>
            </div>

            {/* Data Table */}
            <div className="bg-white shadow-sm rounded-xl border border-slate-200 overflow-hidden">
                {loading ? (
                    <div className="p-12 text-center text-slate-500 flex flex-col items-center justify-center space-y-3">
                        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                        <p>Loading company directory...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-200">
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Company Info</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Industry</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Active Deployments</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {filteredCompanies.length > 0 ? (
                                    filteredCompanies.map((company: Company) => (
                                        <tr key={company.id} className="hover:bg-slate-50/80 transition-colors group">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center border border-indigo-100 shrink-0">
                                                        <Building2 size={20} className="text-indigo-600" />
                                                    </div>
                                                    <div>
                                                        <div className="font-semibold text-slate-800">{company.name}</div>
                                                        <div className="text-xs text-slate-500 mt-0.5">ID: CMP-{company.id.padStart(4, '0')}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
                                                    {company.industry}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <div className="flex -space-x-2">
                                                        {[...Array(Math.min(3, Math.ceil(company.employeesCount / 50)))].map((_, i) => (
                                                            <div key={i} className="inline-block h-6 w-6 rounded-full ring-2 ring-white bg-slate-200 flex items-center justify-center overflow-hidden">
                                                                <img src={`https://ui-avatars.com/api/?name=Employee+${i}&background=random&color=fff&size=24`} alt="avatar" />
                                                            </div>
                                                        ))}
                                                    </div>
                                                    <span className="text-sm font-medium text-slate-700 ml-1">{company.employeesCount} staff</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${company.status === 'Active'
                                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                                    : 'bg-rose-50 text-rose-700 border-rose-200'
                                                    }`}>
                                                    {company.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors" title="View details">
                                                        <Eye size={18} />
                                                    </button>
                                                    <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors" title="Edit company">
                                                        <Edit2 size={18} />
                                                    </button>
                                                    <button className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors" title="Delete">
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                                            No companies found matching "{searchTerm}"
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Pagination */}
                {!loading && filteredCompanies.length > 0 && (
                    <div className="px-6 py-4 border-t border-slate-200 bg-white flex items-center justify-between">
                        <div className="text-sm text-slate-500">
                            Showing <span className="font-medium text-slate-800">1</span> to <span className="font-medium text-slate-800">{filteredCompanies.length}</span> of <span className="font-medium text-slate-800">{filteredCompanies.length}</span> results
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="p-2 border border-slate-300 rounded-md text-slate-400 hover:bg-slate-50 disabled:opacity-50" disabled>
                                <ChevronLeft size={16} />
                            </button>
                            <button className="px-3 py-1 border border-blue-600 bg-blue-50 text-blue-600 rounded-md text-sm font-medium">1</button>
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
