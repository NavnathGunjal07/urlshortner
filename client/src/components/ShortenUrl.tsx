import React, { useState } from "react";
import api from "../api";
import type { AxiosError } from "axios";

const ShortenUrl: React.FC<{ onShortened: (result: { shortId: string; originalUrl: string }) => void }>
  = ({ onShortened }) => {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const shortenUrl = async () => {
    try {
      setError("");
      const res = await api.post("/shorten", { originalUrl: url });
      onShortened(res.data);
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      if (error.response && error.response.data && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        setError("Network error");
      }
    }
  };

  return (
  <div style={{ width: "100%", maxWidth: "400px", margin: "0 auto" }}>
      <input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Enter your URL (https://example.com)"
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "14px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          fontSize: "1rem",
          boxSizing: "border-box",
        }}
      />
      <button
        onClick={shortenUrl}
        style={{
          padding: "10px 18px",
          borderRadius: "6px",
          border: "none",
          background: "#007bff",
          color: "#fff",
          cursor: "pointer",
          width: "100%",
          fontSize: "1rem",
          fontWeight: "500",
          transition: "background 0.2s",
        }}
      >
        Shorten
      </button>
  {error && <p style={{ color: "red", marginTop: "8px", fontSize: "0.95rem" }}>{error}</p>}
    </div>
  );
};

export default ShortenUrl;
