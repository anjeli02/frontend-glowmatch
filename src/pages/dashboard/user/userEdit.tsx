import { useForm } from "react-hook-form";
import InputText from "../../../component/ui/InputText";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Button from "../../../component/ui/Button";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom"; 

// 1. Tipe data form disesuaikan dengan inputan edit user (password boleh string kosong jika tidak ingin diubah)
type FormData = {
    nama: string;
    email: string;
    password?: string;
};

// 2. Skema validasi Zod: nama & email wajib, password opsional (jika diisi, minimal 6 karakter)
const schema = z.object({
    nama: z.string().min(1, "Nama wajib diisi"),
    email: z.string().min(1, "Email wajib diisi").email("Format email tidak valid"),
    password: z.string().optional().refine((val) => !val || val.length >= 6, {
        message: "Password minimal berisi 6 karakter jika ingin diubah",
    }),
});

export default function UserEdit() {
    const navigate = useNavigate(); 
    const { id } = useParams<{ id: string }>(); 
    const [loading, setLoading] = useState(false);
    
    const [success, setSuccess] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const { 
        register, 
        handleSubmit, 
        setValue, // Digunakan untuk autofill data lama user dari database ke dalam form
        formState: { errors } 
    } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    // 3. Ambil data detail user yang lama berdasarkan ID saat halaman dimuat
    useEffect(() => {
        const getDetailUser = async () => {
            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL}/users/${id}`);
                if (!response.ok) throw new Error("Gagal mengambil data user");
                
                const result = await response.json();
                const userData = result.data || result; 
                
                if (userData) {
                    setValue("nama", userData.name || "");
                    setValue("email", userData.email || "");
                    setValue("password", ""); 
                }
            } catch (err: any) {
                console.warn("Log Detail User Gagal:", err);
                setError("Gagal memuat data user dari server.");
            }
        };

        if (id) getDetailUser();
    }, [id, setValue]);

    // 4. Fungsi PUT untuk mengirim data perubahan baru ke Backend
    const handleUpdateUser = async (data: FormData) => {
        setLoading(true);
        setError(null); 

        try {
            const payload: any = {
                name: data.nama,
                email: data.email,
            };
            if (data.password && data.password.trim() !== "") {
                payload.password = data.password;
            }

            const response = await fetch(`${import.meta.env.VITE_API_URL}/users/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload), 
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Gagal memperbarui data user.");
            }

            setSuccess("Data user berhasil diperbarui!");
            
            setTimeout(() => {
                setSuccess(null);
                navigate("/dashboard/user");
            }, 2000);

        } catch (err: any) {
            console.warn("Log Update User Gagal:", err);
            setError(err.message || "Terjadi kesalahan pada server saat memperbarui data.");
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
                Edit User
            </h1>

            <form onSubmit={handleSubmit(handleUpdateUser)} className="space-y-4">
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
                
                <div>
                    <InputText 
                        label="Password Baru"
                        nama="password"
                        register={register}
                        error={errors.password?.message}
                    />
                    <p className="text-xs text-gray-500 mt-1 italic">
                        *Kosongkan jika tidak ingin mengubah password user.
                    </p>
                </div>

                <div className="flex gap-2 pt-2">
                    <Button 
                        tittle={loading ? "Memperbarui..." : "Simpan Perubahan"}
                        variant="primary"
                        type="submit"
                    />
                    <button
                        type="button"
                        onClick={() => navigate("/dashboard/user")}
                        className="px-4 py-2 border border-gray-300 text-gray-700 rounded text-sm font-medium hover:bg-gray-50 transition"
                    >
                        Batal
                    </button>
                </div>
            </form>
        </div>
    );
}