import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate } from "react-router-dom";
import InputText from "../component/ui/InputText";
import InputPassword from "../component/ui/InputPasword";
import Button from "../component/ui/Button";
import { useAuthStore } from "../store/useAuthStore";

const schema = z.object({
  email: z.string().email("Email tidak valid"),
  password: z.string().min(4, "Password minimal 4 karakter"),
});

type FormValues = z.infer<typeof schema>;

export default function LoginForm() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    // Demo: belum tersambung ke backend nyata (lihat src/lib/axios.ts untuk koneksi API).
    // Login akan selalu berhasil sebagai tenant_admin untuk keperluan demo SAW.
    await new Promise((r) => setTimeout(r, 400));
    login({
      user: { id: "u1", name: "Tenant Admin", email: data.email, role: "tenant_admin" },
      token: "demo-token",
    });
    navigate("/dashboard");
  };

  return (
    <div className="max-w-md mx-auto py-10">
      <div className="text-3xl mb-3 text-center">🌸</div>
      <h1 className="font-display text-2xl font-bold text-stone-800 text-center mb-1">Tenant Admin Login</h1>
      <p className="text-sm text-stone-500 text-center mb-7">
        Kelola data produk, kriteria, dan riwayat rekomendasi.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-1">
        <InputText label="Email" nama="email" register={register} error={errors.email?.message} />
        <InputPassword label="Password" nama="password" register={register} error={errors.password?.message} />
        <Button tittle="Masuk sebagai Tenant Admin" type="submit" isLoading={isSubmitting} className="w-full mt-4" />
      </form>

      <p className="text-xs text-stone-400 text-center mt-4">Demo: isi email & password bebas, lalu masuk.</p>
      <p className="text-sm text-stone-500 text-center mt-6">
        Belum punya akun? <Link to="/register" className="text-brand-600 font-semibold">Daftar</Link>
      </p>
    </div>
  );
}
