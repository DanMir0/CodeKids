import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Образовательная платформа",
  description:
      "Платформа для обучения детей и подростков программированию.",
};

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html lang="ru">
      <body>{children}</body>
      </html>
  );
}
