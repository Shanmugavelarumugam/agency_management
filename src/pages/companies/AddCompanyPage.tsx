import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save, Building2, User, Phone, Mail, MapPin, Percent, Calendar, FileText, ShieldCheck, Clock } from "lucide-react";

export default function AddCompanyPage() {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Form state
    const [formData, setFormData] = useState({
        name: "",
        industry: "IT/Software",
        contactPerson: "",
        phone: "",
        email: "",
        address: "",
        commission: "",
        contractStartDate: "",
        notes: "",
        salaryRules: {
            hasPF: false,
            hasESI: false,
            hasOvertime: false,
            overtimeRate: 1.5
        }
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;

        if (type === 'checkbox') {
            const checked = (e.target as HTMLInputElement).checked;
            if (name.startsWith('rule_')) {
                const ruleName = name.replace('rule_', '');
                setFormData(prev => ({
                    ...prev,
                    salaryRules: {
                        ...prev.salaryRules,
                        [ruleName]: checked
                    }
                }));
            }
        } else if (name === 'overtimeRate') {
            setFormData(prev => ({
                ...prev,
                salaryRules: {
                    ...prev.salaryRules,
                    overtimeRate: parseFloat(value) || 0
                }
            }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call to save company
        setTimeout(() => {
            setIsSubmitting(false);
            // In a real app we'd dispatch this to Redux/Context/API here.
            // For now, just navigate back to the list.
            navigate('/companies');
        }, 1000);
    };

    return (
        <div className="space-y-6 max-w-4xl mx-auto pb-10">
            {/* Header / Breadcrumb */}
            <div className="flex items-center gap-4">
                <button
                    onClick={() => navigate('/companies')}
                    className="p-2 border border-slate-300 rounded-lg hover:bg-slate-50 text-slate-500 transition-colors"
                    title="Back to Companies"
                >
                    <ArrowLeft size={20} />
                </button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Add New Company</h1>
                    <p className="text-sm text-slate-500 mt-1">Register a new client company for deployment tracking.</p>
                </div>
            </div>

            {/* Form Container */}
            <form onSubmit={handleSubmit} className="bg-white border border-slate-200 shadow-sm rounded-xl overflow-hidden">
                <div className="p-6 md:p-8 space-y-8">

                    {/* Section 1: Basic Info */}
                    <div>
                        <h2 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-2 mb-4">Company Details</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Company Name <span className="text-red-500">*</span></label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Building2 size={16} className="text-slate-400" />
                                    </div>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="pl-9 w-full rounded-lg border border-slate-300 py-2.5 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                                        placeholder="e.g., Acme Corporation"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Industry</label>
                                <select
                                    name="industry"
                                    value={formData.industry}
                                    onChange={handleChange}
                                    className="w-full rounded-lg border border-slate-300 py-2.5 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all bg-white"
                                >
                                    <option>IT/Software</option>
                                    <option>Healthcare</option>
                                    <option>Manufacturing</option>
                                    <option>Retail/E-commerce</option>
                                    <option>Logistics</option>
                                    <option>Construction</option>
                                    <option>Other</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Section 2: Contact Info */}
                    <div>
                        <h2 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-2 mb-4">Contact Information</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Primary Contact Person</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <User size={16} className="text-slate-400" />
                                    </div>
                                    <input
                                        type="text"
                                        name="contactPerson"
                                        value={formData.contactPerson}
                                        onChange={handleChange}
                                        className="pl-9 w-full rounded-lg border border-slate-300 py-2.5 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                                        placeholder="Full Name"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Phone Number</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Phone size={16} className="text-slate-400" />
                                    </div>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="pl-9 w-full rounded-lg border border-slate-300 py-2.5 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                                        placeholder="+91 98765 43210"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Email Address</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Mail size={16} className="text-slate-400" />
                                    </div>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="pl-9 w-full rounded-lg border border-slate-300 py-2.5 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                                        placeholder="contact@company.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Office Address</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <MapPin size={16} className="text-slate-400" />
                                    </div>
                                    <input
                                        type="text"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        className="pl-9 w-full rounded-lg border border-slate-300 py-2.5 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                                        placeholder="Full address"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Section 3: Billing & Contract */}
                    <div>
                        <h2 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-2 mb-4">Billing & Contract Metadata</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Agency Commission <span className="text-red-500">*</span></label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Percent size={16} className="text-slate-400" />
                                    </div>
                                    <input
                                        type="number"
                                        name="commission"
                                        required
                                        min="0"
                                        max="100"
                                        step="0.01"
                                        value={formData.commission}
                                        onChange={handleChange}
                                        className="pl-9 w-full rounded-lg border border-slate-300 py-2.5 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                                        placeholder="e.g., 12.5"
                                    />
                                </div>
                                <p className="text-xs text-slate-500">Percentage charged to company upon billing.</p>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Contract Start Date</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Calendar size={16} className="text-slate-400" />
                                    </div>
                                    <input
                                        type="date"
                                        name="contractStartDate"
                                        value={formData.contractStartDate}
                                        onChange={handleChange}
                                        className="pl-9 w-full rounded-lg border border-slate-300 py-2.5 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-slate-700"
                                    />
                                </div>
                            </div>

                            <div className="md:col-span-2 space-y-2">
                                <label className="text-sm font-medium text-slate-700">Additional Notes</label>
                                <div className="relative">
                                    <div className="absolute top-3 left-3 pointer-events-none">
                                        <FileText size={16} className="text-slate-400" />
                                    </div>
                                    <textarea
                                        name="notes"
                                        rows={3}
                                        value={formData.notes}
                                        onChange={handleChange}
                                        className="pl-9 w-full rounded-lg border border-slate-300 py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all resize-none"
                                        placeholder="Any special contract terms, rules, or requirements..."
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Section 4: Salary & Compliance Rules */}
                    <div>
                        <div className="flex items-center gap-2 border-b border-slate-100 pb-2 mb-6">
                            <ShieldCheck className="text-blue-600" size={20} />
                            <h2 className="text-lg font-bold text-slate-800">Salary Configuration & Compliance</h2>
                        </div>

                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 md:p-6 space-y-6">
                            <p className="text-sm text-slate-500 mb-2">Enable specific compliance deductions and earning rules for employees deployed to this company.</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
                                {/* Rule: PF */}
                                <label className="flex items-start gap-4 cursor-pointer group">
                                    <div className="relative flex items-center justify-center pt-1">
                                        <input
                                            type="checkbox"
                                            name="rule_hasPF"
                                            checked={formData.salaryRules.hasPF}
                                            onChange={handleChange}
                                            className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500/50 transition-all cursor-pointer"
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">Provident Fund (PF) Deduction</p>
                                        <p className="text-xs text-slate-500 mt-0.5">Automatically deduct 12% PF from basic salary for deployed employees.</p>
                                    </div>
                                </label>

                                {/* Rule: ESI */}
                                <label className="flex items-start gap-4 cursor-pointer group">
                                    <div className="relative flex items-center justify-center pt-1">
                                        <input
                                            type="checkbox"
                                            name="rule_hasESI"
                                            checked={formData.salaryRules.hasESI}
                                            onChange={handleChange}
                                            className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500/50 transition-all cursor-pointer"
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">Employee State Insurance (ESI)</p>
                                        <p className="text-xs text-slate-500 mt-0.5">Deduct 0.75% ESI for eligible employees under this deployment.</p>
                                    </div>
                                </label>

                                {/* Rule: Overtime */}
                                <div className="md:col-span-2 pt-4 border-t border-slate-200">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                        <label className="flex items-start gap-4 cursor-pointer group">
                                            <div className="relative flex items-center justify-center pt-1">
                                                <input
                                                    type="checkbox"
                                                    name="rule_hasOvertime"
                                                    checked={formData.salaryRules.hasOvertime}
                                                    onChange={handleChange}
                                                    className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500/50 transition-all cursor-pointer"
                                                />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2">
                                                    <Clock size={16} className={formData.salaryRules.hasOvertime ? "text-blue-600" : "text-slate-400"} />
                                                    <p className="text-sm font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">Overtime (OT) Pay Eligible</p>
                                                </div>
                                                <p className="text-xs text-slate-500 mt-0.5">Enable extra pay generation for beyond standard hours.</p>
                                            </div>
                                        </label>

                                        {formData.salaryRules.hasOvertime && (
                                            <div className="flex items-center gap-3 bg-white p-2.5 rounded-lg border border-slate-200 shadow-sm sm:w-64 animate-in fade-in slide-in-from-top-1">
                                                <label className="text-xs font-semibold text-slate-600 whitespace-nowrap pl-1">OT Multiplier:</label>
                                                <div className="relative flex-1">
                                                    <input
                                                        type="number"
                                                        name="overtimeRate"
                                                        min="1"
                                                        max="3"
                                                        step="0.1"
                                                        value={formData.salaryRules.overtimeRate}
                                                        onChange={handleChange}
                                                        className="w-full text-sm font-medium pl-3 pr-8 py-1.5 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none"
                                                    />
                                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400 font-medium">x</span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Form Footer Actions */}
                <div className="bg-slate-50 border-t border-slate-200 px-6 py-4 flex items-center justify-end gap-3">
                    <button
                        type="button"
                        onClick={() => navigate('/companies')}
                        className="px-5 py-2.5 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-white transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm shadow-blue-600/20 disabled:opacity-70"
                    >
                        {isSubmitting ? (
                            <>
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                Saving...
                            </>
                        ) : (
                            <>
                                <Save size={18} />
                                Save Company
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}
