

"use client";

import { useState } from "react";
import QRCode from "qrcode";

export default function Home() {
  const [type, setType] = useState("url");
  const [value, setValue] = useState("");
  const [ssid, setSsid] = useState("");
  const [password, setPassword] = useState("");
  const [security, setSecurity] = useState("WPA");
  const [color, setColor] = useState("#000000");
  const [qr, setQr] = useState("");
  const [error, setError] = useState("");

  function escapeWifi(s: string) {
    return s.replace(/([\\;,:"])/g, "\\$1");
  }

  async function generateQR() {
    setError("");
    let data = value.trim();

    if (type === "wifi") {
      if (!ssid.trim()) {
        setError("Enter Wi-Fi name");
        return;
      }
      if (security !== "nopass" && !password) {
        setError("Enter Wi-Fi password");
        return;
      }
      data = `WIFI:T:${security};S:${escapeWifi(ssid)};${security === "nopass" ? "" : `P:${escapeWifi(password)};`} ;`;
      data = data.replace("; ;", ";;");
    }

    if (type === "whatsapp") {
      const number = value.replace(/\D/g, "");
      if (!number) {
        setError("Enter WhatsApp number with country code");
        return;
      }
      data = `https://wa.me/${number}`;
    }

    if (!data) {
      setError("Please enter some information");
      return;
    }

    try {
      const result = await QRCode.toDataURL(data, {
        width: 320,
        margin: 2,
        errorCorrectionLevel: "H",
        color: { dark: color, light: "#FFFFFF" }
      });
      setQr(result);
    } catch {
      setError("QR Code could not be generated");
    }
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#0f172a",
      color: "white",
      padding: "30px 16px",
      fontFamily: "Arial",
      textAlign: "center"
    }}>
      <h1 style={{fontSize: 34}}>QR Code Generator</h1>
      <p>Create beautiful QR Codes instantly</p>

      <section style={{
        background: "white",
        color: "#111827",
        maxWidth: 460,
        margin: "30px auto",
        padding: 24,
        borderRadius: 20
      }}>
        <h2>Generate Your QR Code</h2>

        <select
          value={type}
          onChange={e => {
            setType(e.target.value);
            setQr("");
            setError("");
          }}
          style={field}
        >
          <option value="url">Website URL</option>
          <option value="text">Plain Text</option>
          <option value="wifi">Wi-Fi</option>
          <option value="whatsapp">WhatsApp</option>
        </select>

        {type === "wifi" ? (
          <>
            <input
              placeholder="Wi-Fi Name (SSID)"
              value={ssid}
              onChange={e => setSsid(e.target.value)}
              style={field}
            />
            <select
              value={security}
              onChange={e => setSecurity(e.target.value)}
              style={field}
            >
              <option value="WPA">WPA / WPA2</option>
              <option value="WEP">WEP</option>
              <option value="nopass">No Password</option>
            </select>
            {security !== "nopass" && (
              <input
                placeholder="Wi-Fi Password"
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                style={field}
              />
            )}
          </>
        ) : (
          <input
            placeholder={
              type === "whatsapp"
                ? "Number with country code e.g. 919876543210"
                : type === "url"
                ? "Enter website URL"
                : "Enter your text"
            }
            value={value}
            onChange={e => setValue(e.target.value)}
            style={field}
          />
        )}

        <p style={{textAlign:"left", fontWeight:600}}>
          QR Code Color
        </p>
        <input
          type="color"
          value={color}
          onChange={e => setColor(e.target.value)}
          style={{width:"100%", height:48, marginBottom:16}}
        />

        <button onClick={generateQR} style={button}>
          Generate QR Code
        </button>

        {error && <p style={{color:"red"}}>{error}</p>}

        {qr && (
          <div style={{marginTop:24}}>
            <img
              src={qr}
              alt="Generated QR Code"
              style={{width:240, maxWidth:"100%"}}
            />
            <a
              href={qr}
              download="my-qr-code.png"
              style={{
                display:"block",
                marginTop:18,
                color:"#2563eb",
                fontWeight:"bold"
              }}
            >
              Download PNG
            </a>
          </div>
        )}
      </section>
      <p style={{color:"#94a3b8"}}>
        Create • Customize • Download
      </p>
    </main>
  );
}

const field = {
  width: "100%",
  boxSizing: "border-box" as const,
  padding: 14,
  marginBottom: 14,
  border: "1px solid #cbd5e1",
  borderRadius: 9,
  fontSize: 16,
  background: "white"
};

const button = {
  width: "100%",
  padding: 16,
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: 10,
  fontSize: 17,
  fontWeight: "bold" as const
};
