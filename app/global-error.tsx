"use client";

import { useEffect } from "react";

/**
 * Global error boundary — menggantikan root layout saat error terjadi DI
 * `app/layout.tsx` itu sendiri (mis. `ChunkLoadError: Loading chunk app/layout
 * failed`). Karena layout root tergantikan, komponen ini WAJIB merender
 * `<html>` dan `<body>` sendiri, dan tidak bisa mengandalkan globals.css /
 * Tailwind — jadi memakai inline style.
 *
 * Tombol recovery memakai hard reload `window.location.reload()` agar browser
 * membuang chunk lama dan mengambil bundle terbaru.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[app/global-error] fatal error:", error);
  }, [error]);

  return (
    <html lang="id">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0a",
          color: "#fafafa",
          fontFamily:
            "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
          padding: "1rem",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 420,
            textAlign: "center",
            border: "1px solid #262626",
            borderRadius: 16,
            background: "#141414",
            padding: "2rem",
          }}
        >
          <div
            style={{
              margin: "0 auto 1.25rem",
              height: 56,
              width: 56,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 12,
              background: "rgba(239,68,68,0.12)",
              fontSize: 28,
            }}
          >
            ⚠️
          </div>
          <h1
            style={{
              margin: "0 0 0.5rem",
              fontSize: "1.25rem",
              fontWeight: 700,
            }}
          >
            Terjadi gangguan sistem
          </h1>
          <p
            style={{
              margin: "0 0 1.5rem",
              fontSize: "0.875rem",
              color: "#a3a3a3",
              lineHeight: 1.5,
            }}
          >
            Terjadi gangguan koneksi atau pembaruan sistem. Muat ulang halaman
            untuk mengambil versi terbaru.
          </p>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
            }}
          >
            <button
              onClick={() => window.location.reload()}
              style={{
                padding: "0.65rem 1rem",
                borderRadius: 8,
                border: "none",
                background: "#fafafa",
                color: "#0a0a0a",
                fontSize: "0.875rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Muat Ulang Halaman
            </button>
            <button
              onClick={() => reset()}
              style={{
                padding: "0.65rem 1rem",
                borderRadius: 8,
                border: "1px solid #404040",
                background: "transparent",
                color: "#fafafa",
                fontSize: "0.875rem",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              Coba Lagi
            </button>
          </div>
          {error?.digest && (
            <p
              style={{
                marginTop: "1.25rem",
                fontSize: "0.7rem",
                color: "#737373",
              }}
            >
              Kode referensi: {error.digest}
            </p>
          )}
        </div>
      </body>
    </html>
  );
}
