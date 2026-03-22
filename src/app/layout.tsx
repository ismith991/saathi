import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Saathi by Yathartha | Mental Health Support for Nepali Migrant Workers",
  description: "Online mental health and wellness consultations for Nepali workers abroad. Your trusted companion in the Gulf.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
          <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
            <Link href="/" className="text-xl font-bold text-[#0D5C3D]">
              Saathi
            </Link>
            <div className="flex gap-4 text-sm">
              <Link href="/doctors" className="text-gray-600 hover:text-[#0D5C3D]">
                Doctors
              </Link>
              <Link href="/waitlist" className="text-gray-600 hover:text-[#0D5C3D]">
                Join Waitlist
              </Link>
              <Link href="/doctor/login" className="text-gray-600 hover:text-[#0D5C3D]">
                Doctor Login
              </Link>
            </div>
          </div>
        </nav>
        {children}
        <footer className="bg-[#0D5C3D] text-white py-8 mt-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <p className="text-sm opacity-80">Saathi by Yathartha</p>
            <p className="text-xs opacity-60 mt-2">Mental health support for Nepali migrant workers</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
