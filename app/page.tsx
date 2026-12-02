
"use client";

import { useState } from "react";
import QRCode from "qrcode";

export default function Home() {
  const [text, setText] = useState("");
  const [qr, setQr] = useState("");

  async function generateQR() {
    if (!text.trim()) return;
    const image = await QRCode.toDataURL(text);
    setQr(image);
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#0f172a",
      color: "white",
      padding: "40px 20px",
      fontFamily: "Arial",
      textAlign: "center"
    }}>
      <h1 style={{fontSize: "32px"}}>
        QR Code Generator
      </h1>
      <p>Create your own QR Code in seconds</p>

      <div style={{
        background: "white",
        color: "#111827",
        padding: "25px",
        borderRadius: "18px",
        maxWidth: "420px",
        margin: "35px auto"
      }}>
        <h2>Generate QR Code</h2>

        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter your URL or text"
          style={{
            width: "100%",
            padding: "14px",
            boxSizing: "border-box",
            border: "1px solid #ccc",
            borderRadius: "8px",
            marginBottom: "15px"
          }}
        />

        <button
          onClick={generateQR}
          style={{
            width: "100%",
            padding: "14px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px"
          }}
        >
          Generate QR Code
        </button>

        {qr && (
          <div style={{marginTop: "20px"}}>
            <img src={qr} alt="Generated QR Code"
              style={{width: "200px"}} />
            <br />
            <a href={qr} download="my-qr-code.png">
              Download QR Code
            </a>
          </div>
        )}
      </div>
    </main>
  );
}
