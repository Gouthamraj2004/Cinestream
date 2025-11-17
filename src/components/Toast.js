import React from "react";

export default function Toast({ message, onClose }) {
  if (!message) return null;
  return (
    <div style={{
      position: "fixed",
      top: 36,
      right: 32,
      background: "#232323",
      color: "#fff",
      borderRadius: "10px",
      boxShadow: "0 8px 30px #e5091465",
      padding: "13px 24px",
      fontWeight: "bold",
      fontSize: "1.06rem",
      zIndex: 99999,
      border: "2px solid #e50914",
      transition: "opacity 0.5s"
    }}>
      {message}
      <button
        onClick={onClose}
        style={{
          background: "none", color: "#e50914", border: "none",
          marginLeft: 16, fontWeight: "bold", cursor: "pointer", fontSize: "1.09rem"
        }}
      >x</button>
    </div>
  );
}