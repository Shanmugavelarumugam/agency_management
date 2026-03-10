import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Users, Search, Filter, Plus, ChevronLeft, ChevronRight, Edit2, Trash2, Eye, Briefcase, Building2 } from "lucide-react";
import type { Employee } from "../../types/employee.ts";

export default function EmployeesPage() {
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                // Simulated API Call
                setTimeout(() => {
                    setEmployees([
                        { id: "EMP-0012", firstName: "Sarah", lastName: "Jenkins", email: "sarah.j@company.com", phone: "+91 98765 43210", role: "Senior Developer", department: "IT", companyName: "TechCorp Inc.", status: "Deployed", joinDate: "12 Aug 2022", salary: 125000 },
                        { id: "EMP-0045", firstName: "Rahul", lastName: "Sharma", email: "rahul.s@company.com", phone: "+91 91234 56789", role: "Logistics Manager", department: "Operations", companyName: "Global Logistics", status: "Deployed", joinDate: "05 Jan 2023", salary: 85000 },
                        { id: "EMP-0089", firstName: "Priya", lastName: "Patel", email: "priya.p@company.com", phone: "+91 99887 76655", role: "QA Engineer", department: "Testing", companyName: "Stark Industries", status: "Available", joinDate: "22 Mar 2023", salary: 75000 },
                        { id: "EMP-0102", firstName: "Michael", lastName: "Ross", email: "mike.r@company.com", phone: "+91 98712 34567", role: "HR Executive", department: "Human Resources", companyName: "Wayne Enterprises", status: "On Leave", joinDate: "15 Nov 2021", salary: 65000 },
                        { id: "EMP-0155", firstName: "Anita", lastName: "Desai", email: "anita.d@company.com", phone: "+91 90123 45678", role: "Financial Analyst", department: "Finance", companyName: "Acme Corp", status: "Deployed", joinDate: "10 Feb 2024", salary: 95000 },
                        { id: "EMP-0210", firstName: "David", lastName: "Chen", email: "david.c@company.com", phone: "+91 93456 78901", role: "Systems Admin", department: "IT", companyName: "CyberDyne", status: "Inactive", joinDate: "01 Sep 2020", salary: 110000 },
                    ]);
                    setLoading(false);
                }, 800);
            } catch (error) {
                console.error("Failed to fetch employees", error);
                setLoading(false);
            }
        };

        fetchEmployees();
    }, []);

    const filteredEmployees = employees.filter(e =>
        e.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        e.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        e.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (e.companyName && e.companyName.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'Deployed': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
            case 'Available': return 'bg-blue-50 text-blue-700 border-blue-200';
            case 'On Leave': return 'bg-amber-50 text-amber-700 border-amber-200';
            case 'Inactive': return 'bg-rose-50 text-rose-700 border-rose-200';
            default: return 'bg-slate-50 text-slate-700 border-slate-200';
        }
    };

    return (
        <div className="space-y-6 pb-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Agency Employees</h1>
                    <p className="text-slate-500 text-sm mt-1">Manage personnel, roles, and current deployment assignments.</p>
                </div>
                <div className="flex gap-3 w-full sm:w-auto">
                    <button className="flex items-center justify-center gap-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-lg shadow-sm transition-colors text-sm font-medium w-full sm:w-auto">
                        Export CSV
                    </button>
                    <Link
                        to="/employees/add"
                        className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg shadow-sm shadow-blue-600/20 transition-colors text-sm font-medium w-full sm:w-auto"
                    >
                        <Plus size={18} />
                        Add Employee
                    </Link>
                </div>
            </div>

            {/* Filter Bar */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="relative w-full sm:w-[450px]">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search size={18} className="text-slate-400" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search employees by name, role, or company..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2.5 w-full border border-slate-300 rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                    />
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button className="flex items-center gap-2 px-4 py-2.5 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors w-full sm:w-auto justify-center">
                        <Filter size={16} />
                        More Filters
                    </button>
                    <select className="px-4 py-2.5 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors outline-none focus:ring-2 focus:ring-blue-500/50">
                        <option>All Statuses</option>
                        <option>Deployed</option>
                        <option>Available</option>
                        <option>On Leave</option>
                    </select>
                </div>
            </div>

            {/* Data Table */}
            <div className="bg-white shadow-sm rounded-xl border border-slate-200 overflow-hidden">
                {loading ? (
                    <div className="p-12 text-center text-slate-500 flex flex-col items-center justify-center space-y-3">
                        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                        <p>Loading employee network...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[1000px]">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-200">
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Employee Profile</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Role & Dept</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Current Deployment</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {filteredEmployees.length > 0 ? (
                                    filteredEmployees.map((emp) => (
                                        <tr key={emp.id} className="hover:bg-slate-50/80 transition-colors group">
                                            {/* Profile Column */}
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="relative">
                                                        <img
                                                            src={`https://ui-avatars.com/api/?name=${emp.firstName}+${emp.lastName}&background=eff6ff&color=3b82f6&size=40`}
                                                            alt={emp.firstName}
                                                            className="w-10 h-10 rounded-full border border-blue-100"
                                                        />
                                                        <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white 
                                                            ${emp.status === 'Deployed' ? 'bg-emerald-500' :
                                                                emp.status === 'Available' ? 'bg-blue-500' :
                                                                    emp.status === 'On Leave' ? 'bg-amber-500' : 'bg-rose-500'}`}
                                                        ></span>
                                                    </div>
                                                    <div>
                                                        <div className="font-semibold text-slate-800">{emp.firstName} {emp.lastName}</div>
                                                        <div className="text-xs text-slate-500 mt-0.5">{emp.email}</div>
                                                    </div>
                                                </div>
                                            </td>

                                            {/* Role Column */}
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col gap-1">
                                                    <div className="text-sm font-medium text-slate-800 flex items-center gap-1.5">
                                                        <Briefcase size={14} className="text-slate-400" />
                                                        {emp.role}
                                                    </div>
                                                    <div className="text-xs text-slate-500">{emp.department}</div>
                                                </div>
                                            </td>

                                            {/* Deployment Column */}
                                            <td className="px-6 py-4">
                                                {emp.status === 'Deployed' && emp.companyName ? (
                                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
                                                        <Building2 size={12} className="text-slate-500" />
                                                        {emp.companyName}
                                                    </span>
                                                ) : emp.status === 'Available' ? (
                                                    <span className="text-sm text-slate-400 italic">Ready for placement</span>
                                                ) : (
                                                    <span className="text-sm text-slate-400">-</span>
                                                )}
                                            </td>

                                            {/* Status Column */}
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusStyle(emp.status)}`}>
                                                    {emp.status}
                                                </span>
                                            </td>

                                            {/* Actions Column */}
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors" title="View profile">
                                                        <Eye size={18} />
                                                    </button>
                                                    <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors" title="Edit details">
                                                        <Edit2 size={18} />
                                                    </button>
                                                    <button className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors" title="Archive employee">
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                                            <div className="flex flex-col items-center justify-center">
                                                <Users size={48} className="text-slate-300 mb-4" />
                                                <p className="text-lg font-medium text-slate-700">No employees found</p>
                                                <p className="text-sm mt-1">We couldn't find anyone matching "{searchTerm}"</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Pagination */}
                {!loading && filteredEmployees.length > 0 && (
                    <div className="px-6 py-4 border-t border-slate-200 bg-white flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="text-sm text-slate-500">
                            Showing <span className="font-medium text-slate-800">1</span> to <span className="font-medium text-slate-800">{filteredEmployees.length}</span> of <span className="font-medium text-slate-800">{filteredEmployees.length}</span> personnel
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="p-2 border border-slate-300 rounded-md text-slate-400 hover:bg-slate-50 disabled:opacity-50" disabled>
                                <ChevronLeft size={16} />
                            </button>
                            <button className="px-3 py-1 border border-blue-600 bg-blue-50 text-blue-600 rounded-md text-sm font-medium">1</button>
                            <button className="px-3 py-1 border border-transparent text-slate-600 hover:bg-slate-50 rounded-md text-sm font-medium">2</button>
                            <button className="px-3 py-1 border border-transparent text-slate-600 hover:bg-slate-50 rounded-md text-sm font-medium">3</button>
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
