"use client";

import { useEffect } from "react";

/**
 * Route-level error boundary (App Router).
 * Menangani error runtime di dalam tree, termasuk `ChunkLoadError` saat
 * Webpack chunk gagal dimuat (stale chunk / timeout jaringan / dev desync).
 *
 * Tombol recovery sengaja memakai `window.location.reload()` (hard reload)
 * — bukan hanya `reset()` — agar browser membuang referensi chunk lama dan
 * mengambil bundle terbaru dari server.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log untuk diagnosa; ChunkLoadError biasanya transient.
    console.error("[app/error] runtime error:", error);
  }, [error]);

  const isChunkError =
    error?.name === "ChunkLoadError" ||
    /Loading chunk .* failed/i.test(error?.message ?? "");

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md rounded-2xl border bg-card p-8 text-center shadow-lg">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-destructive/10">
          <svg
            className="h-7 w-7 text-destructive"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        </div>

        <h1 className="mb-2 text-xl font-bold tracking-tight">
          {isChunkError ? "Pembaruan sistem terdeteksi" : "Terjadi gangguan"}
        </h1>
        <p className="mb-6 text-sm text-muted-foreground">
          {isChunkError
            ? "Terjadi gangguan koneksi atau pembaruan sistem. Muat ulang halaman untuk mengambil versi terbaru."
            : "Terjadi gangguan koneksi atau pembaruan sistem. Silakan muat ulang halaman."}
        </p>

        <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
          <button
            onClick={() => window.location.reload()}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
          >
            Muat Ulang Halaman
          </button>
          <button
            onClick={() => reset()}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-input bg-background px-4 py-2.5 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            Coba Lagi
          </button>
        </div>

        {error?.digest && (
          <p className="mt-5 text-[11px] text-muted-foreground/70">
            Kode referensi: {error.digest}
          </p>
        )}

        {process.env.NODE_ENV === "development" && (
          <pre className="mt-5 max-h-48 overflow-auto rounded-lg bg-destructive/5 p-3 text-left text-[11px] leading-relaxed text-destructive whitespace-pre-wrap break-words">
            {error?.name}: {error?.message}
            {"\n\n"}
            {error?.stack}
          </pre>
        )}
      </div>
    </div>
  );
}
