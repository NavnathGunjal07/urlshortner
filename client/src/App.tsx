import { useState } from "react";
import api from "./api";
import type { AxiosError } from "axios";

function App() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState<{ shortId: string; originalUrl: string } | null>(null);
  const [error, setError] = useState("");
  const [shortId, setShortId] = useState("");
  const [stats, setStats] = useState<{ originalUrl: string; clicks: number; createdAt: string } | null>(null);
  const [statsError, setStatsError] = useState("");

  const shortenUrl = async () => {
    try {
      setError("");
      const res = await api.post("/shorten", { originalUrl: url });
      setResult(res.data);
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      if (error.response && error.response.data && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        setError("Network error");
      }
    }
  };

  const getStats = async () => {
    try {
      setStatsError("");
      setStats(null);
      const res = await api.get(`/stats/${shortId}`);
      setStats(res.data);
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      if (error.response && error.response.data && error.response.data.message) {
        setStatsError(error.response.data.message);
      } else {
        setStatsError("Network error");
      }
    }
  };

  const handleRedirect = () => {
    if (!shortId) return;
    window.open(`${import.meta.env.VITE_API_URL?.replace('/api', '')}/${shortId}`, "_blank");
  };

  return (
    <div
      style={{
        padding: "2rem",
        fontFamily: "sans-serif",
        maxWidth: "500px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <h1>🔗 URL Shortener</h1>

      {/* Shorten URL Section */}
      <input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Enter your URL (https://example.com)"
        style={{
          width: "100%",
          maxWidth: "400px",
          padding: "8px",
          marginBottom: "12px",
          borderRadius: "4px",
          border: "1px solid #ccc",
        }}
      />
      <button
        onClick={shortenUrl}
        style={{
          padding: "8px 16px",
          borderRadius: "4px",
          border: "none",
          background: "#007bff",
          color: "#fff",
          cursor: "pointer",
          width: "100%",
          maxWidth: "400px",
        }}
      >
        Shorten
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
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

      {/* Stats & Redirect Section */}
      <div style={{ marginTop: "32px", width: "100%", maxWidth: "400px" }}>
        <h2 style={{ fontSize: "1.2rem", marginBottom: "8px" }}>🔍 Stats & Redirect</h2>
        <input
          value={shortId}
          onChange={(e) => setShortId(e.target.value)}
          placeholder="Enter short ID (e.g. abc123)"
          style={{
            width: "100%",
            padding: "8px",
            marginBottom: "8px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
        <div style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
          <button
            onClick={getStats}
            style={{
              padding: "8px 16px",
              borderRadius: "4px",
              border: "none",
              background: "#28a745",
              color: "#fff",
              cursor: "pointer",
              flex: 1,
            }}
          >
            Get Stats
          </button>
          <button
            onClick={handleRedirect}
            style={{
              padding: "8px 16px",
              borderRadius: "4px",
              border: "none",
              background: "#17a2b8",
              color: "#fff",
              cursor: "pointer",
              flex: 1,
            }}
          >
            Redirect
          </button>
        </div>
        {statsError && <p style={{ color: "red" }}>{statsError}</p>}
        {stats && (
          <div style={{ background: "#f8f9fa", padding: "12px", borderRadius: "4px", marginTop: "8px" }}>
            <p><b>Original URL:</b> {stats.originalUrl}</p>
            <p><b>Clicks:</b> {stats.clicks}</p>
            <p><b>Created At:</b> {new Date(stats.createdAt).toLocaleString()}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
