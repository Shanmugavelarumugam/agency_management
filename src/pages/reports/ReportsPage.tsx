export default function ReportsPage() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-slate-800">Reports & Analytics</h1>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md shadow-sm transition-colors text-sm font-medium">
                    Export Data
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white shadow-sm rounded-xl border border-slate-200 p-8 flex items-center justify-center text-slate-500 h-64">
                    Financial Reports Area
                </div>
                <div className="bg-white shadow-sm rounded-xl border border-slate-200 p-8 flex items-center justify-center text-slate-500 h-64">
                    Operational Reports Area
                </div>
            </div>
        </div>
    );
}
