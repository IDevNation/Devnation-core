import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AEGIS — AI-Powered Web3 Security",
  description:
    "AEGIS deploys autonomous AI agents to audit, monitor, and shield your Web3 infrastructure. Zero exploits. Absolute certainty.",
  keywords: [
    "smart contract audit",
    "web3 security",
    "blockchain security",
    "AI audit",
    "defi security",
    "solidity audit",
  ],
  authors: [{ name: "AEGIS Security" }],
  openGraph: {
    title: "AEGIS — AI-Powered Web3 Security",
    description: "Zero exploits. Absolute certainty. The AI shield for Web3.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#04040f",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
