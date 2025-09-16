import { useState } from "react";
import ShortenUrl from "./components/ShortenUrl";
import Stats from "./components/Stats";
import Redirect from "./components/Redirect";

export default function App() {
  const [result, setResult] = useState<{ shortId: string; originalUrl: string } | null>(null);

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        background: "linear-gradient(135deg, #e0e7ff 0%, #f8fafc 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          padding: "2rem",
          fontFamily: "sans-serif",
          maxWidth: "500px",
          width: "100%",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          background: "#fff",
          borderRadius: "16px",
          boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
        }}
      >
        <h1>🔗 URL Shortener</h1>
        <ShortenUrl onShortened={setResult} />
        {result && (
          <div style={{ marginTop: "20px", wordBreak: "break-all", background: "#f8f9fa", padding: "12px", borderRadius: "4px" }}>
            <p>
              <b>Original:</b> {result.originalUrl}
            </p>
            <p style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <b>Short URL:</b>{" "}
              <a
                href={`${import.meta.env.VITE_API_URL?.replace('/api', '')}/${result.shortId}`}
                target="_blank"
                rel="noreferrer"
                style={{ wordBreak: "break-all" }}
              >
                {`${import.meta.env.VITE_API_URL?.replace('/api', '')}/${result.shortId}`}
              </a>
              <button
                style={{
                  padding: "4px 8px",
                  borderRadius: "4px",
                  border: "none",
                  background: "#ffc107",
                  color: "#333",
                  cursor: "pointer",
                  fontSize: "0.9rem"
                }}
                onClick={() => {
                  navigator.clipboard.writeText(`${import.meta.env.VITE_API_URL?.replace('/api', '')}/${result.shortId}`);
                }}
              >
                Copy
              </button>
            </p>
          </div>
        )}
        <Stats />
        <Redirect />
      </div>
    </div>
  );
}
