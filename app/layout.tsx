import type { Metadata } from "next";
import { Outfit } from "next/font/google"; // Import Outfit font
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" }); // Configure Outfit

export const metadata: Metadata = {
    title: "Mana Drink | Future of Freshness",
    description: "Premium cold-pressed juices.",
    icons: {
        icon: "/images/logo.png",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={outfit.className}>{children}</body>
        </html>
    );
}
