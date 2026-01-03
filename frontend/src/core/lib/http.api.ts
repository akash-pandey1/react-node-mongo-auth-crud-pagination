import api from "./axios";

export const httpCrudService = <T>(endpoint: string) => ({
  getAll: async (): Promise<T[]> => {
    const res = await api.get<T[]>(endpoint);
    return res.data;
  },

  getById: async (id: string): Promise<T> => {
    const res = await api.get<T>(`${endpoint}/${id}`);
    return res.data;
  },

  create: async (data: Partial<T>): Promise<T> => {
    const res = await api.post<T>(endpoint, data);
    return res.data;
  },

  update: async (id: string, data: Partial<T>): Promise<T> => {
    const res = await api.put<T>(`${endpoint}/${id}`, data);
    return res.data;
  },

  remove: async (id: string): Promise<void> => {
    await api.delete(`${endpoint}/${id}`);
  },
});