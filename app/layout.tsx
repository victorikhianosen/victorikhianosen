import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Victor Ikhianosen — Software Engineer",
  description:
    "Portfolio of Victor Ikhianosen, a software engineer building secure, scalable fintech systems and core banking platforms.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
