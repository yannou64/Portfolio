import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "login-portfolio",
  description: "Page pour s'enregistrer en tant qu'administrateur",
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
