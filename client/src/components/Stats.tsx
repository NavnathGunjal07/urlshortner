import React, { useState } from "react";
import api from "../api";
import type { AxiosError } from "axios";

const Stats: React.FC = () => {
  const [shortId, setShortId] = useState("");
  const [stats, setStats] = useState<{ originalUrl: string; clicks: number; createdAt: string } | null>(null);
  const [statsError, setStatsError] = useState("");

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

  return (
  <div style={{ width: "100%", maxWidth: "400px", margin: "24px auto 0 auto" }}>
      <h2 style={{ fontSize: "1.2rem", marginBottom: "8px" }}>🔍 Stats</h2>
      <input
        value={shortId}
        onChange={(e) => setShortId(e.target.value)}
        placeholder="Enter short ID (e.g. abc123)"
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
        onClick={getStats}
        style={{
          padding: "10px 18px",
          borderRadius: "6px",
          border: "none",
          background: "#28a745",
          color: "#fff",
          cursor: "pointer",
          width: "100%",
          fontSize: "1rem",
          fontWeight: "500",
          transition: "background 0.2s",
        }}
      >
        Get Stats
      </button>
  {statsError && <p style={{ color: "red", marginTop: "8px", fontSize: "0.95rem" }}>{statsError}</p>}
      {stats && (
        <div style={{ background: "#f8f9fa", padding: "14px", borderRadius: "6px", marginTop: "10px" }}>
          <p style={{ margin: "0 0 6px 0" }}><b>Original URL:</b> {stats.originalUrl}</p>
          <p style={{ margin: "0 0 6px 0" }}><b>Clicks:</b> {stats.clicks}</p>
          <p style={{ margin: 0 }}><b>Created At:</b> {new Date(stats.createdAt).toLocaleString()}</p>
        </div>
      )}
    </div>
  );
};

export default Stats;
