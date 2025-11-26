import type { Metadata } from "next";
import "./globals.scss";

import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";

export const metadata: Metadata = {
  title: "Porffolio YB",
  description: "Page home du portfolio de yannick biot qui présente ses projets et ses compétences",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>
          {children}
        </main>
        <Footer />
        </body>
    </html>
  );
}
