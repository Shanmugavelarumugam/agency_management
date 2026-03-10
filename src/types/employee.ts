// src/types/employee.ts
export interface Employee {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    role: string;
    department: string;
    companyId?: string; // Currently deployed company
    companyName?: string;
    status: 'Deployed' | 'Available' | 'On Leave' | 'Inactive';
    joinDate: string;
    salary: number;
}
