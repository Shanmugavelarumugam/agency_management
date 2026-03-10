import { useState, useEffect } from "react";
import { Filter, Search, Calendar, Clock, UserCheck, UserX, AlertCircle, Building2 } from "lucide-react";

interface AttendanceRecord {
    id: string;
    employeeName: string;
    companyName: string;
    date: string;
    status: 'Present' | 'Absent' | 'Half Day' | 'On Leave';
    checkIn: string | null;
    checkOut: string | null;
    overtimeHours: number;
}

export default function AttendancePage() {
    const [records, setRecords] = useState<AttendanceRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedDate, setSelectedDate] = useState("Today");

    useEffect(() => {
        // Simulated API fetch
        const fetchAttendance = () => {
            setTimeout(() => {
                setRecords([
                    { id: "ATT-001", employeeName: "Sarah Jenkins", companyName: "TechCorp Inc.", date: "Today", status: "Present", checkIn: "08:55 AM", checkOut: "06:05 PM", overtimeHours: 0 },
                    { id: "ATT-002", employeeName: "Rahul Sharma", companyName: "Global Logistics", date: "Today", status: "Present", checkIn: "09:15 AM", checkOut: null, overtimeHours: 0 },
                    { id: "ATT-003", employeeName: "Anita Desai", companyName: "Acme Corp", date: "Today", status: "On Leave", checkIn: null, checkOut: null, overtimeHours: 0 },
                    { id: "ATT-004", employeeName: "Priya Patel", companyName: "Stark Industries", date: "Today", status: "Half Day", checkIn: "09:00 AM", checkOut: "01:00 PM", overtimeHours: 0 },
                    { id: "ATT-005", employeeName: "David Chen", companyName: "CyberDyne", date: "Today", status: "Absent", checkIn: null, checkOut: null, overtimeHours: 0 },
                    { id: "ATT-006", employeeName: "Ravi Kumar", companyName: "TCS", date: "Yesterday", status: "Present", checkIn: "08:50 AM", checkOut: "08:30 PM", overtimeHours: 3.5 },
                ]);
                setLoading(false);
            }, 800);
        };
        fetchAttendance();
    }, []);

    const filteredRecords = records.filter(r =>
        (r.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            r.companyName.toLowerCase().includes(searchTerm.toLowerCase())) &&
        (selectedDate === "All Time" || r.date === selectedDate)
    );

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'Present': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
            case 'Absent': return 'bg-rose-50 text-rose-700 border-rose-200';
            case 'Half Day': return 'bg-amber-50 text-amber-700 border-amber-200';
            case 'On Leave': return 'bg-blue-50 text-blue-700 border-blue-200';
            default: return 'bg-slate-50 text-slate-700 border-slate-200';
        }
    };

    // Summary Metrics (based on "Today")
    const todayRecords = records.filter(r => r.date === "Today");
    const presentCount = todayRecords.filter(r => r.status === 'Present').length;
    const absentCount = todayRecords.filter(r => r.status === 'Absent').length;
    const leaveCount = todayRecords.filter(r => r.status === 'On Leave' || r.status === 'Half Day').length;
    const totalCount = todayRecords.length;

    return (
        <div className="space-y-6 pb-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Daily Attendance</h1>
                    <p className="text-slate-500 text-sm mt-1">Monitor daily presence, leaves, and overtime for all deployed employees.</p>
                </div>
                <div className="flex gap-3 w-full sm:w-auto">
                    <button className="flex items-center justify-center gap-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-lg shadow-sm transition-colors text-sm font-medium w-full sm:w-auto">
                        Export Register
                    </button>
                    <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg shadow-sm shadow-blue-600/20 transition-colors text-sm font-medium w-full sm:w-auto">
                        <UserCheck size={18} />
                        Mark Attendance
                    </button>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-md bg-blue-50 flex items-center justify-center text-blue-600">
                            <Calendar size={16} />
                        </div>
                        <h3 className="text-sm font-medium text-slate-600">Total Deployed</h3>
                    </div>
                    <p className="text-2xl font-bold text-slate-800">{totalCount}</p>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-md bg-emerald-50 flex items-center justify-center text-emerald-600">
                            <UserCheck size={16} />
                        </div>
                        <h3 className="text-sm font-medium text-slate-600">Present</h3>
                    </div>
                    <p className="text-2xl font-bold text-emerald-600">{presentCount}</p>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-md bg-rose-50 flex items-center justify-center text-rose-600">
                            <UserX size={16} />
                        </div>
                        <h3 className="text-sm font-medium text-slate-600">Absent</h3>
                    </div>
                    <p className="text-2xl font-bold text-rose-600">{absentCount}</p>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-md bg-amber-50 flex items-center justify-center text-amber-600">
                            <AlertCircle size={16} />
                        </div>
                        <h3 className="text-sm font-medium text-slate-600">On Leave / Half Day</h3>
                    </div>
                    <p className="text-2xl font-bold text-amber-600">{leaveCount}</p>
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
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full sm:w-[150px] px-4 py-2.5 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors outline-none focus:ring-2 focus:ring-blue-500/50"
                    >
                        <option>Today</option>
                        <option>Yesterday</option>
                        <option>All Time</option>
                    </select>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <select className="px-4 py-2.5 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors outline-none w-full sm:w-auto">
                        <option>All Companies</option>
                        <option>TechCorp Inc.</option>
                        <option>Global Logistics</option>
                    </select>
                    <button className="flex items-center gap-2 px-4 py-2.5 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors w-full sm:w-auto justify-center">
                        <Filter size={16} />
                    </button>
                </div>
            </div>

            {/* Attendance Grid */}
            <div className="bg-white shadow-sm rounded-xl border border-slate-200 overflow-hidden">
                {loading ? (
                    <div className="p-12 text-center flex flex-col items-center justify-center space-y-3">
                        <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-slate-500">Loading daily register...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-200">
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Employee</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Company</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Check In</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Check Out</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Overtime</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {filteredRecords.length > 0 ? (
                                    filteredRecords.map((record) => (
                                        <tr key={record.id} className="hover:bg-slate-50/80 transition-colors group">
                                            <td className="px-6 py-4">
                                                <div className="font-semibold text-slate-800">{record.employeeName}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-1.5 text-sm text-slate-600">
                                                    <Building2 size={14} className="text-slate-400" />
                                                    {record.companyName}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusStyle(record.status)}`}>
                                                    {record.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
                                                    {record.checkIn ? <><Clock size={14} className="text-slate-400" /> {record.checkIn}</> : <span className="text-slate-400">-</span>}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
                                                    {record.checkOut ? <><Clock size={14} className="text-slate-400" /> {record.checkOut}</> : <span className="text-slate-400">-</span>}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                {record.overtimeHours > 0 ? (
                                                    <span className="inline-flex py-1 px-2 rounded-md bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-100">
                                                        +{record.overtimeHours} hrs
                                                    </span>
                                                ) : (
                                                    <span className="text-slate-400 text-sm">-</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                                                    Edit
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                                            <div className="flex flex-col items-center justify-center">
                                                <Calendar size={48} className="text-slate-300 mb-4" />
                                                <p className="text-lg font-medium text-slate-700">No records found</p>
                                                <p className="text-sm mt-1">No attendance data matches your search.</p>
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
