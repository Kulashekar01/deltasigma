import axios from "axios";
import type { User } from "../types/user";

const api = axios.create({
   baseURL: import.meta.env.VITE_API_URL 
});

export const getUsers = async (): Promise<User[]> => {
    const res = await api.get<User[]>("/users");
    return res.data;
};

export const createUser = async (user: User): Promise<User> => {
    const res = await api.post<User>("/users", user);
    return res.data;
};

export const updateUser = async (id: number, user: User): Promise<User> => {
    const res = await api.put<User>(`/users/${id}`, user);
    return res.data;
};

export const deleteUser = async (id: number): Promise<void> => {
    await api.delete(`/users/${id}`);
};