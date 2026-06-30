import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layout/MainLayout";
import AuthLayout from "./layout/AuthLayout";
import DashboardLayout from "./layout/DashboardLayout";
import ProtectedRoute from "./routes/ProtectedRoute";

import Beranda from "./pages/Beranda";
import Katalog from "./pages/Katalog";
import LoginForm from "./pages/LoginForm";
import RegisterForm from "./pages/RegisterForm";

import KonsultasiKulit from "./pages/konsultasi/KonsultasiKulit";
import KonsultasiBudget from "./pages/konsultasi/KonsultasiBudget";
import KonsultasiBobot from "./pages/konsultasi/KonsultasiBobot";
import HasilRekomendasi from "./pages/konsultasi/HasilRekomendasi";

import DashboardIndex from "./pages/dashboard/DashboardIndex";
import ProdukIndex from "./pages/dashboard/produk/ProdukIndex";
import ProdukCreate from "./pages/dashboard/produk/ProdukCreate";
import ProdukEdit from "./pages/dashboard/produk/ProdukEdit";
import KriteriaIndex from "./pages/dashboard/kriteria/KriteriaIndex";
import RiwayatIndex from "./pages/dashboard/riwayat/RiwayatIndex";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* customer-facing */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Beranda />} />
          <Route path="/katalog" element={<Katalog />} />
          <Route path="/konsultasi" element={<KonsultasiKulit />} />
          <Route path="/konsultasi/budget" element={<KonsultasiBudget />} />
          <Route path="/konsultasi/bobot" element={<KonsultasiBobot />} />
          <Route path="/konsultasi/hasil" element={<HasilRekomendasi />} />
        </Route>

        {/* auth */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />
        </Route>

        {/* tenant admin dashboard */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardIndex />} />
            <Route path="produk" element={<ProdukIndex />} />
            <Route path="produk/create" element={<ProdukCreate />} />
            <Route path="produk/edit/:id" element={<ProdukEdit />} />
            <Route path="kriteria" element={<KriteriaIndex />} />
            <Route path="riwayat" element={<RiwayatIndex />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
