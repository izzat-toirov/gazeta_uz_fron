"use client";

import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { Role } from "../../types";

interface User {
    id: number;
    email: string;
    name: string;
    role: Role;
    createdAt: string;
}

export default function AdminUsers() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem("token");
            if (token) {
                const data = await api.users.list(token);
                setUsers(data);
            }
        } catch (error) {
            console.error("Failed to fetch users:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleRoleChange = async (id: number, newRole: Role) => {
        try {
            const token = localStorage.getItem("token");
            if (token) {
                await api.users.update(id, { role: newRole }, token);
                setUsers(users.map(u => u.id === id ? { ...u, role: newRole } : u));
            }
        } catch (error) {
            alert("Rolni o'zgartirishda xatolik yuz berdi");
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Haqiqatdan ham ushbu foydalanuvchini o'chirmoqchimisiz?")) return;

        try {
            const token = localStorage.getItem("token");
            if (token) {
                await api.users.delete(id, token);
                setUsers(users.filter(u => u.id !== id));
            }
        } catch (error) {
            alert("Foydalanuvchini o'chirishda xatolik yuz berdi. (Super Adminni o'chirib bo'lmasligi mumkin)");
        }
    };

    if (loading) return <div className="animate-pulse p-12">Yuklanmoqda...</div>;

    const roles: Role[] = ["SUPER_ADMIN", "ADMIN", "EDITOR", "AUTHOR", "READER"];

    return (
        <div className="space-y-12">
            <header>
                <h1 className="text-4xl font-bold tracking-tighter uppercase">Foydalanuvchilar</h1>
                <p className="text-foreground/40 mt-2 font-medium">Barcha ro&apos;yxatdan o&apos;tgan foydalanuvchilar va ularning huquqlari</p>
            </header>

            <div className="glass overflow-hidden rounded-3xl shadow-xl">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-foreground/[0.03] border-b border-border">
                            <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-foreground/40">Foydalanuvchi</th>
                            <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-foreground/40">Rol</th>
                            <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-foreground/40">Sana</th>
                            <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-foreground/40 text-right">Amallar</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                        {users.map((user) => (
                            <tr key={user.id} className="hover:bg-foreground/[0.01] transition-colors">
                                <td className="px-8 py-6">
                                    <div className="font-bold">{user.name}</div>
                                    <div className="text-xs text-foreground/40">{user.email}</div>
                                </td>
                                <td className="px-8 py-6">
                                    <select
                                        value={user.role}
                                        onChange={(e) => handleRoleChange(user.id, e.target.value as Role)}
                                        className="bg-accent/5 text-accent text-[10px] font-bold rounded-full border-none focus:ring-2 focus:ring-accent py-1 px-3 uppercase tracking-tighter cursor-pointer"
                                    >
                                        {roles.map(role => (
                                            <option key={role} value={role} className="bg-background text-foreground">
                                                {role}
                                            </option>
                                        ))}
                                    </select>
                                </td>
                                <td className="px-8 py-6 text-xs text-foreground/40 font-mono">
                                    {new Date(user.createdAt).toLocaleDateString()}
                                </td>
                                <td className="px-8 py-6 text-right">
                                    <button
                                        onClick={() => handleDelete(user.id)}
                                        className="p-3 bg-red-500/5 text-red-500 rounded-xl hover:bg-red-500/10 transition-colors text-xs font-bold"
                                        disabled={user.role === "SUPER_ADMIN"}
                                    >
                                        O&apos;CHIRISH
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
