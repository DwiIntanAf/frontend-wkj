
import axios, { AxiosError, AxiosInstance } from 'axios';
export interface FooterContent1 {
    id: number;
    title: string;
    description: string;
    image?: File | null;
    created_at: string;
    updated_at: string;
}

export interface CreateFooterContent1Data {
    title: string;
    description: string;
    image?: File | null;
}

export interface UpdateFooterContent1Data {
    id: number;
    title?: string;
    description?: string;
    image?: File | null;
}

class FooterContent1Service {
    private axiosInstance: AxiosInstance;

    constructor() {
        const storageType = localStorage.getItem('storageType');
        const storage = storageType === 'local' ? localStorage : sessionStorage;
        const token = storage.getItem('token');
        
        this.axiosInstance = axios.create({
            baseURL: process.env.REACT_APP_API_URL,
            timeout: 10000,
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
    }

    async createFooterContent1(data: CreateFooterContent1Data): Promise<FooterContent1 | undefined> {
        try {
            const response = await this.axiosInstance.post<{
                message: string;
                data: FooterContent1;
            }>('/admin/footer/content-1/', data);
            return response.data.data;
        } catch (error) {
            this.handleError(error, 'Failed to create footer content 1');
            return undefined;
        }
    }

    async getFooterContent1(): Promise<FooterContent1[]> {
        try {
            const response = await this.axiosInstance.get<{
                data: FooterContent1[];
            }>('/footer/content-1');
            return response.data.data;
        } catch (error) {
            this.handleError(error, 'Failed to retrieve footer content 1');
            return [];
        }
    }

    async updateFooterContent1(data: UpdateFooterContent1Data): Promise<FooterContent1 | undefined> {
        try {
            const response = await this.axiosInstance.put<{
                message: string;
                FooterContent1: FooterContent1;
            }>(`/admin/footer/content-1/${data.id}`, data);
            
            return response.data.FooterContent1;
        } catch (error) {
            if (error instanceof AxiosError) {
                if (error.response?.status === 409) {
                    throw new Error("Conflict: A footer content 1 with this data already exists.");
                }
            }
            this.handleError(error, 'Failed to update footer content 1');
            return undefined;
        }
    }

    async deleteFooterContent1(id: number): Promise<void> {
        try {
            await this.axiosInstance.delete(`/admin/footer/content-1/${id}`);
        } catch (error) {
            this.handleError(error, 'Failed to delete footer content 1');
        }
    }

    private handleError(error: unknown, message: string) {
        if (error instanceof AxiosError) {
            console.error(`${message}:`, error.response?.data);
            throw error.response?.data || { error: message };
        }
        console.error(message, error);
        throw { error: message };
    }
}

export const footerContent1Service = new FooterContent1Service();