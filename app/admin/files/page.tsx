"use client";

import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { FileAsset } from "../../types";

export default function AdminFiles() {
    const [files, setFiles] = useState<FileAsset[]>([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);

    const fetchFiles = async () => {
        try {
            const token = localStorage.getItem("token");
            if (token) {
                const data = await api.files.list(token);
                setFiles(data);
            }
        } catch (error) {
            console.error("Failed to fetch files:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFiles();
    }, []);

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        try {
            const token = localStorage.getItem("token");
            if (token) {
                const formData = new FormData();
                formData.append("file", file);
                await api.files.upload(formData, token);
                fetchFiles();
            }
        } catch (error) {
            alert("Fayl yuklashda xatolik yuz berdi");
        } finally {
            setUploading(false);
            e.target.value = ""; // Clear input
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Haqiqatdan ham ushbu faylni o'chirmoqchimisiz?")) return;

        try {
            const token = localStorage.getItem("token");
            if (token) {
                await api.files.delete(id, token);
                setFiles(files.filter(f => f.id !== id));
            }
        } catch (error) {
            alert("O'chirishda xatolik yuz berdi");
        }
    };

    if (loading) return <div className="animate-pulse p-12">Yuklanmoqda...</div>;

    return (
        <div className="space-y-12">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-bold tracking-tighter uppercase">Fayllar</h1>
                    <p className="text-foreground/40 mt-2 font-medium">Media fayllarni boshqarish va yuklash</p>
                </div>
                <label className={`px-8 py-4 bg-primary text-primary-foreground font-bold rounded-2xl hover-lift cursor-pointer shadow-lg shadow-primary/20 ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                    {uploading ? "YUKLANMOQDA..." : "+ FAYL YUKLASH"}
                    <input type="file" className="hidden" onChange={handleUpload} disabled={uploading} />
                </label>
            </header>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
                {files.map((file) => (
                    <div key={file.id} className="glass group relative aspect-square rounded-2xl overflow-hidden shadow-lg border border-border/50 hover:border-primary/30 transition-all duration-500">
                        {file.mimetype.startsWith("image/") ? (
                            <img src={file.url} alt={file.originalName} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-3xl opacity-20">📄</div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                            <p className="text-[10px] font-bold text-white uppercase tracking-tight line-clamp-1 mb-2 italic">{file.originalName}</p>
                            <button
                                onClick={() => handleDelete(file.id)}
                                className="w-full py-2 bg-red-500 text-white text-[10px] font-bold rounded-xl hover:bg-red-600 transition-colors uppercase tracking-widest shadow-xl"
                            >
                                O&apos;chirish
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
