import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "../components/layout/Layout/Layout.tsx";

// Pages
import DashboardPage from "../pages/dashboard/DashboardPage.tsx";
import CompaniesPage from "../pages/companies/CompaniesPage.tsx";
import AddCompanyPage from "../pages/companies/AddCompanyPage.tsx";
import EmployeesPage from "../pages/employees/EmployeesPage.tsx";
import AddEmployeePage from "../pages/employees/AddEmployeePage.tsx";
import DeploymentsPage from "../pages/deployments/DeploymentsPage.tsx";
import AttendancePage from "../pages/attendance/AttendancePage.tsx";
import SalaryPage from "../pages/salary/SalaryPage.tsx";
import CommissionPage from "../pages/commission/CommissionPage.tsx";
import PaymentsPage from "../pages/payments/PaymentsPage.tsx";
import ReportsPage from "../pages/reports/ReportsPage.tsx";

const PlaceholderPage = ({ title }: { title: string }) => (
    <div className="flex items-center justify-center h-full min-h-[400px]">
        <div className="text-center space-y-4">
            <h2 className="text-2xl font-bold text-slate-700">{title}</h2>
            <p className="text-slate-500">This module is under construction.</p>
        </div>
    </div>
);

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    {/* Main Dashboard */}
                    <Route index element={<DashboardPage />} />

                    {/* Companies Routes */}
                    <Route path="companies">
                        <Route index element={<CompaniesPage />} />
                        <Route path="add" element={<AddCompanyPage />} />
                        <Route path="salary-rules" element={<PlaceholderPage title="Company Salary Rules" />} />
                    </Route>

                    {/* Employees Routes */}
                    <Route path="employees">
                        <Route index element={<EmployeesPage />} />
                        <Route path="add" element={<AddEmployeePage />} />
                        <Route path="documents" element={<PlaceholderPage title="Employee Documents" />} />
                    </Route>

                    {/* Deployments Routes */}
                    <Route path="deployments">
                        <Route index element={<DeploymentsPage />} />
                        <Route path="history" element={<PlaceholderPage title="Deployment History" />} />
                        <Route path="assign" element={<PlaceholderPage title="Assign Employee" />} />
                    </Route>

                    {/* Attendance Routes */}
                    <Route path="attendance">
                        <Route index element={<AttendancePage />} />
                        <Route path="daily" element={<PlaceholderPage title="Daily Attendance" />} />
                        <Route path="monthly" element={<PlaceholderPage title="Monthly Attendance" />} />
                        <Route path="overtime" element={<PlaceholderPage title="Overtime Records" />} />
                    </Route>

                    {/* Salary Routes */}
                    <Route path="salary">
                        <Route index element={<SalaryPage />} />
                        <Route path="processing" element={<PlaceholderPage title="Salary Processing" />} />
                        <Route path="components" element={<PlaceholderPage title="Salary Components" />} />
                    </Route>

                    {/* Commission Routes */}
                    <Route path="commission">
                        <Route index element={<CommissionPage />} />
                        <Route path="history" element={<PlaceholderPage title="Commission History" />} />
                    </Route>

                    {/* Payments Routes */}
                    <Route path="payments">
                        <Route index element={<PaymentsPage />} />
                        <Route path="company" element={<PlaceholderPage title="Company Payments" />} />
                        <Route path="salary" element={<PlaceholderPage title="Salary Payments" />} />
                        <Route path="history" element={<PlaceholderPage title="Payment History" />} />
                    </Route>

                    {/* Reports Routes */}
                    <Route path="reports">
                        <Route index element={<ReportsPage />} />
                        <Route path="salary" element={<PlaceholderPage title="Salary Report" />} />
                        <Route path="company" element={<PlaceholderPage title="Company Payments Report" />} />
                        <Route path="commission" element={<PlaceholderPage title="Commission Report" />} />
                        <Route path="deployment" element={<PlaceholderPage title="Employee Deployment Report" />} />
                    </Route>

                    {/* Misc Routes */}
                    <Route path="documents" element={<PlaceholderPage title="Documents Center" />} />
                    <Route path="notifications" element={<PlaceholderPage title="Notifications" />} />

                    {/* Settings Routes */}
                    <Route path="settings">
                        <Route index element={<PlaceholderPage title="General Settings" />} />
                        <Route path="agency" element={<PlaceholderPage title="Agency Settings" />} />
                        <Route path="users" element={<PlaceholderPage title="Users & Roles" />} />
                        <Route path="templates" element={<PlaceholderPage title="Salary Rules Templates" />} />
                        <Route path="system" element={<PlaceholderPage title="System Settings" />} />
                    </Route>

                </Route>
            </Routes>
        </BrowserRouter>
    );
}
