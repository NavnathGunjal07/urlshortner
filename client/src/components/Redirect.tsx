import React, { useState } from "react";

const Redirect: React.FC = () => {
  const [shortId, setShortId] = useState("");

  const handleRedirect = () => {
    if (!shortId) return;
    window.open(`${import.meta.env.VITE_API_URL}/${shortId}`, "_blank");
  };

  return (
  <div style={{ width: "100%", maxWidth: "400px", margin: "24px auto 0 auto" }}>
      <h2 style={{ fontSize: "1.2rem", marginBottom: "8px" }}>↗️ Redirect</h2>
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
        onClick={handleRedirect}
        style={{
          padding: "10px 18px",
          borderRadius: "6px",
          border: "none",
          background: "#17a2b8",
          color: "#fff",
          cursor: "pointer",
          width: "100%",
          fontSize: "1rem",
          fontWeight: "500",
          transition: "background 0.2s",
        }}
      >
        Redirect
      </button>
    </div>
  );
};

export default Redirect;
