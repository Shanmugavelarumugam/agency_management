import api from "./api.ts";
import type { Company } from "../types/company.ts";

export const getCompanies = async () => {
    const response = await api.get("/companies");
    return response.data;
};

export const getCompanyById = async (id: string) => {
    const response = await api.get(`/companies/${id}`);
    return response.data;
};

export const createCompany = async (data: Partial<Company>) => {
    const response = await api.post("/companies", data);
    return response.data;
};

export const updateCompany = async (id: string, data: Partial<Company>) => {
    const response = await api.put(`/companies/${id}`, data);
    return response.data;
};

export const deleteCompany = async (id: string) => {
    const response = await api.delete(`/companies/${id}`);
    return response.data;
};
