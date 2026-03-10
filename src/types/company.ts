export interface Company {
    id: string;
    name: string;
    industry: string;
    employeesCount: number;
    status: 'Active' | 'Inactive';
    contactPerson?: string;
    phone?: string;
    email?: string;
    address?: string;
    commission?: number;
    contractStartDate?: string;
    notes?: string;
    salaryRules?: {
        hasPF: boolean;
        hasESI: boolean;
        hasOvertime: boolean;
        overtimeRate?: number;
    };
    createdAt?: string;
    updatedAt?: string;
}
