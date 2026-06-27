"use client";

/**
 * Sistem lama (dashboard/role/approval) dibungkus utuh di sini.
 * Routing internal tetap pakai react-router seperti sebelumnya — TIDAK diubah,
 * supaya logika role/guard production tidak berisiko rusak.
 *
 * Provider (QueryClient, Tooltip, Toaster) sekarang disediakan oleh app/layout.tsx,
 * jadi di sini cukup BrowserRouter + Routes.
 *
 * Route "/" (landing) sekarang ditangani Next App Router (app/page.tsx),
 * jadi sengaja TIDAK didaftarkan di sini.
 */

import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Index from "./screens/Index";
import Login from "./screens/Login";
import Register from "./screens/Register";
import NotFound from "./screens/NotFound";
import ManagementDashboard from "./screens/ManagementDashboard";
import KaryawanDashboard from "./screens/KaryawanDashboard";
import PendingApproval from "./screens/PendingApproval";
import { useAuth } from "./hooks/useAuth";
import { useRole } from "./hooks/useRole";

function RoleGuard({
  children,
  allowed,
}: {
  children: React.ReactNode;
  allowed: Array<"owner" | "admin" | "karyawan">;
}) {
  const { user, loading: authLoading } = useAuth();
  const { role, isApproved, loading: roleLoading } = useRole();

  if (authLoading || roleLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-muted-foreground">Memuat...</div>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;
  if (isApproved === false) return <PendingApproval />;
  if (!role || !allowed.includes(role)) return <Navigate to="/dashboard" replace />;

  return <>{children}</>;
}

export default function LegacyApp() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Index />} />
        <Route path="/owner" element={<RoleGuard allowed={["owner"]}><ManagementDashboard /></RoleGuard>} />
        <Route path="/admin" element={<RoleGuard allowed={["admin"]}><ManagementDashboard /></RoleGuard>} />
        <Route path="/karyawan" element={<RoleGuard allowed={["karyawan"]}><KaryawanDashboard /></RoleGuard>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
