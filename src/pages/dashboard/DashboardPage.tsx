import React from "react";
import {
    Users,
    Building2,
    Briefcase,
    DollarSign,
    TrendingUp,
    ArrowUpRight,
    ArrowDownRight,
    Activity
} from "lucide-react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar
} from 'recharts';

// --- MOCK DATA ---
const revenueData = [
    { name: 'Jan', revenue: 45000, commission: 2400 },
    { name: 'Feb', revenue: 52000, commission: 4398 },
    { name: 'Mar', revenue: 48000, commission: 9800 },
    { name: 'Apr', revenue: 61000, commission: 3908 },
    { name: 'May', revenue: 59000, commission: 4800 },
    { name: 'Jun', revenue: 67000, commission: 3800 },
    { name: 'Jul', revenue: 75000, commission: 6300 },
];

const deploymentData = [
    { name: 'TechCorp Inc.', count: 120 },
    { name: 'Global Logistics', count: 98 },
    { name: 'Stark Industries', count: 86 },
    { name: 'Wayne Enterprises', count: 99 },
    { name: 'Acme Corp', count: 85 },
];

const recentActivities = [
    { id: 1, action: "New Deployment", user: "Sarah Jenkins", target: "TechCorp Inc.", time: "2 hours ago", status: "success" },
    { id: 2, action: "Salary Rules Updated", user: "Admin", target: "Global Logistics", time: "4 hours ago", status: "info" },
    { id: 3, action: "Payment Received", user: "Finance Dept", target: "₹1,45,000 via NEFT", time: "5 hours ago", status: "success" },
    { id: 4, action: "Employee Resigned", user: "Mike Ross", target: "Pearson Hardman", time: "1 day ago", status: "warning" },
    { id: 5, action: "New Company Added", user: "Admin", target: "Stark Industries", time: "1 day ago", status: "info" },
];

// --- COMPONENTS ---
export default function DashboardPage() {
    return (
        <div className="space-y-6 pb-8">
            {/* Header section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Dashboard Overview</h1>
                    <p className="text-slate-500 text-sm mt-1">Welcome back! Here's what's happening today.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
                        <Activity size={16} />
                        Download Report
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm shadow-blue-600/20">
                        <Briefcase size={16} />
                        Quick Deploy
                    </button>
                </div>
            </div>

            {/* KPI Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                <StatCard
                    title="Total Employees"
                    value="1,248"
                    trend="+12%"
                    isPositive={true}
                    icon={<Users size={24} className="text-blue-600" />}
                    bgColor="bg-blue-100/50"
                />
                <StatCard
                    title="Active Companies"
                    value="84"
                    trend="+4"
                    isPositive={true}
                    icon={<Building2 size={24} className="text-emerald-600" />}
                    bgColor="bg-emerald-100/50"
                />
                <StatCard
                    title="Active Deployments"
                    value="1,092"
                    trend="-2%"
                    isPositive={false}
                    icon={<Briefcase size={24} className="text-amber-600" />}
                    bgColor="bg-amber-100/50"
                />
                <StatCard
                    title="Monthly Commission"
                    value="₹4,25,000"
                    trend="+18%"
                    isPositive={true}
                    icon={<DollarSign size={24} className="text-indigo-600" />}
                    bgColor="bg-indigo-100/50"
                />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Main Revenue Chart */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-slate-800">INR Gross Revenue & Commission</h3>
                            <p className="text-sm text-slate-500">Monthly financial breakdown (₹)</p>
                        </div>
                        <select className="bg-slate-50 border border-slate-300 text-slate-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2 outline-none">
                            <option>This Year</option>
                            <option>Last 6 Months</option>
                            <option>Year to Date</option>
                        </select>
                    </div>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorCommission" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} tickFormatter={(value) => `₹${value / 1000}k`} dx={-10} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    formatter={(value: any) => [`₹${Number(value).toLocaleString('en-IN')}`, undefined]}
                                />
                                <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" name="Total Revenue (₹)" />
                                <Area type="monotone" dataKey="commission" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorCommission)" name="Our Commission (₹)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Sectors Bar Chart */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
                    <div className="mb-6">
                        <h3 className="text-lg font-bold text-slate-800">Deployment by Company</h3>
                        <p className="text-sm text-slate-500">Active worker distribution</p>
                    </div>
                    <div className="flex-1 w-full min-h-[280px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={deploymentData} layout="vertical" margin={{ top: 10, right: 30, left: 20, bottom: 5 }}>
                                <XAxis type="number" hide />
                                <YAxis
                                    dataKey="name"
                                    type="category"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#475569', fontSize: 13, fontWeight: 600 }}
                                    width={120}
                                />
                                <Tooltip
                                    cursor={{ fill: 'transparent' }}
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }}
                                    itemStyle={{ color: '#1e293b', fontWeight: 600 }}
                                />
                                <Bar
                                    dataKey="count"
                                    fill="#6366f1"
                                    radius={[0, 6, 6, 0]}
                                    barSize={20}
                                    name="Active Employees"
                                    animationDuration={1500}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

            </div>

            {/* Tables & Activity Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Pending Invoices / Alerts Table */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden text-sm">
                    <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50/50">
                        <h3 className="text-lg font-bold text-slate-800">Pending Company Payments</h3>
                        <a href="/payments" className="text-blue-600 font-medium hover:text-blue-800 hover:underline">View All</a>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-white text-slate-500 uppercase text-xs tracking-wider border-b border-slate-200">
                                    <th className="px-6 py-4 font-semibold">Company</th>
                                    <th className="px-6 py-4 font-semibold">Invoice Ref</th>
                                    <th className="px-6 py-4 font-semibold">Amount</th>
                                    <th className="px-6 py-4 font-semibold">Due Date</th>
                                    <th className="px-6 py-4 font-semibold text-right">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                <tr className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-slate-800">TechCorp Inc.</td>
                                    <td className="px-6 py-4 text-slate-500">#INV-2024-001</td>
                                    <td className="px-6 py-4 font-medium text-slate-800">₹12,45,000</td>
                                    <td className="px-6 py-4 text-slate-500">Oct 12, 2024</td>
                                    <td className="px-6 py-4 text-right">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 border border-red-200">Overdue</span>
                                    </td>
                                </tr>
                                <tr className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-slate-800">Global Logistics</td>
                                    <td className="px-6 py-4 text-slate-500">#INV-2024-002</td>
                                    <td className="px-6 py-4 font-medium text-slate-800">₹8,90,000</td>
                                    <td className="px-6 py-4 text-slate-500">Oct 15, 2024</td>
                                    <td className="px-6 py-4 text-right">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800 border border-amber-200">Pending</span>
                                    </td>
                                </tr>
                                <tr className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-slate-800">Stark Industries</td>
                                    <td className="px-6 py-4 text-slate-500">#INV-2024-005</td>
                                    <td className="px-6 py-4 font-medium text-slate-800">₹54,20,000</td>
                                    <td className="px-6 py-4 text-slate-500">Oct 18, 2024</td>
                                    <td className="px-6 py-4 text-right">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">Paid</span>
                                    </td>
                                </tr>
                                <tr className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-slate-800">Wayne Enterprises</td>
                                    <td className="px-6 py-4 text-slate-500">#INV-2024-006</td>
                                    <td className="px-6 py-4 font-medium text-slate-800">₹3,40,000</td>
                                    <td className="px-6 py-4 text-slate-500">Oct 20, 2024</td>
                                    <td className="px-6 py-4 text-right">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800 border border-amber-200">Pending</span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recent Activity List */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200">
                    <div className="p-6 border-b border-slate-200 bg-slate-50/50">
                        <h3 className="text-lg font-bold text-slate-800">Recent Activity</h3>
                    </div>
                    <div className="p-6">
                        <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">

                            {recentActivities.map((activity) => (
                                <div key={activity.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10 
                    ${activity.status === 'success' ? 'text-emerald-500' :
                                            activity.status === 'warning' ? 'text-amber-500' : 'text-blue-500'}`}
                                    >
                                        {activity.status === 'success' ? <TrendingUp size={18} /> :
                                            activity.status === 'warning' ? <Activity size={18} /> :
                                                <Activity size={18} />}
                                    </div>
                                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] pl-4 md:pl-0 md:group-odd:pr-4 md:group-even:pl-4">
                                        <div className="flex flex-col">
                                            <div className="text-sm font-semibold text-slate-800">{activity.action}</div>
                                            <div className="text-xs text-slate-500 mt-1">
                                                <span className="font-medium text-slate-700">{activity.user}</span> → {activity.target}
                                            </div>
                                            <time className="text-[11px] text-slate-400 mt-1 font-medium">{activity.time}</time>
                                        </div>
                                    </div>
                                </div>
                            ))}

                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

// --- SUBCOMPONENTS ---

interface StatCardProps {
    title: string;
    value: string;
    trend: string;
    isPositive: boolean;
    icon: React.ReactNode;
    bgColor: string;
}

function StatCard({ title, value, trend, isPositive, icon, bgColor }: StatCardProps) {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 transition-all duration-200 hover:shadow-md hover:-translate-y-1">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-sm font-medium text-slate-500">{title}</p>
                    <h3 className="text-3xl font-bold text-slate-800 mt-2 tracking-tight">{value}</h3>
                </div>
                <div className={`p-3 rounded-xl ${bgColor}`}>
                    {icon}
                </div>
            </div>
            <div className="mt-4 flex items-center">
                <span className={`flex items-center text-sm font-semibold ${isPositive ? 'text-emerald-600' : 'text-red-500'}`}>
                    {isPositive ? <ArrowUpRight size={16} className="mr-1" /> : <ArrowDownRight size={16} className="mr-1" />}
                    {trend}
                </span>
                <span className="text-slate-400 text-sm ml-2">vs last month</span>
            </div>
        </div>
    );
}
