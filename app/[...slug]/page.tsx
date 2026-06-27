"use client";

import dynamic from "next/dynamic";

// Seluruh sistem lama (react-router) hanya dijalankan di client.
const LegacyApp = dynamic(() => import("@/LegacyApp"), {
  ssr: false,
  loading: () => (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-muted-foreground">Memuat...</div>
    </div>
  ),
});

export default function CatchAllPage() {
  return <LegacyApp />;
}
