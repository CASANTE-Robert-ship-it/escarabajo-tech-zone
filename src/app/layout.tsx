
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Escarabajo Tech Zone | Tecnología y Gaming",
  description:
    "Tienda de accesorios, componentes tecnológicos y animación de juegos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" data-theme="dark">
      <body>{children}</body>
    </html>
  );
}
