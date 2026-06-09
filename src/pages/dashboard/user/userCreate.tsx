import { useForm } from "react-hook-form";
import InputText from "../../../component/ui/InputText";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Button from "../../../component/ui/Button";
import { useState } from "react";
import { useNavigate } from "react-router-dom"; 

// 1. Tipe data form disesuaikan dengan inputan untuk membuat user baru
type FormData = {
    nama: string;
    email: string;
    password: string;
};

// 2. Skema validasi Zod disesuaikan dengan aturan registrasi user baru
const schema = z.object({
    nama: z.string().min(1, "Nama wajib diisi"),
    email: z.string().min(1, "Email wajib diisi").email("Format email tidak valid"),
    password: z.string().min(6, "Password minimal berisi 6 karakter"),
});

export default function UserCreate() {
    const navigate = useNavigate(); 
    const [loading, setLoading] = useState(false);

    const [success, setSuccess] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const { 
        register, 
        handleSubmit, 
        formState: { errors } 
    } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    // 3. Fungsi POST untuk mendaftarkan user baru ke backend
    const handleCreateUser = async (data: FormData) => {
        setLoading(true);
        setError(null); 

        try {
            // URL diarahkan ke endpoint /users backend kamu
            const response = await fetch(`${import.meta.env.VITE_API_URL}/users`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                // Payload disesuaikan dengan nama kolom database backend (name, email, password)
                body: JSON.stringify({ 
                    name: data.nama, 
                    email: data.email,
                    password: data.password 
                }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Gagal menyimpan data user.");
            }

            setSuccess("User baru berhasil ditambahkan!");
            
            setTimeout(() => {
                setSuccess(null);
                navigate("/dashboard/user"); // Diarahkan kembali ke halaman index user
            }, 2000);

        } catch (err: any) {
            console.warn("Log Tambah User Gagal:", err);
            setError(err.message || "Terjadi kesalahan pada server.");
            
            setTimeout(() => setError(null), 3000);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-lg p-6">
            {/* Pop-up notifikasi sukses */}
            {success && (
                <div className="fixed top-5 right-5 z-50 flex items-center gap-2 p-4 bg-green-600 text-white shadow-xl rounded-lg font-medium text-sm border border-green-700">
                    <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span>{success}</span>
                </div>
            )}

            {/* Pop-up notifikasi error */}
            {error && (
                <div className="fixed top-5 right-5 z-50 flex items-center gap-2 p-4 bg-red-600 text-white shadow-xl rounded-lg font-medium text-sm border border-red-700">
                    <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                    <span>{error}</span>
                </div>
            )}

            <h1 className="text-2xl font-bold mb-4">
                Add New User
            </h1>

            {/* Form Input Data User */}
            <form onSubmit={handleSubmit(handleCreateUser)} className="space-y-4">
                <InputText 
                    label="Nama"
                    nama="nama"
                    register={register}
                    error={errors.nama?.message}
                />
                
                <InputText 
                    label="Email"
                    nama="email"
                    register={register}
                    error={errors.email?.message}
                />

                {/* Khusus password, pastikan komponen InputText kamu mendukung tipe data password agar teksnya tersamar */}
                <InputText 
                    label="Password"
                    nama="password"
                    register={register}
                    error={errors.password?.message}
                />

                <Button 
                    tittle={loading ? "Menyimpan..." : "Simpan"}
                    variant="primary"
                    type="submit"
                />
            </form>
        </div>
    );
}