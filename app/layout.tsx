
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "QR Code Generator",
  description: "Create and download QR codes easily."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
