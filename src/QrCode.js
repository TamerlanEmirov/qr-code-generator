import React from "react";
import { QRCodeCanvas } from "qrcode.react";

const QrCode = () => {
  const [inputValue, setInputValue] = React.useState("");
  const [qrCode, setQrCode] = React.useState("");

  const handleGenerateQrCode = () => {
    setQrCode(inputValue);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>QR Code Generator</h1>

      <input
        type="text"
        placeholder="Enter text to generate QR"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        style={{
          padding: "10px",
          width: "250px",
          marginRight: "10px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />

      <button
        onClick={handleGenerateQrCode}
        style={{
          padding: "10px 20px",
          background: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Generate
      </button>

      <div style={{ marginTop: "30px" }}>
        {qrCode && <QRCodeCanvas value={qrCode} size={200} />}
      </div>
    </div>
  );
};

export default QrCode;
